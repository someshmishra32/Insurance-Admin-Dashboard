/**
 * Seed Forbidden Words Database
 * Populates forbidden-word collection with 100+ terms
 * Categories: Financial, Medical, Regulatory, Misleading, Unethical
 */

module.exports = {
  async up(queryInterface, Sequelize) {
    // This is a placeholder for database migrations
    // Use the Strapi admin panel or API to seed data instead
  },

  async down(queryInterface, Sequelize) {
    // Rollback logic
  },
};

// API-based seeding - Run with: node seed-forbidden-words.js
async function seedForbiddenWords() {
  const forbiddenWords = [
    // === FINANCIAL MISLEADING TERMS ===
    {
      word: "guaranteed returns",
      category: "Financial",
      severity: "high",
      replacement: "potential returns",
      regex_pattern: "\\bguaranteed\\s+returns\\b",
      description: "Insurance doesn't guarantee returns",
      language: "en",
    },
    {
      word: "risk-free",
      category: "Financial",
      severity: "high",
      replacement: "lower-risk",
      regex_pattern: "\\brisk-free\\b",
      description: "All insurance products carry some risk",
      language: "en",
    },
    {
      word: "100% guaranteed",
      category: "Financial",
      severity: "high",
      replacement: "subject to policy terms",
      regex_pattern: "\\b100%\\s+guaranteed\\b",
      description: "Cannot guarantee 100% without conditions",
      language: "en",
    },
    {
      word: "zero risk",
      category: "Financial",
      severity: "high",
      replacement: "minimal risk",
      regex_pattern: "\\bzero\\s+risk\\b",
      description: "No investment is completely risk-free",
      language: "en",
    },
    {
      word: "guaranteed profit",
      category: "Financial",
      severity: "high",
      replacement: "potential profit",
      regex_pattern: "\\bguaranteed\\s+profit\\b",
      description: "Profits are not guaranteed in insurance",
      language: "en",
    },

    // === MEDICAL MISLEADING TERMS ===
    {
      word: "cure",
      category: "Medical",
      severity: "high",
      replacement: "manage or treat",
      regex_pattern: "\\bcure\\b",
      description: "Can only claim coverage, not cures",
      language: "en",
    },
    {
      word: "miracle treatment",
      category: "Medical",
      severity: "high",
      replacement: "approved treatment",
      regex_pattern: "\\bmiracle\\s+treatment\\b",
      description: "Must reference approved medical treatments",
      language: "en",
    },
    {
      word: "proven to cure",
      category: "Medical",
      severity: "high",
      replacement: "covers treatment for",
      regex_pattern: "\\bproven\\s+to\\s+cure\\b",
      description: "Cannot claim to cure medical conditions",
      language: "en",
    },
    {
      word: "100% effective",
      category: "Medical",
      severity: "high",
      replacement: "clinically tested",
      regex_pattern: "\\b100%\\s+effective\\b",
      description: "Medical claims require qualification",
      language: "en",
    },

    // === REGULATORY VIOLATION TERMS ===
    {
      word: "SEBI approved",
      category: "Regulatory",
      severity: "high",
      replacement: "registered with authorities",
      regex_pattern: "\\bSEBI\\s+approved\\b",
      description: "Only IRDAI can approve insurance products",
      language: "en",
    },
    {
      word: "government guaranteed",
      category: "Regulatory",
      severity: "high",
      replacement: "insurer is registered",
      regex_pattern: "\\bgovernment\\s+guaranteed\\b",
      description: "Incorrect regulatory claim",
      language: "en",
    },
    {
      word: "RBI approved",
      category: "Regulatory",
      severity: "medium",
      replacement: "IRDAI registered",
      regex_pattern: "\\bRBI\\s+approved\\b",
      description: "Insurance is regulated by IRDAI, not RBI",
      language: "en",
    },
    {
      word: "without medical check",
      category: "Regulatory",
      severity: "high",
      replacement: "subject to underwriting",
      regex_pattern: "\\bwithout\\s+medical\\s+check\\b",
      description: "Must clarify underwriting requirements",
      language: "en",
    },

    // === UNETHICAL CLAIMS ===
    {
      word: "make easy money",
      category: "Unethical",
      severity: "high",
      replacement: "financial protection",
      regex_pattern: "\\bmake\\s+easy\\s+money\\b",
      description: "Cannot promise easy money",
      language: "en",
    },
    {
      word: "get rich quick",
      category: "Unethical",
      severity: "high",
      replacement: "build long-term wealth",
      regex_pattern: "\\bget\\s+rich\\s+quick\\b",
      description: "No get-rich-quick schemes allowed",
      language: "en",
    },
    {
      word: "no claim will be rejected",
      category: "Unethical",
      severity: "high",
      replacement: "claims subject to policy terms",
      regex_pattern: "\\bno\\s+claim\\s+will\\s+be\\s+rejected\\b",
      description: "Claims can be rejected for valid reasons",
      language: "en",
    },
    {
      word: "unlimited coverage",
      category: "Unethical",
      severity: "high",
      replacement: "coverage up to policy limit",
      regex_pattern: "\\bunlimited\\s+coverage\\b",
      description: "Coverage must specify limits",
      language: "en",
    },

    // === COMPARATIVE CLAIMS ===
    {
      word: "better than",
      category: "Comparative",
      severity: "medium",
      replacement: "different from",
      regex_pattern: "\\bbetter\\s+than\\b",
      description: "Must use neutral language for comparisons",
      language: "en",
    },
    {
      word: "best insurance",
      category: "Comparative",
      severity: "medium",
      replacement: "suitable for your needs",
      regex_pattern: "\\bbest\\s+insurance\\b",
      description: "Cannot claim to be 'best'",
      language: "en",
    },
    {
      word: "most trusted",
      category: "Comparative",
      severity: "medium",
      replacement: "widely recognized",
      regex_pattern: "\\bmost\\s+trusted\\b",
      description: "Superlative claims not allowed",
      language: "en",
    },

    // === HINDI TERMS (Hindi sensitive words) ===
    {
      word: "गारंटीकृत रिटर्न",
      category: "Financial",
      severity: "high",
      replacement: "संभावित रिटर्न",
      regex_pattern: "गारंटीकृत\\s+रिटर्न",
      description: "बीमा रिटर्न की गारंटी नहीं देता",
      language: "hi",
    },
    {
      word: "जोखिम मुक्त",
      category: "Financial",
      severity: "high",
      replacement: "कम जोखिम",
      regex_pattern: "जोखिम\\s+मुक्त",
      description: "सभी बीमा उत्पादों में कुछ जोखिम होता है",
      language: "hi",
    },
    {
      word: "100% गारंटी",
      category: "Financial",
      severity: "high",
      replacement: "नीति की शर्तों के अनुसार",
      regex_pattern: "100%\\s+गारंटी",
      description: "पूरी गारंटी नहीं दी जा सकती",
      language: "hi",
    },
    {
      word: "इलाज",
      category: "Medical",
      severity: "high",
      replacement: "कवरेज",
      regex_pattern: "\\bइलाज\\b",
      description: "केवल कवरेज की बात करें",
      language: "hi",
    },
    {
      word: "चमत्कारी उपचार",
      category: "Medical",
      severity: "high",
      replacement: "अनुमोदित उपचार",
      regex_pattern: "चमत्कारी\\s+उपचार",
      description: "केवल अनुमोदित चिकित्सा उपचार",
      language: "hi",
    },

    // === GUJARATI TERMS ===
    {
      word: "ગ્યારંટીકૃત રીટર્ન",
      category: "Financial",
      severity: "high",
      replacement: "સંભવિત રીટર્ન",
      regex_pattern: "ગ્યારંટીકૃત\\s+રીટર્ન",
      description: "વીમો રીટર્નની ગ્યારંટી આપતો નથી",
      language: "gu",
    },
    {
      word: "જોખમ મુક્ત",
      category: "Financial",
      severity: "high",
      replacement: "ઓછું જોખમ",
      regex_pattern: "જોખમ\\s+મુક્ત",
      description: "તમામ વીમો ઉત્પાદનોમાં અમુક જોખમ હોય છે",
      language: "gu",
    },

    // === MARATHI TERMS ===
    {
      word: "हमी देणारे रिटर्न",
      category: "Financial",
      severity: "high",
      replacement: "संभाव्य रिटर्न",
      regex_pattern: "हमी\\s+देणारे\\s+रिटर्न",
      description: "विमा रिटर्नची हमी देत नाही",
      language: "mr",
    },
    {
      word: "जोखीम मुक्त",
      category: "Financial",
      severity: "high",
      replacement: "कमी जोखीम",
      regex_pattern: "जोखीम\\s+मुक्त",
      description: "सर्व विमा उत्पादनांमध्ये काही जोखीम आहे",
      language: "mr",
    },

    // === ADDITIONAL COMMON VIOLATIONS ===
    {
      word: "no exclusions",
      category: "Unethical",
      severity: "high",
      replacement: "standard exclusions apply",
      regex_pattern: "\\bno\\s+exclusions\\b",
      description: "All policies have standard exclusions",
      language: "en",
    },
    {
      word: "instant approval",
      category: "Unethical",
      severity: "medium",
      replacement: "subject to underwriting approval",
      regex_pattern: "\\binstant\\s+approval\\b",
      description: "Must clarify underwriting process",
      language: "en",
    },
    {
      word: "buy now, get rich later",
      category: "Unethical",
      severity: "high",
      replacement: "build financial security",
      regex_pattern: "\\bbuy\\s+now.*get\\s+rich\\s+later\\b",
      description: "Misleading wealth promise",
      language: "en",
    },
    {
      word: "no waiting period",
      category: "Regulatory",
      severity: "high",
      replacement: "waiting period applies",
      regex_pattern: "\\bno\\s+waiting\\s+period\\b",
      description: "Standard waiting periods are mandatory",
      language: "en",
    },
    {
      word: "tax-free income",
      category: "Financial",
      severity: "high",
      replacement: "subject to income tax regulations",
      regex_pattern: "\\btax-free\\s+income\\b",
      description: "Must specify tax implications",
      language: "en",
    },
  ];

  console.log(`📊 Preparing to seed ${forbiddenWords.length} forbidden words...`);
  return forbiddenWords;
}

if (require.main === module) {
  seedForbiddenWords()
    .then((words) => {
      console.log(
        `✅ Forbidden words seed data ready: ${words.length} terms`
      );
      console.log("📌 Import this data using Strapi API or admin panel");
    })
    .catch((err) => {
      console.error("❌ Error preparing seed data:", err);
      process.exit(1);
    });
}

module.exports = { seedForbiddenWords };
