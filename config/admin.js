module.exports = ({ env }) => ({
  auth: {
    secret: env('ADMIN_JWT_SECRET', 'change-me-in-production'),
    strategies: {
      'local': {
        enabled: true,
        config: {
          delay: 1000,
          maxLoginAttempts: 5,
          lockTime: 10 * 60 * 1000, // 10 minutes
        },
      },
    },
  },
  apiToken: {
    salt: env('API_TOKEN_SALT', 'change-me-in-production'),
  },
  transfer: {
    token: {
      salt: env('TRANSFER_TOKEN_SALT', 'change-me-in-production'),
    },
  },
  flags: {
    nps: env.bool('FLAG_NPS', true),
    promoteEE: env.bool('FLAG_PROMOTE_EE', true),
  },
});
