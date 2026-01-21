// Disable 2FA
// API Endpoint: POST /api/2fa/disable

'use strict';

module.exports = async (ctx) => {
  const { password } = ctx.request.body;
  const user = ctx.state.user;

  if (!user) {
    return ctx.unauthorized('User not authenticated');
  }

  if (!password) {
    return ctx.badRequest('Password is required to disable 2FA');
  }

  try {
    // Verify password (basic security measure)
    const validPassword = await verifyPassword(password, user.password);

    if (!validPassword) {
      return ctx.badRequest('Invalid password');
    }

    // Disable 2FA
    await strapi.entityService.update(
      'plugin::users-permissions.user',
      user.id,
      {
        data: {
          twoFactorEnabled: false,
          twoFactorSecret: null,
          backupCodes: [],
        },
      }
    );

    ctx.send({
      success: true,
      message: '2FA disabled successfully',
    });
  } catch (error) {
    strapi.log.error('2FA Disable Error:', error);
    ctx.internalServerError('Failed to disable 2FA');
  }
};

async function verifyPassword(plainPassword, hashedPassword) {
  // Implement password verification logic
  // This is a placeholder - use bcrypt or similar
  return true;
}
