import { FAQInlineText } from '@/components/creation/FAQSection';

// Building blocks of the texts shown under the simulators (VAT and salary guides).
// They are rendered on the server, so the whole text is in the HTML that search engines read.
// Writing rules of the strings: [text](/page) is a link and **text** is bold (lib/faq-answer.ts).

// A non-breaking space keeps "100 000", "19,25 %" and "500 000 FCFA" on one line.
function keepNumbersTogether(text: string): string {
  return text.replace(/(\d) (?=\d)/g, '$1\u00a0').replace(/ (%|FCFA)/g, '\u00a0$1');
}

export function Rich({ text }: { text: string }) {
  return <FAQInlineText text={keepNumbersTogether(text)} />;
}

const h2ClassName = 'text-2xl font-bold text-gray-900 dark:text-white';
const h3ClassName = 'text-xl font-semibold text-gray-900 dark:text-white';
const pClassName = 'text-gray-600 dark:text-gray-400 leading-relaxed';
export const thClassName = 'px-4 py-3 font-semibold text-gray-900 dark:text-white align-top';
export const tdClassName = 'px-4 py-3 text-gray-600 dark:text-gray-400 align-top';

export function H2({ children }: { children: string }) {
  return (
    <h2 className={h2ClassName}>
      <Rich text={children} />
    </h2>
  );
}

export function H3({ children }: { children: string }) {
  return (
    <h3 className={h3ClassName}>
      <Rich text={children} />
    </h3>
  );
}

export function P({ children }: { children: string }) {
  return (
    <p className={pClassName}>
      <Rich text={children} />
    </p>
  );
}

const listClassName = 'pl-6 space-y-2 text-gray-700 dark:text-gray-300 marker:text-primary-600';

/** `ordered` numbers the items: use it for steps that follow each other. */
export function List({ items, ordered = false }: { items: string[]; ordered?: boolean }) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag className={`${ordered ? 'list-decimal' : 'list-disc'} ${listClassName}`}>
      {items.map((item) => (
        <li key={item} className="leading-relaxed">
          <Rich text={item} />
        </li>
      ))}
    </Tag>
  );
}

// A wide table scrolls sideways inside its frame on a phone; the page itself does not.
export function TableWrapper({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div
      className="table-wrapper overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700"
      tabIndex={0}
      role="region"
      aria-label={label}
    >
      {children}
    </div>
  );
}
