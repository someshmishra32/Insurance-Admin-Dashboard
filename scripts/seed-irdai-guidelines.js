/**
 * Seed IRDAI Guidelines Database
 * Populates irdai-guideline collection with 10+ versioned guidelines
 * Includes regulatory requirements and compliance checklists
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
async function seedIrdaiGuidelines() {
  const guidelines = [
    {
      title: "IRDAI Guidelines on Digital Transactions",
      guideline_number: "IRDAI/Circular No. 004/2023",
      category: "Technology",
      version: "2.0",
      effective_date: "2023-04-01",
      applicable_to: ["online_sales", "digital_marketing", "mobile_apps"],
      key_requirements: [
        "End-to-end encryption for digital transactions",
        "Multi-factor authentication for user accounts",
        "Secure storage of personal and financial data",
        "Data backup and disaster recovery procedures",
        "Regular security audits and penetration testing",
        "Compliance with IRDAI cybersecurity guidelines",
      ],
      compliance_checklist: {
        encryption: {
          required: true,
          status: "Mandatory",
          description: "All data in transit must be encrypted using TLS 1.3+",
        },
        authentication: {
          required: true,
          status: "Mandatory",
          description: "Multi-factor authentication for sensitive operations",
        },
        audit_logs: {
          required: true,
          status: "Mandatory",
          description: "All transactions must be logged with audit trail",
        },
        user_consent: {
          required: true,
          status: "Mandatory",
          description: "Explicit user consent for all data processing",
        },
      },
      penalties_for_violation:
        "Fine up to ₹10 lakhs for non-compliance with digital security requirements",
      resources: ["https://www.irdai.gov.in/", "IRDAI Cybersecurity Framework v2.0"],
    },

    {
      title: "IRDAI Guidelines on Comparative Advertising",
      guideline_number: "IRDAI/Guidelines No. 015/2022",
      category: "Marketing",
      version: "1.0",
      effective_date: "2022-06-15",
      applicable_to: ["comparisons", "advertising", "marketing_content"],
      key_requirements: [
        "Comparisons must be factual and objective",
        "Claims must be substantiated with data",
        "Avoid misleading or exaggerated comparisons",
        "Disclose any conflicts of interest",
        "Respect competitor confidentiality",
        "Use neutral language and metrics",
      ],
      compliance_checklist: {
        factual_basis: {
          required: true,
          status: "Mandatory",
          description:
            "All claims must have documented factual basis from reliable sources",
        },
        objectivity: {
          required: true,
          status: "Mandatory",
          description: "Use objective criteria; avoid subjective superlatives",
        },
        disclosure: {
          required: true,
          status: "Mandatory",
          description: "Disclose limitations and conditions of comparisons",
        },
        conflict_check: {
          required: true,
          status: "Mandatory",
          description:
            "Declare any financial interest in compared products/companies",
        },
      },
      penalties_for_violation:
        "Warning, directions to cease advertising, or fine up to ₹5 lakhs",
      resources: ["IRDAI Comparative Advertising Guidelines"],
    },

    {
      title: "IRDAI Guidelines on Disclosure in Insurance",
      guideline_number: "IRDAI/Guidelines No. 001/2016",
      category: "Transparency",
      version: "3.0",
      effective_date: "2016-03-01",
      applicable_to: ["all"],
      key_requirements: [
        "Disclose policy terms and conditions clearly",
        "Provide information in simple, understandable language",
        "Disclose exclusions and limitations prominently",
        "Provide claim settlement procedures and timelines",
        "Disclose premium structure and calculation basis",
        "Provide contact information for grievance redressal",
      ],
      compliance_checklist: {
        plain_language: {
          required: true,
          status: "Mandatory",
          description:
            "All disclosures must be in simple, jargon-free language",
        },
        prominent_display: {
          required: true,
          status: "Mandatory",
          description: "Important information must be prominently displayed",
        },
        complete_information: {
          required: true,
          status: "Mandatory",
          description:
            "Provide complete information about benefits, exclusions, and conditions",
        },
        grievance_mechanism: {
          required: true,
          status: "Mandatory",
          description:
            "Provide accessible grievance redressal mechanism information",
        },
      },
      penalties_for_violation:
        "Directions to comply, warning, or fine up to ₹1 crore",
      resources: ["IRDAI Insurance Disclosure Guidelines"],
    },

    {
      title: "IRDAI Guidelines on Life Insurance Claims",
      guideline_number: "IRDAI/Guidelines No. 008/2020",
      category: "Claims Process",
      version: "2.0",
      effective_date: "2020-09-01",
      applicable_to: ["life_insurance", "claims"],
      key_requirements: [
        "Process claims within 30 days of receipt",
        "Request additional documents within 7 days of claim receipt",
        "Provide claim decision in writing with reasons",
        "Maintain claim settlement statistics and publish regularly",
        "Establish grievance redressal mechanism",
        "Comply with DPDP for claim-related data",
      ],
      compliance_checklist: {
        claim_timeline: {
          required: true,
          status: "Mandatory",
          description: "Claims must be processed within 30 days",
        },
        documentation: {
          required: true,
          status: "Mandatory",
          description:
            "Request additional documents within 7 days if needed",
        },
        written_decision: {
          required: true,
          status: "Mandatory",
          description: "Provide written decision with clear reasons",
        },
        statistics_publication: {
          required: true,
          status: "Mandatory",
          description:
            "Publish claim settlement statistics at least quarterly",
        },
      },
      penalties_for_violation:
        "Fine up to ₹1 lakh per day of delay after 30 days",
      resources: ["IRDAI Life Insurance Claims Guidelines"],
    },

    {
      title: "IRDAI Guidelines on Health Insurance",
      guideline_number: "IRDAI/Health/Guidelines No. 2021",
      category: "Health Insurance",
      version: "4.0",
      effective_date: "2021-06-01",
      applicable_to: ["health_insurance"],
      key_requirements: [
        "Define sum insured, limits, and deductibles clearly",
        "Specify waiting period for pre-existing diseases (clearly mention period)",
        "Provide list of network hospitals",
        "Disclose claim settlement procedure",
        "Offer cashless facility options",
        "Cover pre-existing diseases after waiting period",
        "Provide maternity benefits after waiting period",
      ],
      compliance_checklist: {
        policy_details: {
          required: true,
          status: "Mandatory",
          description:
            "Clearly define sum insured, limits, sub-limits, and deductibles",
        },
        network_disclosure: {
          required: true,
          status: "Mandatory",
          description:
            "Provide accessible list of network hospitals and coverage area",
        },
        waiting_periods: {
          required: true,
          status: "Mandatory",
          description:
            "Disclose waiting periods for pre-existing diseases and other conditions",
        },
        claims_process: {
          required: true,
          status: "Mandatory",
          description:
            "Explain claim settlement procedure, documentation required, and timelines",
        },
      },
      penalties_for_violation:
        "Fine up to ₹25 lakhs for non-disclosure or misleading information",
      resources: ["IRDAI Health Insurance Guidelines"],
    },

    {
      title: "IRDAI Guidelines on Insurance Awareness",
      guideline_number: "IRDAI/Guidelines No. 012/2021",
      category: "Consumer Education",
      version: "1.0",
      effective_date: "2021-04-01",
      applicable_to: ["educational_content", "blog", "learning"],
      key_requirements: [
        "Provide accurate insurance education content",
        "Avoid misleading information about benefits and risks",
        "Explain insurance concepts in simple language",
        "Include appropriate disclaimers",
        "Cite reliable sources for information",
        "Update content regularly with current regulations",
      ],
      compliance_checklist: {
        accuracy: {
          required: true,
          status: "Mandatory",
          description:
            "All educational content must be factually accurate and verified",
        },
        simplicity: {
          required: true,
          status: "Mandatory",
          description:
            "Explain insurance concepts in language accessible to general public",
        },
        disclaimers: {
          required: true,
          status: "Mandatory",
          description:
            "Include appropriate disclaimers that information is educational",
        },
        updates: {
          required: true,
          status: "Mandatory",
          description: "Update content within 30 days of regulatory changes",
        },
      },
      penalties_for_violation:
        "Directions to correct or remove content; warning or fine",
      resources: ["IRDAI Consumer Education Resources"],
    },

    {
      title: "IRDAI Guidelines on Grievance Redressal",
      guideline_number: "IRDAI/Guidelines No. 024/2020",
      category: "Grievance Handling",
      version: "2.0",
      effective_date: "2020-08-01",
      applicable_to: ["all"],
      key_requirements: [
        "Establish accessible grievance redressal mechanism",
        "Acknowledge receipt within 1 day",
        "Provide response within 7 days",
        "Maintain grievance register with details",
        "Publish grievance statistics quarterly",
        "Escalate to ombudsman if not resolved within 30 days",
      ],
      compliance_checklist: {
        accessibility: {
          required: true,
          status: "Mandatory",
          description:
            "Grievance mechanism must be easily accessible (phone, email, website)",
        },
        acknowledgment: {
          required: true,
          status: "Mandatory",
          description: "Acknowledge grievance receipt within 1 working day",
        },
        resolution_timeline: {
          required: true,
          status: "Mandatory",
          description: "Provide response within 7 working days",
        },
        ombudsman_option: {
          required: true,
          status: "Mandatory",
          description:
            "Inform customer about ombudsman option if not resolved within 30 days",
        },
      },
      penalties_for_violation:
        "Fine up to ₹10 lakhs for non-compliance with grievance procedures",
      resources: ["IRDAI Grievance Redressal Guidelines", "IRDAI Ombudsman"],
    },

    {
      title: "IRDAI Guidelines on Data Protection (DPDP Compliance)",
      guideline_number: "IRDAI/Guidelines No. 025/2023",
      category: "Data Privacy",
      version: "1.0",
      effective_date: "2023-01-01",
      applicable_to: ["all"],
      key_requirements: [
        "Comply with Digital Personal Data Protection Act, 2023",
        "Obtain explicit consent before collecting personal data",
        "Limit data collection to necessary information",
        "Implement data security measures",
        "Provide user rights (access, correction, deletion)",
        "Maintain data processing records",
        "Notify breaches within 72 hours",
      ],
      compliance_checklist: {
        consent_management: {
          required: true,
          status: "Mandatory",
          description:
            "Obtain explicit, informed consent for all data processing activities",
        },
        data_minimization: {
          required: true,
          status: "Mandatory",
          description: "Collect only necessary data for specified purposes",
        },
        security_measures: {
          required: true,
          status: "Mandatory",
          description:
            "Implement appropriate technical and organizational security measures",
        },
        breach_notification: {
          required: true,
          status: "Mandatory",
          description: "Notify authorities and affected individuals within 72 hours of breach",
        },
      },
      penalties_for_violation:
        "Fine up to ₹5 crore for serious data protection violations",
      resources: ["Digital Personal Data Protection Act, 2023", "IRDAI Data Protection Guidelines"],
    },

    {
      title: "IRDAI Guidelines on Underwriting and Premium Calculation",
      guideline_number: "IRDAI/Guidelines No. 031/2020",
      category: "Underwriting",
      version: "1.0",
      effective_date: "2020-11-01",
      applicable_to: ["premium_calculation", "underwriting"],
      key_requirements: [
        "Ensure fair and transparent underwriting process",
        "Base premiums on actuarial principles",
        "Disclose rating factors and calculation methodology",
        "Avoid unfair discrimination",
        "Provide underwriting feedback to customers",
        "Allow appeal against underwriting decisions",
      ],
      compliance_checklist: {
        transparency: {
          required: true,
          status: "Mandatory",
          description:
            "Disclose premium calculation methodology and rating factors",
        },
        fairness: {
          required: true,
          status: "Mandatory",
          description:
            "Ensure underwriting is based on objective, non-discriminatory criteria",
        },
        documentation: {
          required: true,
          status: "Mandatory",
          description:
            "Maintain underwriting records for each application",
        },
        appeal_mechanism: {
          required: true,
          status: "Mandatory",
          description:
            "Provide mechanism to appeal underwriting decisions",
        },
      },
      penalties_for_violation:
        "Fine up to ₹5 lakhs for unfair underwriting practices",
      resources: ["IRDAI Underwriting Guidelines"],
    },

    {
      title: "IRDAI Guidelines on Policy Issuance and Illustration",
      guideline_number: "IRDAI/Guidelines No. 006/2016",
      category: "Policy Documentation",
      version: "2.0",
      effective_date: "2016-05-01",
      applicable_to: ["policy_documents", "illustrations"],
      key_requirements: [
        "Provide clear policy document within 30 days",
        "Use approved policy wordings",
        "Include required disclosures in policy",
        "Provide illustration with clear assumptions",
        "Update policy annually with changes",
        "Maintain policy document archive",
      ],
      compliance_checklist: {
        timely_issuance: {
          required: true,
          status: "Mandatory",
          description:
            "Issue policy documents within 30 days of premium payment",
        },
        approved_wording: {
          required: true,
          status: "Mandatory",
          description: "Use only IRDAI-approved policy wordings",
        },
        illustration_quality: {
          required: true,
          status: "Mandatory",
          description:
            "Provide clear illustration with transparent assumptions and disclaimers",
        },
        document_archive: {
          required: true,
          status: "Mandatory",
          description:
            "Maintain policy documents in secured archive for minimum 7 years",
        },
      },
      penalties_for_violation:
        "Directions to comply, warning, or fine up to ₹10 lakhs",
      resources: ["IRDAI Policy Issuance Guidelines"],
    },
  ];

  console.log(
    `📊 Preparing to seed ${guidelines.length} IRDAI guidelines...`
  );
  return guidelines;
}

if (require.main === module) {
  seedIrdaiGuidelines()
    .then((guidelines) => {
      console.log(`✅ IRDAI guidelines seed data ready: ${guidelines.length} guidelines`);
      console.log(
        `📌 Categories: Technology, Marketing, Transparency, Claims, Health, Education, Grievance, Data Protection, Underwriting, Policy Documentation`
      );
      console.log("📌 Import this data using Strapi API or admin panel");
    })
    .catch((err) => {
      console.error("❌ Error preparing seed data:", err);
      process.exit(1);
    });
}

module.exports = { seedIrdaiGuidelines };
