// User authentication with 2FA support
module.exports = {
  beforeCreate(event) {
    const { data } = event.params;
    
    // Validate email format
    if (!isValidEmail(data.email)) {
      throw new Error('Invalid email address');
    }

    // Initialize 2FA settings
    data.twoFactorEnabled = false;
    data.twoFactorSecret = null;
    data.backupCodes = [];
  },

  beforeUpdate(event) {
    const { data } = event.params;

    // Prevent direct 2FA updates via standard endpoints
    if (data.twoFactorSecret || data.backupCodes) {
      throw new Error('Use dedicated 2FA endpoints for security updates');
    }
  },

  afterCreate(event) {
    const { result } = event;
    
    // Log user creation for audit
    strapi.log.info(`New admin user created: ${result.email}`);
    
    // Send welcome email (optional)
    sendWelcomeEmail(result);
  },
};

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

async function sendWelcomeEmail(user) {
  try {
    await strapi.plugin('email').service('email').send({
      to: user.email,
      from: process.env.EMAIL_FROM,
      subject: 'Welcome to InsureWise CMS',
      html: `
        <h2>Welcome to InsureWise CMS</h2>
        <p>Hello ${user.firstname || 'Admin'},</p>
        <p>Your account has been created successfully.</p>
        <p>Please enable 2FA for enhanced security.</p>
        <a href="${process.env.STRAPI_URL}/admin">Login to CMS</a>
      `,
    });
  } catch (error) {
    strapi.log.error('Failed to send welcome email:', error);
  }
}
