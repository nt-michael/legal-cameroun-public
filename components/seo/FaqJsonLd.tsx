import type { FAQItem } from '@/lib/creation-data';
import { faqAnswerToPlainText } from '@/lib/faq-answer';
import type { Language } from '@/lib/translations';

// Structured data (schema.org FAQPage): the page's questions and answers in a form that search
// engines and AI assistants read without guessing. It is built from the same list as the FAQ
// shown on the page, so the two always say the same thing.
export default function FaqJsonLd({ items, lang }: { items: FAQItem[]; lang: Language }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question[lang],
      acceptedAnswer: {
        '@type': 'Answer',
        text: faqAnswerToPlainText(item.answer[lang]),
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      // "<" is escaped so that no text can ever close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
