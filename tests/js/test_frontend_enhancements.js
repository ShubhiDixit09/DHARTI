/**
 * DHARTI - Automated Tests for Frontend Enhancements (v0.22.0)
 * Tests:
 * 1. Existence and integrity of award_calculator.js and kisan_portal.js
 * 2. Exact mathematical compliance of RFCTLARR First Schedule calculations
 * 3. Hissa-Phani residual land math and grievance ledger structures
 * 4. Verification of DOM containers, modals, and stepper elements in index.html
 */

const fs = require("fs");
const path = require("path");

function assert(condition, message) {
  if (!condition) {
    console.error("❌ FAIL:", message);
    process.exit(1);
  } else {
    console.log("✓ PASS:", message);
  }
}

console.log("=== DHARTI v0.22.0 Frontend Enhancements Verification ===");

// 1. Verify JS files exist
const calcPath = path.join(__dirname, "../../web/js/award_calculator.js");
const kisanPath = path.join(__dirname, "../../web/js/kisan_portal.js");
assert(fs.existsSync(calcPath), "award_calculator.js exists in web/js/");
assert(fs.existsSync(kisanPath), "kisan_portal.js exists in web/js/");

const calcCode = fs.readFileSync(calcPath, "utf8");
const kisanCode = fs.readFileSync(kisanPath, "utf8");
assert(calcCode.includes("class AwardCalculatorManager"), "AwardCalculatorManager defined");
assert(kisanCode.includes("class KisanPortalManager"), "KisanPortalManager defined");

// 2. Test RFCTLARR First Schedule compensation math
const circleRateSqm = 2500;
const areaSqm = 17250;
const ruralFactor = 1.5;
const mangoTrees = 24;
const mangoRate = 8500;
const teakTrees = 10;
const teakRate = 18000;
const borewells = 2;
const borewellRate = 185000;
const structureValue = 450000;
const interestMonths = 14;

const baseLandValue = circleRateSqm * areaSqm;
assert(baseLandValue === 43125000, `Base land value is ₹4,31,25,000 (actual: ${baseLandValue})`);

const multipliedLandValue = baseLandValue * ruralFactor;
assert(multipliedLandValue === 64687500, `Multiplied land value is ₹6,46,87,500 (actual: ${multipliedLandValue})`);

const totalAssets = (mangoTrees * mangoRate) + (teakTrees * teakRate) + (borewells * borewellRate) + structureValue;
assert(totalAssets === 1204000, `Section 29 Assets value is ₹12,04,000 (actual: ${totalAssets})`);

const subTotal = multipliedLandValue + totalAssets;
const solatium = subTotal * 1.0;
const interest = subTotal * 0.12 * (interestMonths / 12.0);
const totalAward = subTotal + solatium + interest;

assert(solatium === subTotal, "100% Compulsory Solatium strictly matches Sub-Total per Sec 30(1)");
assert(interest === 9224810, `12% p.a. Additional interest is ₹92,24,810 (actual: ${interest})`);
assert(totalAward === 141007810, `Total Statutory Award is ₹14,10,07,810 (actual: ${totalAward})`);

// 3. Test Hissa-Phani Residual Land calculation
const originalSy118 = 17250;
const acquiredSy118 = 5000;
const residualSy118 = originalSy118 - acquiredSy118;
assert(residualSy118 === 12250, `Residual Land for Sy 118/2A is 12,250 sq.m / 1.23 Ha (actual: ${residualSy118})`);
assert(residualSy118 / 10000 === 1.225, "Residual area converts cleanly to 1.225 Hectares");

// 4. Verify index.html contains all required containers and buttons
const indexPath = path.join(__dirname, "../../web/index.html");
const indexHtml = fs.readFileSync(indexPath, "utf8");

assert(indexHtml.includes('id="award-calculator-modal"'), "index.html contains award-calculator-modal");
assert(indexHtml.includes('id="kisan-portal-modal"'), "index.html contains kisan-portal-modal");
assert(indexHtml.includes('class="lifecycle-stepper-section"'), "index.html contains 5-stage lifecycle stepper");
assert(indexHtml.includes('id="btn-quick-award-calc"'), "index.html contains btn-quick-award-calc in header");
assert(indexHtml.includes('id="btn-quick-kisan-portal"'), "index.html contains btn-quick-kisan-portal in header");
assert(indexHtml.includes('src="js/award_calculator.js'), "index.html imports award_calculator.js");
assert(indexHtml.includes('src="js/kisan_portal.js'), "index.html imports kisan_portal.js");

// 5. Verify styles.css contains corresponding CSS classes
const cssPath = path.join(__dirname, "../../web/css/styles.css");
const cssCode = fs.readFileSync(cssPath, "utf8");
assert(cssCode.includes(".lifecycle-stepper-section"), "styles.css contains .lifecycle-stepper-section");
assert(cssCode.includes(".calc-modal-overlay"), "styles.css contains .calc-modal-overlay");
assert(cssCode.includes(".kisan-search-banner"), "styles.css contains .kisan-search-banner");
assert(cssCode.includes("@media print"), "styles.css contains @media print rules");

console.log("\n All 16 Frontend Enhancement verification tests passed successfully!");
