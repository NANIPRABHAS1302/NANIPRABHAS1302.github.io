#!/usr/bin/env node
/**
 * Validates data/profile.json and all data/projects/*.json against schemas/
 * Zero external dependencies — enforces required fields, types, enums, and patterns.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function validateAgainstSchema(obj, schema, label, errors) {
  if (schema.type === "object") {
    if (typeof obj !== "object" || obj === null || Array.isArray(obj)) {
      errors.push(`${label}: expected object`);
      return;
    }
    for (const req of schema.required || []) {
      if (!(req in obj)) errors.push(`${label}: missing required property "${req}"`);
    }
    for (const [k, propSchema] of Object.entries(schema.properties || {})) {
      if (k in obj) validateAgainstSchema(obj[k], propSchema, `${label}.${k}`, errors);
    }
  } else if (schema.type === "array") {
    if (!Array.isArray(obj)) {
      errors.push(`${label}: expected array`);
      return;
    }
    if (typeof schema.minItems === "number" && obj.length < schema.minItems) {
      errors.push(`${label}: expected at least ${schema.minItems} items, got ${obj.length}`);
    }
    if (schema.items) {
      obj.forEach((item, i) => validateAgainstSchema(item, schema.items, `${label}[${i}]`, errors));
    }
  } else if (schema.type === "string") {
    if (typeof obj !== "string") {
      errors.push(`${label}: expected string`);
      return;
    }
    if (typeof schema.minLength === "number" && obj.length < schema.minLength) {
      errors.push(`${label}: string shorter than minLength ${schema.minLength}`);
    }
    if (schema.pattern && !new RegExp(schema.pattern).test(obj)) {
      errors.push(`${label}: "${obj}" does not match pattern ${schema.pattern}`);
    }
    if (schema.format === "uri" && !/^https?:\/\/.+/.test(obj)) {
      errors.push(`${label}: "${obj}" is not a valid http(s) URI`);
    }
    if (Array.isArray(schema.enum) && !schema.enum.includes(obj)) {
      errors.push(`${label}: "${obj}" not in enum [${schema.enum.join(", ")}]`);
    }
  } else if (schema.type === "boolean") {
    if (typeof obj !== "boolean") errors.push(`${label}: expected boolean`);
  }
}

const errors = [];

const profileSchema = JSON.parse(fs.readFileSync(path.join(ROOT, "schemas/profile.schema.json"), "utf8"));
const projectSchema = JSON.parse(fs.readFileSync(path.join(ROOT, "schemas/project.schema.json"), "utf8"));

const profile = JSON.parse(fs.readFileSync(path.join(ROOT, "data/profile.json"), "utf8"));
validateAgainstSchema(profile, profileSchema, "data/profile.json", errors);

const projectDir = path.join(ROOT, "data/projects");
const projectFiles = fs.readdirSync(projectDir).filter((f) => f.endsWith(".json")).sort();
if (projectFiles.length < 6) {
  errors.push(`Expected at least 6 project JSONs in data/projects/, found ${projectFiles.length}`);
}

for (const file of projectFiles) {
  const rel = `data/projects/${file}`;
  const data = JSON.parse(fs.readFileSync(path.join(projectDir, file), "utf8"));
  validateAgainstSchema(data, projectSchema, rel, errors);

  if (data.architecturePath && !fs.existsSync(path.join(ROOT, data.architecturePath))) {
    errors.push(`${rel}: missing architecturePath "${data.architecturePath}"`);
  }
  if ((data.slug === "glucotwin-ai" || data.slug === "medical-equipment-predictor") && !data.medicalDisclaimer) {
    errors.push(`${rel}: medicalDisclaimer MUST be true for medical prototype projects`);
  }
}

if (errors.length) {
  console.error("Portfolio schema validation FAILED:");
  errors.forEach((e) => console.error("  -", e));
  process.exit(1);
}

console.log(JSON.stringify({ validatePortfolioOk: true, projectsValidated: projectFiles.length }));
