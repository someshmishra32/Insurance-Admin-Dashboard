// Analytics & Compliance Dashboard Service
// Tracks compliance metrics, content performance, and team activities

'use strict';

module.exports = {
  /**
   * Get comprehensive dashboard data
   */
  async getDashboardStats(timeRange = '30d') {
    const days = this.parseTimeRange(timeRange);
    const since = new Date();
    since.setDate(since.getDate() - days);

    const stats = {
      timeRange,
      generatedAt: new Date(),
      summary: {},
      compliance: {},
      content: {},
      leads: {},
      team: {},
      trends: {},
    };

    // 1. Get summary stats
    stats.summary = await this.getSummaryStats(since);

    // 2. Get compliance stats
    stats.compliance = await this.getComplianceStats(since);

    // 3. Get content stats
    stats.content = await this.getContentStats(since);

    // 4. Get lead stats
    stats.leads = await this.getLeadStats(since);

    // 5. Get team stats
    stats.team = await this.getTeamStats(since);

    // 6. Get trends
    stats.trends = await this.getTrends(since);

    return stats;
  },

  /**
   * Get summary statistics
   */
  async getSummaryStats(since) {
    const contentModels = [
      'api::blog-post.blog-post',
      'api::insurance-company.insurance-company',
      'api::insurance-product.insurance-product',
    ];

    let totalContent = 0;
    let publishedContent = 0;

    for (const model of contentModels) {
      const items = await strapi.entityService.findMany(model, {
        filters: {
          createdAt: { $gte: since },
        },
      });

      totalContent += items.length;

      const published = items.filter((item) => item.publishedAt);
      publishedContent += published.length;
    }

    const leads = await strapi.entityService.findMany('api::lead.lead', {
      filters: {
        createdAt: { $gte: since },
      },
    });

    return {
      totalContent,
      publishedContent,
      totalLeads: leads.length,
      conversionRate: leads.filter((l) => l.status === 'Converted').length / leads.length || 0,
      pendingReview: totalContent - publishedContent,
    };
  },

  /**
   * Get compliance statistics
   */
  async getComplianceStats(since) {
    const logs = await strapi.entityService.findMany(
      'api::compliance-log.compliance-log',
      {
        filters: {
          createdAt: { $gte: since },
        },
      }
    );

    const stats = {
      totalChecks: logs.length,
      approved: logs.filter((l) => l.status === 'Approved').length,
      flagged: logs.filter((l) => l.status === 'Flagged').length,
      rejected: logs.filter((l) => l.status === 'Rejected').length,
      complianceRate: 0,
      commonIssues: {},
      commonWords: {},
    };

    stats.complianceRate = logs.length > 0 
      ? Math.round((stats.approved / logs.length) * 100)
      : 100;

    // Get common issues
    const issuesMap = {};
    logs.forEach((log) => {
      log.issues?.forEach((issue) => {
        issuesMap[issue.rule] = (issuesMap[issue.rule] || 0) + 1;
      });
    });

    stats.commonIssues = Object.fromEntries(
      Object.entries(issuesMap)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)
    );

    // Get common forbidden words
    const wordsMap = {};
    logs.forEach((log) => {
      log.forbiddenWordsFound?.forEach((word) => {
        wordsMap[word.word] = (wordsMap[word.word] || 0) + 1;
      });
    });

    stats.commonWords = Object.fromEntries(
      Object.entries(wordsMap)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)
    );

    return stats;
  },

  /**
   * Get content statistics
   */
  async getContentStats(since) {
    const blogPosts = await strapi.entityService.findMany(
      'api::blog-post.blog-post',
      {
        filters: {
          createdAt: { $gte: since },
        },
      }
    );

    const companies = await strapi.entityService.findMany(
      'api::insurance-company.insurance-company',
      {
        filters: {
          createdAt: { $gte: since },
        },
      }
    );

    const products = await strapi.entityService.findMany(
      'api::insurance-product.insurance-product',
      {
        filters: {
          createdAt: { $gte: since },
        },
      }
    );

    return {
      blogPosts: {
        created: blogPosts.length,
        published: blogPosts.filter((b) => b.status === 'Published').length,
        inReview: blogPosts.filter((b) => b.status === 'Review').length,
        avgReadingTime: Math.round(
          blogPosts.reduce((sum, b) => sum + (b.readingTime || 0), 0) /
            (blogPosts.length || 1)
        ),
      },
      companies: {
        created: companies.length,
        verified: companies.filter((c) => c.isVerified).length,
        active: companies.filter((c) => c.status === 'Active').length,
      },
      products: {
        created: products.length,
        approved: products.filter((p) => p.approvalStatus === 'Approved').length,
        pending: products.filter((p) => p.approvalStatus === 'Pending').length,
      },
    };
  },

  /**
   * Get lead statistics
   */
  async getLeadStats(since) {
    const leads = await strapi.entityService.findMany('api::lead.lead', {
      filters: {
        createdAt: { $gte: since },
      },
      populate: ['assignedTo'],
    });

    const statuses = {};
    const sources = {};
    const types = {};

    leads.forEach((lead) => {
      // Count by status
      statuses[lead.status] = (statuses[lead.status] || 0) + 1;

      // Count by source
      sources[lead.source] = (sources[lead.source] || 0) + 1;

      // Count by insurance type
      types[lead.insuranceType] = (types[lead.insuranceType] || 0) + 1;
    });

    // Calculate conversion metrics
    const converted = leads.filter((l) => l.status === 'Converted');
    const qualified = leads.filter((l) => l.status === 'Qualified');

    return {
      total: leads.length,
      byStatus: statuses,
      bySource: sources,
      byInsuranceType: types,
      conversionRate: leads.length > 0 
        ? Math.round((converted.length / leads.length) * 100)
        : 0,
      qualificationRate: leads.length > 0
        ? Math.round((qualified.length / leads.length) * 100)
        : 0,
      avgFollowUpTime: this.calculateAvgFollowUpTime(leads),
    };
  },

  /**
   * Get team statistics
   */
  async getTeamStats(since) {
    const users = await strapi.entityService.findMany(
      'plugin::users-permissions.user',
      {
        filters: {
          role: { name: { $in: ['Content Editor', 'Compliance Reviewer'] } },
        },
      }
    );

    const stats = {
      totalTeamMembers: users.length,
      contentCreators: 0,
      reviewers: 0,
      activity: {},
    };

    // Categorize users
    for (const user of users) {
      if (user.role?.name === 'Content Editor') {
        stats.contentCreators++;
      } else if (user.role?.name === 'Compliance Reviewer') {
        stats.reviewers++;
      }

      // Get user activity
      const activityCount = await strapi.entityService.count('audit-log', {
        filters: {
          performedBy: { id: user.id },
          createdAt: { $gte: since },
        },
      });

      stats.activity[user.email] = activityCount;
    }

    return stats;
  },

  /**
   * Get trends over time
   */
  async getTrends(since) {
    const days = Math.ceil(
      (new Date() - since) / (1000 * 60 * 60 * 24)
    );

    const trends = {
      contentCreation: [],
      compliance: [],
      leadGeneration: [],
    };

    // Generate daily data points
    for (let i = days; i >= 0; i--) {
      const dayStart = new Date(since);
      dayStart.setDate(dayStart.getDate() + i);
      dayStart.setHours(0, 0, 0, 0);

      const dayEnd = new Date(dayStart);
      dayEnd.setDate(dayEnd.getDate() + 1);

      // Content creation trend
      const contentCreated = await strapi.entityService.count(
        'api::blog-post.blog-post',
        {
          filters: {
            createdAt: { $gte: dayStart, $lt: dayEnd },
          },
        }
      );

      trends.contentCreation.push({
        date: dayStart.toISOString().split('T')[0],
        count: contentCreated,
      });

      // Compliance checks trend
      const complianceChecks = await strapi.entityService.count(
        'api::compliance-log.compliance-log',
        {
          filters: {
            createdAt: { $gte: dayStart, $lt: dayEnd },
          },
        }
      );

      trends.compliance.push({
        date: dayStart.toISOString().split('T')[0],
        count: complianceChecks,
      });

      // Lead generation trend
      const leadsCreated = await strapi.entityService.count('api::lead.lead', {
        filters: {
          createdAt: { $gte: dayStart, $lt: dayEnd },
        },
      });

      trends.leadGeneration.push({
        date: dayStart.toISOString().split('T')[0],
        count: leadsCreated,
      });
    }

    return trends;
  },

  /**
   * Parse time range string
   */
  parseTimeRange(range) {
    const ranges = {
      '7d': 7,
      '30d': 30,
      '90d': 90,
      '6m': 180,
      '1y': 365,
    };
    return ranges[range] || 30;
  },

  /**
   * Calculate average follow-up time
   */
  calculateAvgFollowUpTime(leads) {
    const leadsWithFollowUp = leads.filter((l) => l.followUpDate);

    if (leadsWithFollowUp.length === 0) return 0;

    const totalTime = leadsWithFollowUp.reduce((sum, lead) => {
      const diff = new Date(lead.followUpDate) - new Date(lead.createdAt);
      return sum + diff;
    }, 0);

    return Math.round(totalTime / leadsWithFollowUp.length / (1000 * 60 * 60 * 24));
  },

  /**
   * Export dashboard data as CSV
   */
  async exportDashboardCSV(timeRange = '30d') {
    const stats = await this.getDashboardStats(timeRange);
    
    // Create CSV content
    const csv = [
      ['InsureWise Dashboard Report'],
      ['Generated:', stats.generatedAt],
      ['Time Range:', stats.timeRange],
      [''],
      ['SUMMARY STATISTICS'],
      ['Metric', 'Value'],
      Object.entries(stats.summary).map(([key, value]) => [key, value]),
      [''],
      ['COMPLIANCE STATISTICS'],
      ['Metric', 'Value'],
      Object.entries(stats.compliance).map(([key, value]) => [key, value]),
    ];

    return csv.map((row) => row.join(',')).join('\n');
  },

  /**
   * Get alerts and notifications
   */
  async getAlerts() {
    const alerts = [];

    // Check compliance rate
    const stats = await this.getDashboardStats('7d');
    if (stats.compliance.complianceRate < 80) {
      alerts.push({
        level: 'warning',
        title: 'Low Compliance Rate',
        message: `Compliance rate is ${stats.compliance.complianceRate}%. Target is 95%.`,
      });
    }

    // Check pending review
    if (stats.summary.pendingReview > 10) {
      alerts.push({
        level: 'info',
        title: 'Pending Content',
        message: `${stats.summary.pendingReview} items awaiting review.`,
      });
    }

    // Check lead conversion
    if (stats.leads.conversionRate < 5) {
      alerts.push({
        level: 'warning',
        title: 'Low Conversion Rate',
        message: `Lead conversion rate is ${stats.leads.conversionRate}%. Average is 10%.`,
      });
    }

    return alerts;
  },
};
