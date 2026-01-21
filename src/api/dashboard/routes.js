// Dashboard API Routes
'use strict';

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/dashboard',
      handler: 'api::dashboard.controller.getDashboard',
      config: {
        policies: ['plugin::users-permissions.isAuthenticated'],
      },
    },
    {
      method: 'GET',
      path: '/dashboard/compliance',
      handler: 'api::dashboard.controller.getCompliance',
      config: {
        policies: ['plugin::users-permissions.isAuthenticated'],
      },
    },
    {
      method: 'GET',
      path: '/dashboard/content',
      handler: 'api::dashboard.controller.getContent',
      config: {
        policies: ['plugin::users-permissions.isAuthenticated'],
      },
    },
    {
      method: 'GET',
      path: '/dashboard/leads',
      handler: 'api::dashboard.controller.getLeads',
      config: {
        policies: ['plugin::users-permissions.isAuthenticated'],
      },
    },
    {
      method: 'GET',
      path: '/dashboard/trends',
      handler: 'api::dashboard.controller.getTrends',
      config: {
        policies: ['plugin::users-permissions.isAuthenticated'],
      },
    },
    {
      method: 'GET',
      path: '/dashboard/export',
      handler: 'api::dashboard.controller.exportReport',
      config: {
        policies: ['plugin::users-permissions.isAuthenticated'],
      },
    },
    {
      method: 'GET',
      path: '/dashboard/compliance-rules',
      handler: 'api::dashboard.controller.getComplianceRules',
      config: {
        policies: ['plugin::users-permissions.isAuthenticated'],
      },
    },
    {
      method: 'GET',
      path: '/dashboard/disclaimers',
      handler: 'api::dashboard.controller.getDisclaimers',
      config: {
        policies: ['plugin::users-permissions.isAuthenticated'],
      },
    },
    {
      method: 'GET',
      path: '/dashboard/forbidden-words',
      handler: 'api::dashboard.controller.getForbiddenWords',
      config: {
        policies: ['plugin::users-permissions.isAuthenticated'],
      },
    },
    {
      method: 'GET',
      path: '/dashboard/irdai-guidelines',
      handler: 'api::dashboard.controller.getIrdaiGuidelines',
      config: {
        policies: ['plugin::users-permissions.isAuthenticated'],
      },
    },
    {
      method: 'POST',
      path: '/dashboard/check-compliance',
      handler: 'api::dashboard.controller.checkCompliance',
      config: {
        policies: ['plugin::users-permissions.isAuthenticated'],
      },
    },
    {
      method: 'GET',
      path: '/dashboard/localization',
      handler: 'api::dashboard.controller.getLocalization',
      config: {
        policies: ['plugin::users-permissions.isAuthenticated'],
      },
    },
    {
      method: 'GET',
      path: '/dashboard/translation-status/:contentType/:contentId',
      handler: 'api::dashboard.controller.getTranslationStatus',
      config: {
        policies: ['plugin::users-permissions.isAuthenticated'],
      },
    },
  ],
};
