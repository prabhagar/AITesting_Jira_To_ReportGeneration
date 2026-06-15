const DEFAULT_API_VERSION = '3';

function normalizeBaseUrl(baseUrl) {
  return String(baseUrl || '').replace(/\/$/, '');
}

function buildAuthHeader(email, token) {
  const raw = `${email}:${token}`;
  return `Basic ${Buffer.from(raw).toString('base64')}`;
}

async function jiraRequest({ baseUrl, email, apiToken, method, path, body }) {
  const url = `${normalizeBaseUrl(baseUrl)}/rest/api/${DEFAULT_API_VERSION}${path}`;
  const response = await fetch(url, {
    method,
    headers: {
      Authorization: buildAuthHeader(email, apiToken),
      Accept: 'application/json',
      'Content-Type': 'application/json'
    },
    body: body ? JSON.stringify(body) : undefined
  });

  if (!response.ok) {
    const responseBody = await response.text();
    throw new Error(
      `Jira request failed (${response.status}) ${method} ${path}: ${responseBody}`
    );
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

async function getIssue({ baseUrl, email, apiToken, issueKey, acceptanceCriteriaFieldId }) {
  const fields = ['summary', 'description'];
  if (acceptanceCriteriaFieldId) {
    fields.push(acceptanceCriteriaFieldId);
  }

  const query = `?fields=${encodeURIComponent(fields.join(','))}`;
  return jiraRequest({
    baseUrl,
    email,
    apiToken,
    method: 'GET',
    path: `/issue/${encodeURIComponent(issueKey)}${query}`
  });
}

async function addIssueComment({ baseUrl, email, apiToken, issueKey, comment }) {
  return jiraRequest({
    baseUrl,
    email,
    apiToken,
    method: 'POST',
    path: `/issue/${encodeURIComponent(issueKey)}/comment`,
    body: {
      body: {
        type: 'doc',
        version: 1,
        content: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: comment
              }
            ]
          }
        ]
      }
    }
  });
}

module.exports = {
  getIssue,
  addIssueComment
};
