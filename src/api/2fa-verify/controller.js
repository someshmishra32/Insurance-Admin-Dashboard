// Verify 2FA Token
// API Endpoint: POST /api/2fa/verify

'use strict';

module.exports = async (ctx) => {
  const { token } = ctx.request.body;
  const user = ctx.state.user;

  if (!user) {
    return ctx.unauthorized('User not authenticated');
  }

  if (!token) {
    return ctx.badRequest('Token is required');
  }

  try {
    const speakeasy = require('speakeasy');

    // Verify the token is valid
    if (!ctx.session.twoFactorSetup) {
      return ctx.badRequest('2FA setup session expired');
    }

    const isValid = speakeasy.totp.verify({
      secret: ctx.session.twoFactorSetup.secret,
      encoding: 'base32',
      token,
      window: 2,
    });

    if (!isValid) {
      return ctx.badRequest('Invalid 2FA token');
    }

    // Update user with 2FA enabled
    await strapi.entityService.update(
      'plugin::users-permissions.user',
      user.id,
      {
        data: {
          twoFactorEnabled: true,
          twoFactorSecret: ctx.session.twoFactorSetup.secret,
          backupCodes: ctx.session.backupCodes || [],
        },
      }
    );

    // Clear session
    delete ctx.session.twoFactorSetup;
    delete ctx.session.backupCodes;

    ctx.send({
      success: true,
      message: '2FA enabled successfully',
    });
  } catch (error) {
    strapi.log.error('2FA Verification Error:', error);
    ctx.internalServerError('Failed to verify 2FA token');
  }
};
