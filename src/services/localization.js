// Localization Service for Multi-Language Support
// Handles translation and localization across content types

'use strict';

module.exports = {
  /**
   * Get content in specified language with fallback
   */
  async getLocalizedContent(contentType, contentId, locale = 'en') {
    try {
      // Try to get content in requested locale
      let content = await strapi.entityService.findOne(
        contentType,
        contentId,
        {
          locale,
        }
      );

      // If not found and locale is not default, try fallback
      if (!content && locale !== 'en') {
        content = await strapi.entityService.findOne(
          contentType,
          contentId,
          {
            locale: 'en',
          }
        );
      }

      return content;
    } catch (error) {
      strapi.log.error('Failed to get localized content:', error);
      return null;
    }
  },

  /**
   * Get all language versions of content
   */
  async getAllVersions(contentType, contentId) {
    const versions = {};
    const locales = ['en', 'hi', 'gu', 'mr'];

    for (const locale of locales) {
      try {
        const content = await strapi.entityService.findOne(
          contentType,
          contentId,
          { locale }
        );

        if (content) {
          versions[locale] = content;
        }
      } catch (error) {
        // Locale version not found
      }
    }

    return versions;
  },

  /**
   * Create content in multiple languages
   */
  async createMultiLanguage(contentType, data, locales = ['en']) {
    const createdVersions = {};

    for (const locale of locales) {
      try {
        const localeData = {
          ...data[locale],
          locale,
        };

        const created = await strapi.entityService.create(
          contentType,
          {
            data: localeData,
          }
        );

        createdVersions[locale] = created;
      } catch (error) {
        strapi.log.error(`Failed to create content in ${locale}:`, error);
      }
    }

    return createdVersions;
  },

  /**
   * Get localized disclaimer
   */
  async getLocalizedDisclaimer(category, language = 'en') {
    const disclaimer = await strapi.entityService.findMany(
      'api::disclaimer-template.disclaimer-template',
      {
        filters: {
          category: { $eq: category },
          language: { $eq: language },
          isActive: { $eq: true },
        },
        limit: 1,
      }
    );

    if (disclaimer.length === 0 && language !== 'en') {
      // Fallback to English
      return await this.getLocalizedDisclaimer(category, 'en');
    }

    return disclaimer[0] || null;
  },

  /**
   * Translate disclaimer template
   */
  async translateDisclaimer(disclaimerId, targetLanguage) {
    const original = await strapi.entityService.findOne(
      'api::disclaimer-template.disclaimer-template',
      disclaimerId
    );

    if (!original) {
      throw new Error('Disclaimer not found');
    }

    // Call translation service
    const translations = await this.translateContent(
      {
        content: original.content,
        shortVersion: original.shortVersion,
      },
      original.language,
      targetLanguage
    );

    // Create translated version
    const translated = await strapi.entityService.create(
      'api::disclaimer-template.disclaimer-template',
      {
        data: {
          name: `${original.name} (${targetLanguage})`,
          category: original.category,
          language: targetLanguage,
          content: translations.content,
          shortVersion: translations.shortVersion,
          placement: original.placement,
          applicableToContentTypes: original.applicableToContentTypes,
          priority: original.priority,
          irdaiCode: original.irdaiCode,
          isActive: original.isActive,
        },
      }
    );

    return translated;
  },

  /**
   * Translate content using external service
   * Placeholder for actual translation API
   */
  async translateContent(content, fromLang, toLang) {
    // This would integrate with Google Translate, Azure Translator, etc.
    // For now, return structure with placeholder

    return {
      content: `[Translated to ${toLang}] ${content.content}`,
      shortVersion: `[${toLang}] ${content.shortVersion}`,
    };
  },

  /**
   * Get available languages
   */
  async getAvailableLanguages() {
    return ['en', 'hi', 'gu', 'mr'].map((code) => ({
      code,
      name: this.getLanguageName(code),
    }));
  },

  /**
   * Get language name
   */
  getLanguageName(code) {
    const names = {
      en: 'English',
      hi: 'हिन्दी',
      gu: 'ગુજરાતી',
      mr: 'मराठी',
    };
    return names[code] || code;
  },

  /**
   * Check translation completeness
   */
  async getTranslationStatus(contentType, contentId) {
    const versions = await this.getAllVersions(contentType, contentId);
    const locales = ['en', 'hi', 'gu', 'mr'];

    const status = {};
    for (const locale of locales) {
      status[locale] = {
        available: locale in versions,
        complete: locale in versions && versions[locale].publishedAt,
      };
    }

    return status;
  },

  /**
   * Get translation coverage report
   */
  async getTranslationCoverage(contentType) {
    const items = await strapi.entityService.findMany(contentType);

    const coverage = {
      en: 0,
      hi: 0,
      gu: 0,
      mr: 0,
      total: items.length,
    };

    const locales = Object.keys(coverage);
    for (const item of items) {
      locales.forEach((locale) => {
        // Check if item has this locale
        if (item.locale === locale) {
          coverage[locale]++;
        }
      });
    }

    // Calculate percentages
    const percentages = {};
    locales.forEach((locale) => {
      if (locale !== 'total') {
        percentages[locale] = Math.round((coverage[locale] / coverage.total) * 100);
      }
    });

    return {
      ...coverage,
      percentages,
    };
  },
};
