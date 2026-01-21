// Editorial Workflow Service
// Manages content approval workflow: Draft → Review → Approved → Published

'use strict';

module.exports = {
  /**
   * Transition content through workflow states
   * @param {string} contentType - Type of content (blog-post, etc)
   * @param {string} contentId - Content ID
   * @param {string} newStatus - New status
   * @param {Object} user - Current user
   * @returns {Object} Updated content
   */
  async transitionStatus(contentType, contentId, newStatus, user) {
    const validTransitions = {
      'Draft': ['Review', 'Archived'],
      'Review': ['Approved', 'Draft', 'Rejected'],
      'Approved': ['Published', 'Review'],
      'Published': ['Archived'],
      'Rejected': ['Draft'],
      'Archived': ['Draft'],
    };

    // Get current content
    const content = await strapi.entityService.findOne(
      `api::${contentType}.${contentType}`,
      contentId
    );

    const currentStatus = content.status || 'Draft';

    // Check if transition is valid
    if (!validTransitions[currentStatus]?.includes(newStatus)) {
      throw new Error(
        `Invalid transition from ${currentStatus} to ${newStatus}`
      );
    }

    // Check user permissions for transition
    const permission = await checkPermission(user, currentStatus, newStatus);
    if (!permission) {
      throw new Error(`You don't have permission to ${newStatus} content`);
    }

    // Perform transition-specific actions
    switch (newStatus) {
      case 'Review':
        return handleSubmitForReview(contentType, contentId, user);

      case 'Approved':
        return handleApprove(contentType, contentId, user);

      case 'Published':
        return handlePublish(contentType, contentId, user);

      case 'Rejected':
        return handleReject(contentType, contentId, user);

      case 'Archived':
        return handleArchive(contentType, contentId, user);

      default:
        // Update status
        return await strapi.entityService.update(
          `api::${contentType}.${contentType}`,
          contentId,
          {
            data: { status: newStatus },
          }
        );
    }
  },

  /**
   * Get workflow stats for dashboard
   * @returns {Object} Workflow statistics
   */
  async getWorkflowStats() {
    const stats = {
      drafts: 0,
      inReview: 0,
      approved: 0,
      published: 0,
      rejected: 0,
    };

    const contentTypes = [
      'blog-post',
      'insurance-company',
      'insurance-product',
    ];

    for (const contentType of contentTypes) {
      const items = await strapi.entityService.findMany(
        `api::${contentType}.${contentType}`
      );

      items.forEach((item) => {
        const status = item.status || 'Draft';
        const key = status.toLowerCase().replace(' ', '-');
        if (stats[key] !== undefined) {
          stats[key]++;
        }
      });
    }

    return stats;
  },

  /**
   * Get content pending review
   * @returns {Array} Items awaiting review
   */
  async getPendingReview() {
    const pending = [];
    const contentTypes = [
      'blog-post',
      'insurance-company',
      'insurance-product',
    ];

    for (const contentType of contentTypes) {
      const items = await strapi.entityService.findMany(
        `api::${contentType}.${contentType}`,
        {
          filters: { status: 'Review' },
          populate: ['author', 'createdBy'],
          sort: { updatedAt: 'desc' },
        }
      );

      pending.push(
        ...items.map((item) => ({
          ...item,
          contentType,
        }))
      );
    }

    return pending.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  },

  /**
   * Get approval history for content
   * @param {string} contentType
   * @param {string} contentId
   * @returns {Array} Approval history
   */
  async getApprovalHistory(contentType, contentId) {
    const logs = await strapi.entityService.findMany(
      'api::compliance-log.compliance-log',
      {
        filters: {
          contentType: {
            $eq: contentType,
          },
          contentId: {
            $eq: contentId.toString(),
          },
        },
        sort: { createdAt: 'desc' },
        populate: ['checkedBy'],
      }
    );

    return logs;
  },
};

/**
 * Handle submit for review action
 */
async function handleSubmitForReview(contentType, contentId, user) {
  const content = await strapi.entityService.update(
    `api::${contentType}.${contentType}`,
    contentId,
    {
      data: {
        status: 'Review',
      },
    }
  );

  // Create audit log
  await createAuditLog(contentType, contentId, 'Submitted for Review', user);

  // Notify reviewers
  await notifyReviewers(contentType, content);

  return content;
}

/**
 * Handle approve action
 */
