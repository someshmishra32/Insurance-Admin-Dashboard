module.exports = ({ env }) => ({
  upload: {
    config: {
      provider: env('UPLOAD_PROVIDER', 'local'),
      providerOptions: {
        localServer: {
          maxage: 60000,
        },
      },
      // AWS S3 Configuration
      ...(env('UPLOAD_PROVIDER') === 'aws-s3' && {
        provider: 'aws-s3',
        providerOptions: {
          s3Options: {
            accessKeyId: env('AWS_ACCESS_KEY_ID'),
            secretAccessKey: env('AWS_SECRET_ACCESS_KEY'),
            region: env('AWS_REGION', 'ap-south-1'),
            params: {
              Bucket: env('AWS_BUCKET_NAME'),
            },
          },
          params: {
            ACL: env('AWS_ACL', 'public-read'),
          },
        },
      }),
    },
    breakpoints: {
      lg: 1000,
      md: 750,
      sm: 500,
    },
  },
  /*
  email: {
    config: {
      provider: env('EMAIL_PROVIDER', 'sendgrid'),
      providerOptions: {
        key: env('SENDGRID_API_KEY'),
      },
      settings: {
        defaultFrom: env('EMAIL_FROM', 'noreply@insurewise.in'),
        defaultReplyTo: env('EMAIL_REPLY_TO', 'support@insurewise.in'),
      },
    },
  },
  // Redis Cache Configuration
  redis: {
    config: {
      connection: {
        host: env('REDIS_HOST', 'localhost'),
        port: env.int('REDIS_PORT', 6379),
        password: env('REDIS_PASSWORD', undefined),
        db: env.int('REDIS_DB', 0),
      },
    },
  },
  */
  // GraphQL
  graphql: {
    config: {
      endpoint: '/graphql',
      shadowCRUD: true,
      playgroundAlways: env.bool('GRAPHQL_PLAYGROUND', false),
      depthLimit: 7,
      amountLimit: 100,
      apolloServer: {
        tracing: false,
      },
    },
  },
});
