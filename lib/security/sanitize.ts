import DOMPurify from 'dompurify';

export const SAFE_TAGS = [
  'a',
  'b',
  'blockquote',
  'br',
  'code',
  'div',
  'em',
  'h1',
  'h2',
  'h3',
  'h4',
  'hr',
  'i',
  'li',
  'ol',
  'p',
  'pre',
  's',
  'strong',
  'table',
  'tbody',
  'td',
  'th',
  'thead',
  'tr',
  'u',
  'ul',
] as const;

export const SAFE_ATTR = ['href', 'rel', 'target', 'colspan', 'rowspan'] as const;
export const FORBID_SCRIPTS = ['script', 'style', 'iframe', 'object', 'embed', 'form'] as const;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeHtml(value: string): string {
  if (typeof window === 'undefined') return escapeHtml(value);

  return DOMPurify.sanitize(value, {
    ALLOWED_TAGS: [...SAFE_TAGS],
    ALLOWED_ATTR: [...SAFE_ATTR],
    FORBID_TAGS: [...FORBID_SCRIPTS],
    ALLOW_DATA_ATTR: false,
  });
}

export function sanitizePlainText(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
}
