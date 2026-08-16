import { marked } from 'marked';

marked.setOptions({ breaks: true, gfm: true });

/**
 * Renders assistant text as HTML. Angular's [innerHTML] binding
 * sanitizes the result by default, so this never needs to bypass
 * security — it just gives markdown (bold, lists, links, code) a
 * readable structure instead of a raw text/JSON blob.
 */
export function renderMarkdown(text: string): string {
  const result = marked.parse(text, { async: false });
  return typeof result === 'string' ? result : text;
}
