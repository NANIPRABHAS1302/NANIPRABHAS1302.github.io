#!/usr/bin/env node
/**
 * Claims Evidence Gate:
 * Fails CI if any quantitative claim in data/projects/*.json or publication in data/profile.json
 * has status !== "todo" without a valid existing data/evidence/*.json pointer.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const errors = [];
let verifiedCount = 0;
let todoCount = 0;

function checkEvidenceFile(refPath, context) {
  if (!refPath || !refPath.startsWith("data/evidence/")) {
    errors.push(`${context}: evidence path must live under data/evidence/ (got "${refPath || ""}")`);
    return;
  }
  const full = path.join(ROOT, refPath);
  if (!fs.existsSync(full)) {
    errors.push(`${context}: missing evidence artifact "${refPath}"`);
    return;
  }
  try {
    JSON.parse(fs.readFileSync(full, "utf8"));
  } catch (err) {
    errors.push(`${context}: invalid JSON in "${refPath}": ${err.message}`);
  }
}

const profile = JSON.parse(fs.readFileSync(path.join(ROOT, "data/profile.json"), "utf8"));
for (const pub of profile.publications || []) {
  if (pub.evidenceRef) {
    checkEvidenceFile(pub.evidenceRef, `publication:${pub.slug}`);
    verifiedCount++;
  } else {
    errors.push(`publication:${pub.slug}: missing evidenceRef`);
  }
}

const projectDir = path.join(ROOT, "data/projects");
for (const file of fs.readdirSync(projectDir).filter((f) => f.endsWith(".json")).sort()) {
  const proj = JSON.parse(fs.readFileSync(path.join(projectDir, file), "utf8"));
  for (const claim of proj.claims || []) {
    const ctx = `${proj.slug}#${claim.id}`;
    if (claim.status === "todo") {
      todoCount++;
      continue;
    }
    if (claim.status === "verified") {
      checkEvidenceFile(claim.evidence, ctx);
      verifiedCount++;
    } else {
      errors.push(`${ctx}: invalid claim status "${claim.status}"`);
    }
  }
}

if (errors.length) {
  console.error("Claims evidence verification FAILED:");
  errors.forEach((e) => console.error("  -", e));
  process.exit(1);
}

console.log(JSON.stringify({ checkClaimsOk: true, verifiedClaims: verifiedCount, todoClaims: todoCount }));
