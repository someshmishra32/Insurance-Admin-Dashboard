module.exports = ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  app: {
    keys: env.array('APP_KEYS', ['test-key-1', 'test-key-2']),
  },
  webhooks: {
    events: {
      'content-manager.documentService.afterCreate': true,
      'content-manager.documentService.afterUpdate': true,
      'content-manager.documentService.afterDelete': true,
    },
  },
  cron: {
    enabled: env.bool('CRON_ENABLED', true),
  },
});
