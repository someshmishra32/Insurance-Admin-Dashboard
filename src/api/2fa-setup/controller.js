// API Endpoint: POST /api/2fa/setup
// Initiates 2FA setup for authenticated user

'use strict';

module.exports = async (ctx) => {
  const user = ctx.state.user;

  if (!user) {
    return ctx.unauthorized('User not authenticated');
  }

  try {
    // Generate TOTP secret
    const speakeasy = require('speakeasy');
    const secret = speakeasy.generateSecret({
      name: `InsureWise CMS (${user.email})`,
      issuer: 'InsureWise',
      length: 32,
    });

    // Generate QR code
    const QRCode = require('qrcode');
    const qrCode = await QRCode.toDataURL(secret.otpauth_url);

    // Generate backup codes
    const backupCodes = generateBackupCodes(10);

    // Store temporary secret (expires in 10 minutes)
    ctx.session.twoFactorSetup = {
      secret: secret.base32,
      createdAt: Date.now(),
      expiresAt: Date.now() + 10 * 60 * 1000,
    };

    ctx.send({
      qrCode,
      secret: secret.base32,
      backupCodes,
      message: 'Scan the QR code with your authenticator app',
    });
  } catch (error) {
    strapi.log.error('2FA Setup Error:', error);
    ctx.internalServerError('Failed to initiate 2FA setup');
  }
};

function generateBackupCodes(count = 10) {
  const codes = [];
  for (let i = 0; i < count; i++) {
    codes.push(generateRandomCode());
  }
  return codes;
}

function generateRandomCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code.slice(0, 4) + '-' + code.slice(4);
}
