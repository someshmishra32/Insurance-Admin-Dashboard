// Multi-Language Support Configuration
// Supports English, Hindi, Gujarati, Marathi

module.exports = {
  locales: [
    {
      code: 'en',
      name: 'English',
      default: true,
      direction: 'ltr',
    },
    {
      code: 'hi',
      name: 'Hindi (हिन्दी)',
      default: false,
      direction: 'ltr',
    },
    {
      code: 'gu',
      name: 'Gujarati (ગુજરાતી)',
      default: false,
      direction: 'ltr',
    },
    {
      code: 'mr',
      name: 'Marathi (मराठी)',
      default: false,
      direction: 'ltr',
    },
  ],

  fallback: {
    'hi': 'en',
    'gu': 'en',
    'mr': 'en',
  },

  contentTypes: {
    'api::blog-post.blog-post': true,
    'api::insurance-product.insurance-product': true,
    'api::disclaimer-template.disclaimer-template': true,
  },
};
