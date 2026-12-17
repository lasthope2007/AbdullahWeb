#!/usr/bin/env node
/**
 * Validates .pages.yml against the Pages CMS configuration schema
 * (https://pagescms.org/docs/). Structural checks only — the hosted CMS
 * applies its own validation when the repository is opened.
 */
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';

const FIELD_TYPES = new Set([
  'string',
  'text',
  'rich-text',
  'code',
  'number',
  'boolean',
  'date',
  'select',
  'reference',
  'image',
  'file',
  'object',
  'block',
  'uuid',
]);

const errors = [];
const warnings = [];
let fieldCount = 0;
let collectionCount = 0;
let fileCount = 0;
const collectionNames = [];

function checkField(field, ctx) {
  if (!field || typeof field !== 'object') {
    errors.push(`${ctx}: field is not an object`);
    return;
  }
  if (!field.name || typeof field.name !== 'string') {
    errors.push(`${ctx}: field is missing "name"`);
  } else if (!/^[a-zA-Z0-9_-]+$/.test(field.name)) {
    errors.push(`${ctx}: invalid field name "${field.name}"`);
  }
  if (field.component) {
    fieldCount += 1;
    return;
  }
  if (!field.type) {
    errors.push(`${ctx}:${field.name}: missing "type" (or "component")`);
    return;
  }
  if (!FIELD_TYPES.has(field.type)) {
    errors.push(`${ctx}:${field.name}: unknown field type "${field.type}"`);
  }
  if (field.type === 'select') {
    const rawOptions = field.options;
    const opts = Array.isArray(rawOptions)
      ? rawOptions
      : Array.isArray(rawOptions?.values)
        ? rawOptions.values
        : null;
    if (!opts || opts.length === 0) {
      errors.push(`${ctx}:${field.name}: select options.values must be a non-empty list`);
    } else {
      for (const option of opts) {
        const valid = typeof option === 'string' || (
          option &&
          typeof option === 'object' &&
          (typeof option.value === 'string' || typeof option.name === 'string')
        );
        if (!valid) {
          errors.push(`${ctx}:${field.name}: each select option must be a string or an object with value/name`);
          break;
        }
      }
    }
  }
  if (field.pattern && typeof field.pattern === 'object' && !field.pattern.regex) {
    errors.push(`${ctx}:${field.name}: pattern object requires "regex"`);
  }
  if (field.fields && field.type !== 'object') {
    warnings.push(`${ctx}:${field.name}: has "fields" but type is "${field.type}" (Pages CMS defaults nested lists of fields to object)`);
  }
  fieldCount += 1;
  if (Array.isArray(field.fields)) {
    field.fields.forEach((f) => checkField(f, `${ctx}:${field.name}`));
  }
}

const raw = readFileSync(new URL('../.pages.yml', import.meta.url), 'utf8');
let cfg;
try {
  cfg = parse(raw);
} catch (e) {
  console.error('FAIL: .pages.yml is not valid YAML:', e.message);
  process.exit(1);
}

if (!cfg.content || !Array.isArray(cfg.content)) {
  console.error('FAIL: "content" key missing or not a list');
  process.exit(1);
}

if (!cfg.media || !cfg.media.input || !cfg.media.output) {
  errors.push('media.input and media.output are required');
}

for (const col of cfg.content) {
  if (!col.name || !col.label) {
    errors.push(`collection missing "name"/"label": ${JSON.stringify(col.name ?? col)}`);
    continue;
  }
  if (col.type !== 'collection' && col.type !== 'file') {
    errors.push(`${col.name}: type must be "collection" or "file", got "${col.type}"`);
  }
  if (!col.path) {
    errors.push(`${col.name}: missing "path"`);
  }
  if (col.type === 'collection' && !Array.isArray(col.fields)) {
    errors.push(`${col.name}: collection needs a "fields" list`);
  }
  if (col.type === 'file' && !Array.isArray(col.fields)) {
    errors.push(`${col.name}: file collection needs a "fields" list`);
  }
  if (col.view && !Array.isArray(col.view.fields)) {
    errors.push(`${col.name}: view.fields must be a list`);
  }
  (col.fields ?? []).forEach((f) => checkField(f, col.name));
  if (col.type === 'collection') collectionCount += 1;
  else fileCount += 1;
  collectionNames.push(col.name);
}

// Components referenced must be defined
const components = cfg.components ?? {};
for (const col of cfg.content) {
  (col.fields ?? []).forEach((f) => {
    if (f.component && !components[f.component]) {
      errors.push(`${col.name}:${f.name}: references undefined component "${f.component}"`);
    }
  });
}

console.log('— Pages CMS configuration report —');
console.log(`collections: ${collectionCount}, single files: ${fileCount}, media input: ${cfg.media?.input}`);
console.log(`collection names: ${collectionNames.join(', ')}`);
console.log(`fields checked: ${fieldCount}`);
if (warnings.length) {
  console.log('\nwarnings:');
  warnings.forEach((w) => console.log(`  ! ${w}`));
}
if (errors.length) {
  console.log('\nerrors:');
  errors.forEach((e) => console.log(`  x ${e}`));
  process.exit(1);
}
console.log('\nPASS: .pages.yml matches the documented Pages CMS schema shape.');