async function handleApprove(contentType, contentId, user) {
  // Run compliance checks
  const complianceService = strapi.service('compliance');
  const content = await strapi.entityService.findOne(
    `api::${contentType}.${contentType}`,
    contentId
  );

  const compliance = complianceService.validateIrdaiCompliance({
    title: content.title,
    body: content.content,
  });

  if (!compliance.compliant) {
    throw new Error(
      'Content failed compliance checks. Please address issues before approving.'
    );
  }

  const approved = await strapi.entityService.update(
    `api::${contentType}.${contentType}`,
    contentId,
    {
      data: {
        status: 'Approved',
      },
    }
  );

  // Create compliance log
  await strapi.entityService.create('api::compliance-log.compliance-log', {
    data: {
      content: content.content || content.description,
      contentType,
      contentId: contentId.toString(),
      status: 'Approved',
      checkedBy: user.id,
      dpdpCompliant: compliance.dpdpCompliant,
    },
  });

  await createAuditLog(contentType, contentId, 'Approved', user);

  return approved;
}

/**
 * Handle publish action
 */
async function handlePublish(contentType, contentId, user) {
  const published = await strapi.entityService.update(
    `api::${contentType}.${contentType}`,
    contentId,
    {
      data: {
        status: 'Published',
        publishedAt: new Date(),
      },
    }
  );

  await createAuditLog(contentType, contentId, 'Published', user);

  // Trigger webhook for frontend cache invalidation
  await triggerWebhook('content.published', {
    contentType,
    contentId,
    title: published.title || published.name,
  });

  return published;
}

/**
 * Handle reject action
 */
async function handleReject(contentType, contentId, user) {
  const rejected = await strapi.entityService.update(
    `api::${contentType}.${contentType}`,
    contentId,
    {
      data: {
        status: 'Rejected',
      },
    }
  );

  await createAuditLog(contentType, contentId, 'Rejected', user);

  return rejected;
}

/**
 * Handle archive action
 */
async function handleArchive(contentType, contentId, user) {
  const archived = await strapi.entityService.update(
    `api::${contentType}.${contentType}`,
    contentId,
    {
      data: {
        status: 'Archived',
      },
    }
  );

  await createAuditLog(contentType, contentId, 'Archived', user);

  return archived;
}

/**
 * Check if user has permission for transition
 */
async function checkPermission(user, currentStatus, newStatus) {
  const role = user.role?.name;

  const permissionMatrix = {
    'Content Editor': ['Review'], // Can submit for review
    'Compliance Reviewer': ['Approved', 'Rejected'], // Can approve/reject
    'Super Admin': [
      'Review',
      'Approved',
      'Rejected',
      'Published',
      'Archived',
    ], // Can do everything
  };

  return permissionMatrix[role]?.includes(newStatus) ?? false;
}

/**
 * Create audit log entry
 */
async function createAuditLog(contentType, contentId, action, user) {
  try {
    await strapi.entityService.create('audit-log', {
      data: {
        action,
        contentType,
        contentId: contentId.toString(),
        performedBy: user.id,
        timestamp: new Date(),
      },
    });
  } catch (error) {
    strapi.log.error('Failed to create audit log:', error);
  }
}

/**
 * Notify reviewers about pending content
 */
async function notifyReviewers(contentType, content) {
  try {
    // Find reviewers
    const reviewers = await strapi.entityService.findMany(
      'plugin::users-permissions.user',
      {
        filters: {
          role: { name: 'Compliance Reviewer' },
        },
      }
    );

    // Send notifications
    for (const reviewer of reviewers) {
      // Send email or in-app notification
      await sendNotification(reviewer, {
        title: 'New Content Awaiting Review',
        message: `"${content.title || content.name}" is awaiting your review`,
        link: `/admin/content/${contentType}/${content.id}`,
      });
    }
  } catch (error) {
    strapi.log.error('Failed to notify reviewers:', error);
  }
}

/**
 * Send notification to user
 */
async function sendNotification(user, notification) {
  // Implement notification logic (email, in-app, push)
  try {
    if (user.email) {
      await strapi.plugin('email').service('email').send({
        to: user.email,
        from: process.env.EMAIL_FROM,
        subject: notification.title,
        html: `
          <h2>${notification.title}</h2>
          <p>${notification.message}</p>
          <a href="${process.env.STRAPI_URL}${notification.link}">Review Content</a>
        `,
      });
    }
  } catch (error) {
    strapi.log.error('Failed to send notification:', error);
  }
}

/**
 * Trigger webhook event
 */
async function triggerWebhook(event, data) {
  try {
    // Implement webhook trigger logic
    await strapi.webhookRunner.run({
      event,
      data,
    });
  } catch (error) {
    strapi.log.error('Failed to trigger webhook:', error);
  }
}
