// FAQ answers are plain strings with four writing rules, so that anyone can edit them:
// one line = one paragraph, a line starting with "- " = one bullet, **text** = bold,
// [text](address) = a link. The address is a page of this site ("/devis") or a full https address.
// An answer written as a single plain sentence is one paragraph, as before.

export type FaqAnswerBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] };

export function parseFaqAnswer(answer: string): FaqAnswerBlock[] {
  const blocks: FaqAnswerBlock[] = [];
  for (const rawLine of answer.split('\n')) {
    const line = rawLine.trim();
    if (!line) continue;
    if (!line.startsWith('- ')) {
      blocks.push({ type: 'paragraph', text: line });
      continue;
    }
    const item = line.slice(2).trim();
    const last = blocks[blocks.length - 1];
    if (last?.type === 'list') last.items.push(item);
    else blocks.push({ type: 'list', items: [item] });
  }
  return blocks;
}

export type FaqInlinePart = { text: string; bold: boolean; href?: string };

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

// Any other kind of address (javascript:, http:, another protocol) stays plain text, never a link.
function isSafeHref(href: string): boolean {
  return (href.startsWith('/') && !href.startsWith('//')) || href.startsWith('https://');
}

// Cuts one line into pieces of plain text, bold text and links. Bold can start before a link and
// end after it; keep the ** marks outside the square brackets.
export function splitInline(text: string): FaqInlinePart[] {
  const parts: FaqInlinePart[] = [];
  let bold = false;
  const push = (chunk: string, href?: string) => {
    chunk.split('**').forEach((piece, index) => {
      if (index > 0) bold = !bold;
      if (piece) parts.push(href ? { text: piece, bold, href } : { text: piece, bold });
    });
  };

  let position = 0;
  for (const match of text.matchAll(LINK)) {
    push(text.slice(position, match.index));
    push(match[1], isSafeHref(match[2]) ? match[2] : undefined);
    position = match.index + match[0].length;
  }
  push(text.slice(position));
  return parts;
}

// French writes a space before ? ! : ; and », and after « — a non-breaking one stops the sign
// from dropping alone onto the next line on a narrow screen.
export function keepPunctuationWithWord(text: string): string {
  return text.replace(/ ([?!:;»])/g, ' $1').replace(/« /g, '« ');
}

// The same words as on screen, without the writing marks: what search engines are given.
export function faqAnswerToPlainText(answer: string): string {
  return parseFaqAnswer(answer)
    .flatMap((block) => (block.type === 'list' ? block.items : [block.text]))
    .map((line) => line.replace(LINK, '$1').replace(/\*\*/g, ''))
    .join(' ');
}
