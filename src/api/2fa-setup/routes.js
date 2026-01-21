// API Route: POST /api/2fa/setup
// Route configuration for 2FA setup endpoint

'use strict';

module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/2fa/setup',
      handler: 'api::2fa-setup.controller.default',
      config: {
        policies: ['plugin::users-permissions.isAuthenticated'],
      },
    },
    {
      method: 'POST',
      path: '/2fa/verify',
      handler: 'api::2fa-verify.controller.default',
      config: {
        policies: ['plugin::users-permissions.isAuthenticated'],
      },
    },
    {
      method: 'POST',
      path: '/2fa/disable',
      handler: 'api::2fa-disable.controller.default',
      config: {
        policies: ['plugin::users-permissions.isAuthenticated'],
      },
    },
  ],
};
