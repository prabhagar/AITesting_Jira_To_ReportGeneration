const fs = require('fs');
const path = require('path');

function adfToText(node) {
  if (!node) {
    return '';
  }

  if (Array.isArray(node)) {
    return node.map((child) => adfToText(child)).join('');
  }

  if (node.type === 'text') {
    return node.text || '';
  }

  if (!node.content || !Array.isArray(node.content)) {
    return '';
  }

  const blockWithNewline = new Set(['paragraph', 'heading', 'listItem']);
  const listTypes = new Set(['bulletList', 'orderedList']);

  if (listTypes.has(node.type)) {
    return `${node.content.map((child) => adfToText(child).trim()).filter(Boolean).map((line) => `- ${line}`).join('\n')}\n`;
  }

  const text = node.content.map((child) => adfToText(child)).join('');
  return blockWithNewline.has(node.type) ? `${text}\n` : text;
}

function extractAcceptanceCriteria({ descriptionText, fieldText }) {
  if (fieldText && fieldText.trim()) {
    return fieldText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
  }

  if (!descriptionText || !descriptionText.trim()) {
    return [];
  }

  const normalized = descriptionText
    .replace(/\r/g, '')
    .split('\n')
    .map((line) => line.trimRight());

  const startIdx = normalized.findIndex((line) =>
    /^acceptance\s*criteria\s*:?$/i.test(line.trim())
  );

  const section = startIdx >= 0 ? normalized.slice(startIdx + 1) : normalized;
  const collected = [];

  for (const line of section) {
    const trimmed = line.trim();
    if (!trimmed) {
      if (collected.length > 0) {
        break;
      }
      continue;
    }

    if (/^[A-Z][A-Za-z\s]+:$/.test(trimmed) && collected.length > 0) {
      break;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      collected.push(trimmed.replace(/^[-*]\s+/, '').trim());
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      collected.push(trimmed.replace(/^\d+\.\s+/, '').trim());
      continue;
    }

    if (startIdx >= 0) {
      collected.push(trimmed);
    }
  }

  if (collected.length > 0) {
    return collected;
  }

  return normalized.filter((line) => line.trim()).slice(0, 5).map((line) => line.trim());
}

function sanitizeIssueKey(issueKey) {
  return issueKey.replace(/[^A-Za-z0-9_-]/g, '_');
}

function writeFeatureFromIssue({ repoRoot, issueKey, summary, acceptanceCriteria }) {
  const outputDir = path.join(repoRoot, 'features', 'generated');
  fs.mkdirSync(outputDir, { recursive: true });

  const criteria = acceptanceCriteria.length > 0 ? acceptanceCriteria : ['Acceptance criteria not found in Jira card'];

  const docStringBody = criteria.map((criterion) => `      - ${criterion}`).join('\n');

  const featureText = `Feature: ${issueKey} ${summary}\n  Scenario: Validate sample smoke flow for ${issueKey}\n    Given I open the sample page\n    Then I should see the page heading\n    And Jira acceptance criteria should be documented\n      """\n${docStringBody}\n      """\n`;

  const outputFile = path.join(outputDir, `${sanitizeIssueKey(issueKey)}.feature`);
  fs.writeFileSync(outputFile, featureText, 'utf8');
  return outputFile;
}

function adfFieldToText(fieldValue) {
  if (!fieldValue) {
    return '';
  }

  if (typeof fieldValue === 'string') {
    return fieldValue;
  }

  if (fieldValue.type === 'doc') {
    return adfToText(fieldValue).trim();
  }

  return String(fieldValue);
}

module.exports = {
  adfToText,
  adfFieldToText,
  extractAcceptanceCriteria,
  writeFeatureFromIssue
};
