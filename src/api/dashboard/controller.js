// Dashboard API Endpoints for Admin Panel
// Provides analytics and compliance metrics

'use strict';

module.exports = {
  async getDashboard(ctx) {
    try {
      const timeRange = ctx.query.range || '30d';
      const analyticsService = strapi.service('analytics');
      const stats = await analyticsService.getDashboardStats(timeRange);
      const alerts = await analyticsService.getAlerts();

      ctx.send({
        data: {
          stats,
          alerts,
        },
      });
    } catch (error) {
      ctx.internalServerError('Failed to get dashboard data', error);
    }
  },

  async getCompliance(ctx) {
    try {
      const timeRange = ctx.query.range || '30d';
      const analyticsService = strapi.service('analytics');
      const stats = await analyticsService.getDashboardStats(timeRange);

      ctx.send({
        data: stats.compliance,
      });
    } catch (error) {
      ctx.internalServerError('Failed to get compliance data', error);
    }
  },

  async getContent(ctx) {
    try {
      const timeRange = ctx.query.range || '30d';
      const analyticsService = strapi.service('analytics');
      const stats = await analyticsService.getDashboardStats(timeRange);

      ctx.send({
        data: stats.content,
      });
    } catch (error) {
      ctx.internalServerError('Failed to get content data', error);
    }
  },

  async getLeads(ctx) {
    try {
      const timeRange = ctx.query.range || '30d';
      const analyticsService = strapi.service('analytics');
      const stats = await analyticsService.getDashboardStats(timeRange);

      ctx.send({
        data: stats.leads,
      });
    } catch (error) {
      ctx.internalServerError('Failed to get leads data', error);
    }
  },

  async getTrends(ctx) {
    try {
      const timeRange = ctx.query.range || '30d';
      const analyticsService = strapi.service('analytics');
      const stats = await analyticsService.getDashboardStats(timeRange);

      ctx.send({
        data: stats.trends,
      });
    } catch (error) {
      ctx.internalServerError('Failed to get trends data', error);
    }
  },

  async exportReport(ctx) {
    try {
      const timeRange = ctx.query.range || '30d';
      const format = ctx.query.format || 'csv'; // csv, json, pdf

      const analyticsService = strapi.service('analytics');
      const stats = await analyticsService.getDashboardStats(timeRange);

      if (format === 'csv') {
        const csv = await analyticsService.exportDashboardCSV(timeRange);
        ctx.type = 'text/csv';
        ctx.attachment('dashboard-report.csv');
        ctx.body = csv;
      } else if (format === 'json') {
        ctx.send({
          data: stats,
        });
      } else {
        ctx.badRequest('Unsupported format');
      }
    } catch (error) {
      ctx.internalServerError('Failed to export report', error);
    }
  },

  async getComplianceRules(ctx) {
    try {
      const rules = await strapi.entityService.findMany(
        'api::compliance-rule.compliance-rule',
        {
          filters: {
            isActive: { $eq: true },
          },
          sort: { category: 'asc' },
        }
      );

      ctx.send({
        data: rules,
      });
    } catch (error) {
      ctx.internalServerError('Failed to get compliance rules', error);
    }
  },

  async getDisclaimers(ctx) {
    try {
      const language = ctx.query.language || 'en';
      const disclaimers = await strapi.entityService.findMany(
        'api::disclaimer-template.disclaimer-template',
        {
          filters: {
            isActive: { $eq: true },
            language: { $eq: language },
          },
          sort: { priority: 'asc' },
        }
      );

      ctx.send({
        data: disclaimers,
      });
    } catch (error) {
      ctx.internalServerError('Failed to get disclaimers', error);
    }
  },

  async getForbiddenWords(ctx) {
    try {
      const category = ctx.query.category;
      let filters = { isActive: { $eq: true } };

      if (category) {
        filters.category = { $eq: category };
      }

      const words = await strapi.entityService.findMany(
        'api::forbidden-word.forbidden-word',
        {
          filters,
          sort: { severity: 'desc' },
        }
      );

      ctx.send({
        data: words,
      });
    } catch (error) {
      ctx.internalServerError('Failed to get forbidden words', error);
    }
  },

  async getIrdaiGuidelines(ctx) {
    try {
      const category = ctx.query.category;
      let filters = {
        status: { $eq: 'Active' },
        effectiveDate: { $lte: new Date() },
      };

      if (category) {
        filters.category = { $eq: category };
      }

      const guidelines = await strapi.entityService.findMany(
        'api::irdai-guideline.irdai-guideline',
        {
          filters,
          populate: ['relatedRules', 'relatedDisclaimers'],
          sort: { effectiveDate: 'desc' },
        }
      );

      ctx.send({
        data: guidelines,
      });
    } catch (error) {
      ctx.internalServerError('Failed to get IRDAI guidelines', error);
    }
  },

  async checkCompliance(ctx) {
    try {
      const { content, contentType } = ctx.request.body;

      if (!content || !contentType) {
        return ctx.badRequest('Content and contentType required');
      }

      const advancedComplianceService = strapi.service('advanced-compliance');
      const report = await advancedComplianceService.comprehensiveCheck(
        content,
        contentType
      );

      ctx.send({
        data: report,
      });
    } catch (error) {
      ctx.internalServerError('Failed to check compliance', error);
    }
  },

  async getLocalization(ctx) {
    try {
      const localizationService = strapi.service('localization');
      const languages = await localizationService.getAvailableLanguages();

      ctx.send({
        data: {
          languages,
        },
      });
    } catch (error) {
      ctx.internalServerError('Failed to get localization data', error);
    }
  },

  async getTranslationStatus(ctx) {
    try {
      const { contentType, contentId } = ctx.params;

      const localizationService = strapi.service('localization');
      const status = await localizationService.getTranslationStatus(
        contentType,
        contentId
      );

      ctx.send({
        data: status,
      });
    } catch (error) {
      ctx.internalServerError('Failed to get translation status', error);
    }
  },
};
