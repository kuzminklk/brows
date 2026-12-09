#!/usr/bin/env node
/**
 * Message-catalogue parity check.
 *
 * Russian (messages/ru.json) is the source catalogue. Every other locale must
 * mirror its key tree exactly (no missing, no extra leaves), keep the same array
 * lengths, and preserve the same ICU placeholders in every string. ICU plural
 * messages must also use every CLDR plural category the target locale requires.
 *
 * Exits with code 1 and prints a readable report when parity breaks.
 */
import {readFileSync, readdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const messagesDir = join(root, 'messages');
const sourceLocale = 'ru';

const files = readdirSync(messagesDir).filter((file) => file.endsWith('.json'));
const locales = files.map((file) => file.replace(/\.json$/, ''));

if (!locales.includes(sourceLocale)) {
	console.error(`check-i18n: source catalogue messages/${sourceLocale}.json missing`);
	process.exit(1);
}

function readLocale(locale) {
	try {
		return JSON.parse(readFileSync(join(messagesDir, `${locale}.json`), 'utf8'));
	} catch (error) {
		console.error(`check-i18n: cannot parse messages/${locale}.json — ${error.message}`);
		process.exit(1);
	}
}

function flatten(node, prefix = '', out = new Map()) {
	if (Array.isArray(node)) {
		out.set(prefix, `array(${node.length})`);
		node.forEach((item, index) => flatten(item, `${prefix}[${index}]`, out));
		return out;
	}
	if (node !== null && typeof node === 'object') {
		for (const [key, value] of Object.entries(node)) {
			flatten(value, prefix ? `${prefix}.${key}` : key, out);
		}
		return out;
	}
	out.set(prefix, node);
	return out;
}

function placeholders(value) {
	if (typeof value !== 'string') return [];
	return [...value.matchAll(/\{([a-zA-Z0-9_]+)/g)].map((match) => match[1]).sort();
}

function isPluralMessage(value) {
	return /\{\s*[a-zA-Z0-9_]+,\s*plural,/.test(value);
}

function pluralBranches(value) {
	return [...value.matchAll(/(?:^|[\s,{])(zero|one|two|few|many|other)\s*\{/g)].map(
		(match) => match[1],
	);
}

/** CLDR plural categories the locale's own ICU rules require. */
function requiredPluralCategories(locale) {
	try {
		return [...new Intl.PluralRules(locale).resolvedOptions().pluralCategories].sort();
	} catch {
		return [];
	}
}

const source = flatten(readLocale(sourceLocale));
const errors = [];
const warnings = [];

for (const locale of locales) {
	if (locale === sourceLocale) continue;
	const target = flatten(readLocale(locale));

	for (const key of source.keys()) {
		if (!target.has(key)) errors.push(`${locale}: missing key "${key}"`);
	}
	for (const key of target.keys()) {
		if (!source.has(key)) errors.push(`${locale}: extra key "${key}"`);
	}
	for (const key of source.keys()) {
		if (!target.has(key)) continue;
		const sourceValue = source.get(key);
		const targetValue = target.get(key);
		if (typeof sourceValue === 'string' && typeof targetValue === 'string') {
			const expected = placeholders(sourceValue).join(',');
			const actual = placeholders(targetValue).join(',');
			if (expected !== actual) {
				errors.push(
					`${locale}: "${key}" ICU placeholders differ (expected [${expected}], got [${actual}])`,
				);
			}
			if (targetValue.trim() === '' && sourceValue.trim() !== '') {
				errors.push(`${locale}: "${key}" is empty`);
			}
			const opens = (targetValue.match(/\{/g) ?? []).length;
			const closes = (targetValue.match(/\}/g) ?? []).length;
			if (opens !== closes) {
				errors.push(`${locale}: "${key}" has unbalanced ICU braces`);
			}
			const sourcePlural = isPluralMessage(sourceValue);
			const targetPlural = isPluralMessage(targetValue);
			if (sourcePlural !== targetPlural) {
				errors.push(`${locale}: "${key}" ICU plural shape differs from ${sourceLocale}`);
			} else if (targetPlural) {
				const branches = [...new Set(pluralBranches(targetValue))];
				const missing = requiredPluralCategories(locale).filter(
					(category) => !branches.includes(category),
				);
				if (missing.length) {
					errors.push(
						`${locale}: "${key}" is missing plural categories [${missing.join(', ')}] required by ${locale}`,
					);
				}
			}
			if (
				targetValue === sourceValue &&
				/[А-Яа-яЁё]/.test(sourceValue) &&
				key.startsWith('meta.')
			) {
				warnings.push(`${locale}: "${key}" looks untranslated`);
			}
		}
		if (typeof sourceValue === 'string' && sourceValue.startsWith('array(')) {
			if (sourceValue !== targetValue) {
				errors.push(
					`${locale}: "${key}" array length differs (${sourceValue} vs ${targetValue})`,
				);
			}
		}
	}
}

if (warnings.length) {
	console.warn(`check-i18n: ${warnings.length} warning(s)`);
	for (const warning of warnings) console.warn(`  ~ ${warning}`);
}

if (errors.length) {
	console.error(`check-i18n: ${errors.length} error(s) across ${locales.length} locales`);
	for (const error of errors) console.error(`  ✗ ${error}`);
	process.exit(1);
}

console.log(
	`check-i18n: OK — ${locales.length} locales, ${source.size} leaf keys in parity (source: ${sourceLocale})`,
);
