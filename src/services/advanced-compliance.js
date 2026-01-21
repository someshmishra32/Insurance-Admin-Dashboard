// Advanced Compliance Engine with Rules & Disclaimers
// Replaces basic compliance service with sophisticated rule-based system

'use strict';

module.exports = {
  /**
   * Run comprehensive compliance check on content
   * @param {Object} content - Content to check
   * @param {string} contentType - Type of content
   * @returns {Promise<Object>} Detailed compliance report
   */
  async comprehensiveCheck(content, contentType) {
    const report = {
      compliant: true,
      score: 100,
      issues: [],
      warnings: [],
      suggestions: [],
      forbiddenWords: [],
      requiredDisclaimers: [],
      timestamp: new Date(),
    };

    // 1. Get all active compliance rules
    const rules = await strapi.entityService.findMany(
      'api::compliance-rule.compliance-rule',
      {
        filters: {
          isActive: { $eq: true },
          applicableToContentTypes: { $in: [contentType, 'All'] },
        },
      }
    );

    // 2. Check against each rule
    for (const rule of rules) {
      const matches = this.checkRule(content, rule);

      if (matches.length > 0) {
        report.compliant = false;
        report.score -= rule.severity === 'Critical' ? 25 : 10;

        report.issues.push({
          rule: rule.name,
          severity: rule.severity,
          category: rule.category,
          matches: matches.length,
          suggestion: rule.suggestion,
          irdaiReference: rule.irdaiReference,
        });
      }
    }

    // 3. Get forbidden words from database
    const forbiddenWords = await strapi.entityService.findMany(
      'api::forbidden-word.forbidden-word',
      {
        filters: {
          isActive: { $eq: true },
          applicableToContentTypes: { $in: [contentType, 'All'] },
        },
      }
    );

    // 4. Check for forbidden words
    for (const forbiddenWord of forbiddenWords) {
      const matches = this.detectWord(content, forbiddenWord);

      if (matches.length > 0) {
        report.compliant = false;
        report.score -= forbiddenWord.severity === 'Critical' ? 20 : 5;

        report.forbiddenWords.push({
          word: forbiddenWord.word,
          category: forbiddenWord.category,
          severity: forbiddenWord.severity,
          matches: matches.length,
          suggestion: forbiddenWord.suggestedReplacement,
          irdaiReference: forbiddenWord.irdaiReference,
        });
      }
    }

    // 5. Get required disclaimers for this content type
    const disclaimers = await strapi.entityService.findMany(
      'api::disclaimer-template.disclaimer-template',
      {
        filters: {
          isActive: { $eq: true },
          applicableToContentTypes: { $in: [contentType, 'All'] },
        },
        sort: { priority: 'asc' },
      }
    );

    // 6. Check if required disclaimers present
    for (const disclaimer of disclaimers) {
      const contentStr =
        typeof content === 'string' ? content : JSON.stringify(content);

      if (!contentStr.toLowerCase().includes(disclaimer.category.toLowerCase())) {
        report.requiredDisclaimers.push({
          template: disclaimer.name,
          category: disclaimer.category,
          content: disclaimer.content,
          placement: disclaimer.placement,
        });
      }
    }

    // 7. Normalize score
    report.score = Math.max(0, report.score);

    // 8. Create compliance log
    await this.logComplianceCheck(content, contentType, report);

    return report;
  },

  /**
   * Check content against a specific compliance rule
   */
  checkRule(content, rule) {
    const contentStr =
      typeof content === 'string' ? content : JSON.stringify(content);

    try {
      const regex = new RegExp(rule.pattern, 'gi');
      const matches = [];
      let match;

      while ((match = regex.exec(contentStr)) !== null) {
        matches.push({
          text: match[0],
          position: match.index,
          context: this.extractContext(contentStr, match.index),
        });
      }

      return matches;
    } catch (error) {
      strapi.log.error('Rule pattern error:', error);
      return [];
    }
  },

  /**
   * Detect forbidden word in content
   */
  detectWord(content, forbiddenWord) {
    const contentStr =
      typeof content === 'string' ? content : JSON.stringify(content);

    const flags = forbiddenWord.caseSensitive ? 'g' : 'gi';
    let pattern = forbiddenWord.word;

    // Add word boundaries if whole word only
    if (forbiddenWord.wholeWordOnly) {
      pattern = `\\b${pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`;
    } else {
      pattern = pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    try {
      const regex = new RegExp(pattern, flags);
      const matches = [];
      let match;

      while ((match = regex.exec(contentStr)) !== null) {
        matches.push({
          word: match[0],
          position: match.index,
          context: this.extractContext(contentStr, match.index),
        });
      }

      return matches;
    } catch (error) {
      strapi.log.error('Word detection error:', error);
      return [];
    }
  },

  /**
   * Extract context around a match
   */
  extractContext(text, index, length = 50) {
    const start = Math.max(0, index - length);
    const end = Math.min(text.length, index + length);
    return text.substring(start, end).trim();
  },

  /**
   * Get disclaimers required for content
   */
  async getRequiredDisclaimers(contentType, language = 'English') {
    const disclaimers = await strapi.entityService.findMany(
      'api::disclaimer-template.disclaimer-template',
      {
        filters: {
          isActive: { $eq: true },
          language: { $eq: language },
          applicableToContentTypes: { $in: [contentType, 'All'] },
          $or: [
            { expiryDate: { $null: true } },
            { expiryDate: { $gte: new Date() } },
          ],
        },
        sort: { priority: 'asc' },
      }
    );

    return disclaimers;
  },

  /**
   * Auto-inject disclaimers into content
   */
  async injectDisclaimers(content, contentType, language = 'English') {
    const disclaimers = await this.getRequiredDisclaimers(contentType, language);

    let enhancedContent = content;

    for (const disclaimer of disclaimers) {
      if (disclaimer.placement === 'Bottom') {
        enhancedContent += `\n\n${disclaimer.content}`;
      } else if (disclaimer.placement === 'Top') {
        enhancedContent = `${disclaimer.content}\n\n${enhancedContent}`;
      }
    }

    return enhancedContent;
  },

  /**
   * Get applicable IRDAI guidelines
   */
  async getApplicableGuidelines(category) {
    const guidelines = await strapi.entityService.findMany(
      'api::irdai-guideline.irdai-guideline',
      {
        filters: {
          status: { $eq: 'Active' },
          category: { $eq: category },
          effectiveDate: { $lte: new Date() },
          $or: [
            { expiryDate: { $null: true } },
            { expiryDate: { $gte: new Date() } },
          ],
        },
        populate: ['keyPoints', 'complianceChecklist', 'relatedRules', 'relatedDisclaimers'],
      }
    );

    return guidelines;
  },

  /**
   * Validate DPDP Act compliance
   */
  async validateDpdpCompliance(content) {
    const report = {
      compliant: true,
      issues: [],
      requiresConsent: false,
    };

    // Get DPDP guidelines
    const dpdpGuidelines = await strapi.entityService.findMany(
      'api::irdai-guideline.irdai-guideline',
      {
        filters: {
          status: { $eq: 'Active' },
          category: { $eq: 'Data Protection' },
        },
      }
    );

    // Check for personal data processing
    const dataProcessingPatterns = [
      /\b(email|phone|contact|personal|data|information|collect|store|share|process)\b/gi,
    ];

    let processesData = false;
    for (const pattern of dataProcessingPatterns) {
      if (
        pattern.test(
          typeof content === 'string' ? content : JSON.stringify(content)
        )
      ) {
        processesData = true;
        break;
      }
    }

    if (processesData) {
      report.requiresConsent = true;

      // Check for privacy policy reference
      const contentStr =
        typeof content === 'string' ? content : JSON.stringify(content);
      if (
        !contentStr.toLowerCase().includes('privacy') &&
        !contentStr.toLowerCase().includes('consent') &&
        !contentStr.toLowerCase().includes('dpdp')
      ) {
        report.compliant = false;
        report.issues.push({
          type: 'missing-privacy-notice',
          severity: 'critical',
          suggestion: 'Add privacy policy reference and consent mechanism',
        });
      }
    }

    return report;
  },

  /**
   * Log compliance check for audit trail
   */
  async logComplianceCheck(content, contentType, report) {
    try {
      await strapi.entityService.create('api::compliance-log.compliance-log', {
        data: {
          content: typeof content === 'string' ? content : JSON.stringify(content),
          contentType,
          status: report.compliant ? 'Approved' : 'Flagged',
          issues: report.issues,
          forbiddenWordsFound: report.forbiddenWords,
          dpdpCompliant: report.score >= 70, // Threshold
        },
      });
    } catch (error) {
      strapi.log.error('Failed to log compliance check:', error);
    }
  },

  /**
   * Get compliance trends/stats
   */
  async getComplianceStats(days = 30) {
    const since = new Date();
    since.setDate(since.getDate() - days);

    const logs = await strapi.entityService.findMany(
      'api::compliance-log.compliance-log',
      {
        filters: {
          createdAt: { $gte: since },
        },
      }
    );

    const stats = {
      total: logs.length,
      approved: 0,
      flagged: 0,
      rejected: 0,
      avgScore: 0,
      topIssues: {},
      topForbiddenWords: {},
    };

    let scoreSum = 0;

    logs.forEach((log) => {
      if (log.status === 'Approved') stats.approved++;
      if (log.status === 'Flagged') stats.flagged++;
      if (log.status === 'Rejected') stats.rejected++;

      // Aggregate top issues
      log.issues?.forEach((issue) => {
        stats.topIssues[issue.rule] = (stats.topIssues[issue.rule] || 0) + 1;
      });

      // Aggregate forbidden words
      log.forbiddenWordsFound?.forEach((word) => {
        stats.topForbiddenWords[word.word] =
          (stats.topForbiddenWords[word.word] || 0) + 1;
      });
    });

    // Sort and limit
    stats.topIssues = Object.fromEntries(
      Object.entries(stats.topIssues)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)
    );

    stats.topForbiddenWords = Object.fromEntries(
      Object.entries(stats.topForbiddenWords)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)
    );

    return stats;
  },
};
