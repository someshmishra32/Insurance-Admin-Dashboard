/**
 * Seed Compliance Rules Database
 * Populates compliance-rule collection with 20+ configurable rules
 * Rules include IRDAI, DPDP, Consumer Protection, and custom business rules
 */

module.exports = {
  async up(queryInterface, Sequelize) {
    // Placeholder for database migrations
  },

  async down(queryInterface, Sequelize) {
    // Rollback logic
  },
};

// API-based seeding
async function seedComplianceRules() {
  const complianceRules = [
    // === IRDAI MANDATORY RULES ===
    {
      title: "IRDAI Disclaimer Requirement",
      description:
        "Every insurance content must include IRDAI disclaimer about regulatory authority",
      category: "IRDAI",
      severity: "critical",
      rule_type: "mandatory_disclaimer",
      regex_pattern: "IRDAI",
      required_content:
        "This insurance is regulated by the Insurance Regulatory and Development Authority of India (IRDAI)",
      auto_fix: true,
      fixed_text:
        "This insurance is regulated by the Insurance Regulatory and Development Authority of India (IRDAI)",
      enabled: true,
    },
    {
      title: "IRDAI Registration Number Display",
      description:
        "Every insurer mentioned must include IRDAI registration number",
      category: "IRDAI",
      severity: "high",
      rule_type: "data_requirement",
      regex_pattern: "\\b[A-Z]+\\s+Insurance\\b",
      required_content: "IRDAI Reg No",
      auto_fix: false,
      enabled: true,
    },
    {
      title: "Waiting Period Disclosure",
      description:
        "All health insurance policies must mention waiting period for pre-existing conditions",
      category: "IRDAI",
      severity: "high",
      rule_type: "mandatory_disclosure",
      regex_pattern: "\\bhealth\\s+insurance\\b",
      required_content: "waiting period",
      auto_fix: false,
      enabled: true,
    },
    {
      title: "Claim Settlement Ratio Display",
      description:
        "Must display actual claim settlement ratio as per IRDAI data",
      category: "IRDAI",
      severity: "high",
      rule_type: "data_accuracy",
      regex_pattern: "\\bclaim\\s+settlement\\b",
      required_content: "percentage",
      auto_fix: false,
      enabled: true,
    },
    {
      title: "Exclusions Disclosure",
      description: "All policies must clearly list exclusions and limitations",
      category: "IRDAI",
      severity: "high",
      rule_type: "mandatory_disclosure",
      regex_pattern: "\\bcoverage\\b|\\bbenefits\\b",
      required_content: "exclusions",
      auto_fix: false,
      enabled: true,
    },

    // === DPDP (DATA PROTECTION) RULES ===
    {
      title: "DPDP Consent Language",
      description:
        "Content collecting personal data must include DPDP consent language",
      category: "DPDP",
      severity: "critical",
      rule_type: "legal_requirement",
      regex_pattern: "\\b(email|phone|name)\\b",
      required_content: "DPDP",
      auto_fix: true,
      fixed_text:
        "Your data is collected and processed in compliance with the Digital Personal Data Protection Act, 2023",
      enabled: true,
    },
    {
      title: "Privacy Policy Link",
      description: "Every form/page must link to privacy policy",
      category: "DPDP",
      severity: "high",
      rule_type: "link_requirement",
      regex_pattern: "form|contact",
      required_content: "privacy",
      auto_fix: false,
      enabled: true,
    },
    {
      title: "Data Processing Transparency",
      description: "Must explain how user data is used and stored",
      category: "DPDP",
      severity: "high",
      rule_type: "disclosure",
      regex_pattern: "\\bdata\\b",
      required_content: "processing",
      auto_fix: false,
      enabled: true,
    },

    // === CONSUMER PROTECTION RULES ===
    {
      title: "Right to Reject Disclosure",
      description:
        "Inform customers about right to reject policy within cooling-off period",
      category: "Consumer Protection",
      severity: "high",
      rule_type: "mandatory_disclosure",
      regex_pattern: "\\bpolicy\\b.*\\bpurchase\\b",
      required_content: "cooling-off|30 days",
      auto_fix: true,
      fixed_text:
        "You have the right to reject this policy within 30 days of purchase (cooling-off period)",
      enabled: true,
    },
    {
      title: "Complaint Redressal Information",
      description: "Must provide information about complaint redressal mechanism",
      category: "Consumer Protection",
      severity: "high",
      rule_type: "contact_requirement",
      regex_pattern: ".*",
      required_content: "complaint|grievance",
      auto_fix: false,
      enabled: true,
    },
    {
      title: "Comparison Fairness",
      description:
        "When comparing policies, must use objective criteria without bias",
      category: "Consumer Protection",
      severity: "medium",
      rule_type: "comparative_claim",
      regex_pattern: "\\bcompare\\b|\\bvs\\b|\\bbetter\\b",
      required_content: "fair|objective",
      auto_fix: false,
      enabled: true,
    },

    // === CUSTOM BUSINESS RULES ===
    {
      title: "Medical Qualification Requirement",
      description:
        "Medical advice content must be attributed to qualified medical professionals",
      category: "Content Quality",
      severity: "high",
      rule_type: "source_requirement",
      regex_pattern: "\\bmedical\\b|\\bdoctor\\b|\\bhealth\\b",
      required_content: "qualified|expert|doctor",
      auto_fix: false,
      enabled: true,
    },
    {
      title: "Financial Advice Disclaimer",
      description:
        "Financial advice must include disclaimer that it's not personalized advice",
      category: "Content Quality",
      severity: "high",
      rule_type: "disclaimer_requirement",
      regex_pattern: "\\b(invest|returns|premium|cost)\\b",
      required_content:
        "This is general information and not personalized financial advice",
      auto_fix: true,
      fixed_text:
        "This is general information and not personalized financial advice. Consult a financial advisor for your specific situation.",
      enabled: true,
    },
    {
      title: "Age Relevance Check",
      description: "Insurance products should be relevant to mentioned age groups",
      category: "Data Accuracy",
      severity: "medium",
      rule_type: "validation",
      regex_pattern: "\\b(age|years)\\b",
      required_content: "age",
      auto_fix: false,
      enabled: true,
    },
    {
      title: "Premium Accuracy Verification",
      description: "Premium amounts must be verified against current rates",
      category: "Data Accuracy",
      severity: "high",
      rule_type: "price_validation",
      regex_pattern: "\\b(₹|premium|cost|price)\\b.*\\d+",
      required_content: "premium",
      auto_fix: false,
      enabled: true,
    },

    // === LANGUAGE SPECIFIC RULES ===
    {
      title: "No Misleading Language - Hindi",
      description:
        "Hindi content must not use misleading terminology in insurance context",
      category: "Language",
      severity: "high",
      rule_type: "terminology",
      regex_pattern: "\\b(बीमा|कवर)\\b",
      required_content: "",
      auto_fix: false,
      enabled: true,
    },
    {
      title: "No Misleading Language - Gujarati",
      description:
        "Gujarati content must not use misleading terminology in insurance context",
      category: "Language",
      severity: "high",
      rule_type: "terminology",
      regex_pattern: "\\b(વીમો|કવર)\\b",
      required_content: "",
      auto_fix: false,
      enabled: true,
    },
    {
      title: "No Misleading Language - Marathi",
      description:
        "Marathi content must not use misleading terminology in insurance context",
      category: "Language",
      severity: "high",
      rule_type: "terminology",
      regex_pattern: "\\b(विमा|कव्हर)\\b",
      required_content: "",
      auto_fix: false,
      enabled: true,
    },

    // === SPECIAL CASE RULES ===
    {
      title: "Tax Benefit Claims Accuracy",
      description: "Tax benefit claims must be compliant with current IT laws",
      category: "Financial Accuracy",
      severity: "high",
      rule_type: "accuracy_requirement",
      regex_pattern: "\\b(tax|section 80D|deduction)\\b",
      required_content: "tax|section 80D",
      auto_fix: false,
      enabled: true,
    },
    {
      title: "Maturity Benefit Clarity",
      description: "Maturity benefits must clearly state conditions and timelines",
      category: "IRDAI",
      severity: "high",
      rule_type: "transparency",
      regex_pattern: "\\bmaturity\\b",
      required_content: "maturity|years|conditions",
      auto_fix: false,
      enabled: true,
    },
    {
      title: "Rider Information Completeness",
      description: "All optional riders must include cost and coverage details",
      category: "IRDAI",
      severity: "medium",
      rule_type: "completeness",
      regex_pattern: "\\brider\\b|\\badd-on\\b",
      required_content: "cost|coverage|premium",
      auto_fix: false,
      enabled: true,
    },
  ];

  console.log(`📊 Preparing to seed ${complianceRules.length} compliance rules...`);
  return complianceRules;
}

if (require.main === module) {
  seedComplianceRules()
    .then((rules) => {
      console.log(`✅ Compliance rules seed data ready: ${rules.length} rules`);
      console.log("📌 Import this data using Strapi API or admin panel");
    })
    .catch((err) => {
      console.error("❌ Error preparing seed data:", err);
      process.exit(1);
    });
}

module.exports = { seedComplianceRules };
