#!/usr/bin/env node

/**
 * Master Database Seeding Script
 * Seeds all test data into Strapi CMS in correct dependency order
 * 
 * Usage:
 *   node scripts/seed-all.js                 # Seed all data
 *   node scripts/seed-all.js --dry-run       # Preview without seeding
 *   node scripts/seed-all.js --clear         # Clear all data first
 */

const fs = require("fs");
const path = require("path");

// Import seed data generators
const { seedForbiddenWords } = require("./seed-forbidden-words");
const { seedComplianceRules } = require("./seed-compliance-rules");
const { seedDisclaimerTemplates } = require("./seed-disclaimers");
const { seedIrdaiGuidelines } = require("./seed-irdai-guidelines");

// Configuration
const STRAPI_API_URL = process.env.STRAPI_API_URL || "http://localhost:1337";
const STRAPI_TOKEN = process.env.STRAPI_TOKEN || "your-api-token-here";
const DRY_RUN = process.argv.includes("--dry-run");
const CLEAR_DATA = process.argv.includes("--clear");

// Seed data structure
const SEED_MANIFEST = [
  {
    name: "Compliance Rules",
    contentType: "api::compliance-rule.compliance-rule",
    dataGenerator: seedComplianceRules,
    dependsOn: [],
    priority: 1,
  },
  {
    name: "Forbidden Words",
    contentType: "api::forbidden-word.forbidden-word",
    dataGenerator: seedForbiddenWords,
    dependsOn: [],
    priority: 2,
  },
  {
    name: "Disclaimer Templates",
    contentType: "api::disclaimer-template.disclaimer-template",
    dataGenerator: seedDisclaimerTemplates,
    dependsOn: [],
    priority: 3,
  },
  {
    name: "IRDAI Guidelines",
    contentType: "api::irdai-guideline.irdai-guideline",
    dataGenerator: seedIrdaiGuidelines,
    dependsOn: [],
    priority: 4,
  },
];

/**
 * Make API request to Strapi
 */
async function strapiRequest(method, endpoint, data = null) {
  const url = `${STRAPI_API_URL}${endpoint}`;
  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${STRAPI_TOKEN}`,
    },
  };

  if (data) {
    options.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`❌ Request failed for ${endpoint}:`, error.message);
    throw error;
  }
}

/**
 * Seed data into Strapi
 */
async function seedData(contentType, data) {
  if (DRY_RUN) {
    console.log(
      `   🔍 DRY RUN: Would seed ${data.length} records to ${contentType}`
    );
    return data.length;
  }

  let successCount = 0;
  for (const item of data) {
    try {
      // Format data for Strapi
      const payload = {
        data: item,
      };

      const result = await strapiRequest(
        "POST",
        `/api/${contentType.replace("api::", "").replace(".", "s")}`,
        payload
      );

      successCount++;
      console.log(
        `   ✅ Created: ${item.title || item.word || item.name || "Unknown"}`
      );
    } catch (error) {
      console.error(
        `   ⚠️  Failed: ${item.title || item.word || "Unknown"} - ${error.message}`
      );
    }
  }

  return successCount;
}

/**
 * Clear existing data (WARNING: Destructive!)
 */
async function clearData(contentType) {
  if (!CLEAR_DATA) return;

  if (DRY_RUN) {
    console.log(`   🔍 DRY RUN: Would clear ${contentType}`);
    return;
  }

  try {
    console.log(`   🗑️  Clearing existing data...`);
    const response = await strapiRequest("GET", `/api/${contentType}`);

    if (response.data && Array.isArray(response.data)) {
      for (const item of response.data) {
        await strapiRequest("DELETE", `/api/${contentType}/${item.id}`);
      }
      console.log(`   ✅ Cleared ${response.data.length} existing records`);
    }
  } catch (error) {
    console.error(`   ⚠️  Error clearing data:`, error.message);
  }
}

/**
 * Print seeding summary
 */
function printSummary(results) {
  console.log("\n" + "=".repeat(60));
  console.log("📊 SEEDING SUMMARY");
  console.log("=".repeat(60));

  let totalRecords = 0;
  let totalSuccess = 0;

  for (const result of results) {
    const percentage = result.total > 0 ? ((result.success / result.total) * 100).toFixed(1) : 0;
    console.log(
      `✅ ${result.name}: ${result.success}/${result.total} (${percentage}%)`
    );
    totalRecords += result.total;
    totalSuccess += result.success;
  }

  console.log("=".repeat(60));
  const totalPercentage = totalRecords > 0 ? ((totalSuccess / totalRecords) * 100).toFixed(1) : 0;
  console.log(
    `\n📈 Total: ${totalSuccess}/${totalRecords} records seeded (${totalPercentage}%)`
  );

  if (DRY_RUN) {
    console.log("\n🔍 DRY RUN MODE: No data was actually modified");
  }

  if (totalSuccess === totalRecords) {
    console.log("\n✨ All data seeded successfully!");
  } else {
    console.log(
      `\n⚠️  ${totalRecords - totalSuccess} records failed. Check logs above.`
    );
  }
}

/**
 * Main seeding function
 */
async function runSeeding() {
  console.log("\n" + "=".repeat(60));
  console.log("🚀 STRAPI CMS DATABASE SEEDING");
  console.log("=".repeat(60));

  if (DRY_RUN) {
    console.log("\n🔍 DRY RUN MODE - Preview only, no data will be modified");
  }

  if (CLEAR_DATA) {
    console.log("\n⚠️  CLEARING EXISTING DATA FIRST...\n");
  }

  console.log(`📍 Strapi URL: ${STRAPI_API_URL}`);
  console.log(`📍 Seed Manifest: ${SEED_MANIFEST.length} content types\n`);

  const results = [];

  // Sort by priority
  const sortedManifest = SEED_MANIFEST.sort(
    (a, b) => a.priority - b.priority
  );

  for (const seed of sortedManifest) {
    console.log(`\n📦 Seeding: ${seed.name}`);
    console.log("-".repeat(40));

    try {
      // Clear existing data if requested
      if (CLEAR_DATA) {
        await clearData(seed.contentType);
      }

      // Generate seed data
      const data = await seed.dataGenerator();
      console.log(`   Generated: ${data.length} records`);

      // Seed the data
      const successCount = await seedData(seed.contentType, data);

      results.push({
        name: seed.name,
        total: data.length,
        success: successCount,
      });
    } catch (error) {
      console.error(`   ❌ Error seeding ${seed.name}:`, error.message);
      results.push({
        name: seed.name,
        total: 0,
        success: 0,
      });
    }
  }

  // Print summary
  printSummary(results);

  // Print next steps
  console.log("\n" + "=".repeat(60));
  console.log("📋 NEXT STEPS:");
  console.log("=".repeat(60));
  console.log("1. Verify data in Strapi admin panel: /admin");
  console.log("2. Update content models if needed");
  console.log("3. Configure API permissions for data access");
  console.log("4. Test compliance engine with sample content");
  console.log("5. Deploy to staging environment\n");
}

// Execute seeding
if (require.main === module) {
  runSeeding().catch((error) => {
    console.error("\n❌ Fatal Error:", error);
    process.exit(1);
  });
}

module.exports = { runSeeding };
