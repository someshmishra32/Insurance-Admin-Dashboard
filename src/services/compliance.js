// Compliance Service - Forbidden Words Detection
// Detects prohibited terms in insurance content per IRDAI guidelines

'use strict';

const FORBIDDEN_WORDS_CONFIG = {
  'misleading-claims': [
    'guaranteed',
    'guaranteed returns',
    'assured profit',
    'assured returns',
    'sure profit',
    'will definitely',
    'always profitable',
    'never lose',
    'best investment',
    'highest returns',
    'without risk',
    'risk-free',
  ],
  'prohibited-terms': [
    'unlimited coverage',
    'premium-back',
    'money-back',
    'surrender value',
    'free insurance',
    'free coverage',
    'bonus guaranteed',
  ],
  'data-privacy': [
    'collect personal information',
    'share with third parties',
    'sell your data',
    'track your location',
    'monitor your activity',
  ],
  'regulatory-violations': [
    'avoid tax',
    'tax evasion',
    'regulatory approval pending',
    'not yet approved',
    'unlicensed',
  ],
};

module.exports = {
  /**
   * Check content for forbidden words
   * @param {string} content - Content to check
   * @returns {Array} Array of forbidden word matches
   */
  detectForbiddenWords(content) {
    const matches = [];
    const lowerContent = content.toLowerCase();

    for (const [category, words] of Object.entries(FORBIDDEN_WORDS_CONFIG)) {
      words.forEach((word) => {
        const regex = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
        let match;

        while ((match = regex.exec(content)) !== null) {
          matches.push({
            word,
            category,
            context: extractContext(content, match.index),
            replacement: getSuggestion(word, category),
            position: match.index,
          });
        }
      });
    }

    return matches;
  },

  /**
   * Validate content for IRDAI compliance
   * @param {Object} content - Content object with title, body, etc
   * @returns {Object} Compliance report
   */
  validateIrdaiCompliance(content) {
    const report = {
      compliant: true,
      issues: [],
      warnings: [],
      forbiddenWords: [],
    };

    // Check for forbidden words
    const forbiddenMatches = this.detectForbiddenWords(content.title + ' ' + content.body);
    if (forbiddenMatches.length > 0) {
      report.compliant = false;
      report.forbiddenWords = forbiddenMatches;
      report.issues.push({
        type: 'forbidden-words',
        severity: 'critical',
        count: forbiddenMatches.length,
      });
    }

    // Check for required disclaimers
    if (!content.body.toLowerCase().includes('disclaimer')) {
      report.warnings.push({
        type: 'missing-disclaimer',
        severity: 'high',
      });
    }

    // Check for IRDAI reference
    if (!content.body.toLowerCase().includes('irdai')) {
      report.warnings.push({
        type: 'missing-irdai-reference',
        severity: 'medium',
      });
    }

    // Check claim substantiation
    const claims = extractClaims(content.body);
    const unsubstantiatedClaims = claims.filter((claim) => !hasSubstantiation(claim, content));

    if (unsubstantiatedClaims.length > 0) {
      report.warnings.push({
        type: 'unsubstantiated-claims',
        severity: 'high',
        count: unsubstantiatedClaims.length,
      });
    }

    return report;
  },

  /**
   * Check DPDP Act compliance
   * @param {Object} content - Content to check
   * @returns {Object} DPDP compliance report
   */
  validateDpdpCompliance(content) {
    const report = {
      compliant: true,
      issues: [],
      requiresConsent: false,
    };

    // Check if content processes personal data
    const dataProcessingPatterns = [
      /collect.*\b(email|phone|name|address|age|income)\b/gi,
      /store.*\b(personal|data|information)\b/gi,
      /share.*\b(third.?party|external|partner)\b/gi,
    ];

    let processesPersonalData = false;
    dataProcessingPatterns.forEach((pattern) => {
      if (pattern.test(content.body)) {
        processesPersonalData = true;
      }
    });

    if (processesPersonalData) {
      report.requiresConsent = true;

      // Check for privacy policy link
      if (!content.body.includes('privacy policy') && !content.privacyLink) {
        report.compliant = false;
        report.issues.push({
          type: 'missing-privacy-policy',
          severity: 'critical',
        });
      }

      // Check for consent mechanism
      if (!content.consentCheckbox) {
        report.compliant = false;
        report.issues.push({
          type: 'missing-consent-mechanism',
          severity: 'critical',
        });
      }
    }

    return report;
  },

  /**
   * Get standard IRDAI-approved disclaimer
   * @returns {string} Standard disclaimer text
   */
  getStandardDisclaimer() {
    return `
      <div class="compliance-disclaimer">
        <h4>Important Disclaimer</h4>
        <p>This information is for educational purposes only and should not be considered as professional financial advice. 
        Insurance products are subject to the approval and regulations of the Insurance Regulatory and Development Authority (IRDAI). 
        Please review the policy documents carefully and consult with a registered insurance agent before making any purchase decisions.</p>
        <p><strong>Data Privacy Notice:</strong> We comply with the Digital Personal Data Protection Act, 2023. Your personal information 
        will be used only for the purposes stated and will not be shared with third parties without your explicit consent.</p>
      </div>
    `;
  },

  /**
   * Auto-inject disclaimers into content
   * @param {string} content - Content to enhance
   * @returns {string} Content with injected disclaimers
   */
  injectDisclaimers(content) {
    const disclaimer = this.getStandardDisclaimer();

    // Add to end of content
    return content + disclaimer;
  },
};

/**
 * Extract surrounding context of a match
 */
function extractContext(content, index, contextLength = 50) {
  const start = Math.max(0, index - contextLength);
  const end = Math.min(content.length, index + contextLength);
  return content.substring(start, end).trim();
}

/**
 * Get suggested replacement for forbidden word
 */
function getSuggestion(word, category) {
  const suggestions = {
    'guaranteed': 'may provide (or similar cautious language)',
    'guaranteed returns': 'potential returns (subject to market conditions)',
    'assured profit': 'expected returns (based on historical data)',
    'without risk': 'with managed risk levels',
    'best investment': 'competitive investment option',
    'unlimited coverage': 'coverage up to specified limits',
    'free insurance': 'at no additional cost (within policy terms)',
  };

  return suggestions[word] || `Use alternative wording that does not imply guaranteed outcomes`;
}

/**
 * Extract claim statements from content
 */
function extractClaims(content) {
  const claimPatterns = [/claims?:/gi, /\b(ensures?|guarantees?|provides?)\b/gi];
  const claims = [];

  claimPatterns.forEach((pattern) => {
    let match;
    while ((match = pattern.exec(content)) !== null) {
      const start = Math.max(0, match.index - 50);
      const end = Math.min(content.length, match.index + 100);
      claims.push(content.substring(start, end).trim());
    }
  });

  return claims;
}

/**
 * Check if claim has substantiation
 */
function hasSubstantiation(claim, content) {
  const substantiationPatterns = [
    /according to/gi,
    /based on/gi,
    /data shows/gi,
    /research indicates/gi,
    /studies show/gi,
  ];

  return substantiationPatterns.some((pattern) => pattern.test(content.body));
}
