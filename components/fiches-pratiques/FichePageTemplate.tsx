'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FAQSection, { FAQInlineText } from '@/components/creation/FAQSection';
import { FicheContent, FichePratique } from '@/lib/fiches-pratiques-data';
import { keepPunctuationWithWord } from '@/lib/faq-answer';
import { BilingualText, getText } from '@/lib/translations';
import { useLanguage } from '@/contexts/LanguageContext';

const templateText = {
  backToGuides: { fr: 'Retour aux Fiches Pratiques', en: 'Back to Practical Guides' },
  downloadableResources: { fr: 'Ressources Téléchargeables', en: 'Downloadable Resources' },
  updatedOn: { fr: 'Mis à jour le', en: 'Updated on' },
};

// "2026-12-18" becomes "18 décembre 2026" or "18 December 2026". Written by hand rather than
// with Intl, so that the server and the browser always print exactly the same words.
const monthNames = {
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};

function formatReviewDate(isoDate: string, language: 'fr' | 'en'): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  return `${day} ${monthNames[language][month - 1]} ${year}`;
}

gsap.registerPlugin(ScrollTrigger);

interface FichePageTemplateProps {
  fiche: FichePratique;
}

const icons = {
  scale: (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
    </svg>
  ),
  building: (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  laptop: (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  calendar: (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
};

export default function FichePageTemplate({ fiche }: FichePageTemplateProps) {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const resourcesRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLElement>(null);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const { language } = useLanguage();

  const text = (value?: BilingualText) => getText(value, language);
  const afterFaqBlocks = fiche.contentAfterFaq ?? [];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.querySelectorAll('.animate-in'),
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power2.out' }
        );
      }

      // Content animation
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.querySelectorAll('.content-block'),
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Resources animation
      if (resourcesRef.current) {
        gsap.fromTo(
          resourcesRef.current.querySelectorAll('.resource-btn'),
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(1.4)',
            scrollTrigger: {
              trigger: resourcesRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // CTA animation
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const handleResourceHover = (e: React.MouseEvent<HTMLAnchorElement>, isEntering: boolean) => {
    gsap.to(e.currentTarget, {
      scale: isEntering ? 1.02 : 1,
      boxShadow: isEntering
        ? '0 10px 30px rgba(13, 148, 136, 0.25)'
        : '0 4px 6px rgba(0, 0, 0, 0.1)',
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const toggleAccordion = (key: string) => {
    setOpenAccordion(openAccordion === key ? null : key);
  };

  const buttonBaseClassName =
    'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-colors';
  // A button that leads to WhatsApp takes WhatsApp's green and logo by itself, as in the
  // articles (app/globals.css, .wp-block-button__link[href*="wa.me/"]).
  const whatsAppClassName =
    'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-[#15803d] hover:bg-[#166534] hover:shadow-[0_6px_16px_rgb(0_0_0/0.18)] motion-safe:hover:scale-[1.03] transition-[background-color,box-shadow,transform] duration-200';
  const isWhatsApp = (href: string) => /wa\.me\/|whatsapp\.com\//.test(href);

  const renderBlock = (block: FicheContent, key: string) => (
    <div key={key} className="content-block">
      {block.type === 'heading' && block.title && (
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {keepPunctuationWithWord(text(block.title))}
        </h2>
      )}

      {block.type === 'paragraph' && block.text && (
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          <FAQInlineText text={text(block.text)} />
        </p>
      )}

      {block.type === 'list' && block.items && (
        <ul className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 space-y-3">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <svg className="w-5 h-5 text-teal-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-gray-700 dark:text-gray-300">
                <FAQInlineText text={text(item)} />
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* Numbered steps: the list itself carries the numbers for screen readers. */}
      {block.type === 'steps' && block.items && (
        <ol className="space-y-4">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="shrink-0 w-8 h-8 rounded-full bg-teal-600 text-white text-sm font-semibold flex items-center justify-center"
              >
                {i + 1}
              </span>
              <span className="pt-1 text-gray-700 dark:text-gray-300 leading-relaxed">
                <FAQInlineText text={text(item)} />
              </span>
            </li>
          ))}
        </ol>
      )}

      {/* A wide table scrolls sideways inside its frame on a phone; the page itself does not. */}
      {block.type === 'table' && block.rows && block.rows.length > 1 && (
        <div
          className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700"
          tabIndex={0}
          role="region"
          aria-label={block.title ? text(block.title) : undefined}
        >
          <table className={`w-full text-left text-sm ${block.rows[0].length > 2 ? 'min-w-[40rem]' : ''}`}>
            {block.title && <caption className="sr-only">{text(block.title)}</caption>}
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                {block.rows[0].map((cell, i) => (
                  <th key={i} scope="col" className="px-4 py-3 font-semibold text-gray-900 dark:text-white align-top">
                    {text(cell)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {block.rows.slice(1).map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row" className="px-4 py-3 font-medium text-gray-900 dark:text-white align-top">
                        <FAQInlineText text={text(cell)} />
                      </th>
                    ) : (
                      <td key={c} className="px-4 py-3 text-gray-600 dark:text-gray-400 align-top">
                        <FAQInlineText text={text(cell)} />
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {block.type === 'buttons' && block.buttons && (
        <div className="flex flex-col sm:flex-row gap-3">
          {block.buttons.map((button, i) => {
            // A page of the site opens in place; another site (WhatsApp) opens in a new tab.
            if (button.href.startsWith('/')) {
              return (
                <Link key={i} href={button.href} className={`${buttonBaseClassName} bg-teal-600 hover:bg-teal-700`}>
                  {text(button.text)}
                </Link>
              );
            }
            const whatsApp = isWhatsApp(button.href);
            return (
              <a
                key={i}
                href={button.href}
                target="_blank"
                rel="noopener noreferrer"
                className={whatsApp ? whatsAppClassName : `${buttonBaseClassName} bg-teal-600 hover:bg-teal-700`}
              >
                {whatsApp && (
                  <svg aria-hidden="true" className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                )}
                {text(button.text)}
              </a>
            );
          })}
        </div>
      )}

      {block.type === 'accordion' && block.title && (
        <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
          <button
            onClick={() => toggleAccordion(key)}
            className="w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-left"
          >
            <span className="font-semibold text-gray-900 dark:text-white">
              {keepPunctuationWithWord(text(block.title))}
            </span>
            <svg
              className={`w-5 h-5 text-gray-500 transition-transform ${openAccordion === key ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {openAccordion === key && block.text && (
            <div className="p-4 bg-white dark:bg-gray-900">
              <p className="text-gray-600 dark:text-gray-400">
                <FAQInlineText text={text(block.text)} />
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        );
      case 'ppt':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 13v-1m4 1v-3m4 3V8M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
          </svg>
        );
      case 'video':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      default:
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        );
    }
  };

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden"
        style={{
          background: 'linear-gradient(to bottom right, #041c28, #0a3d4f, #041c28)',
        }}
      >
        {/* Decorative elements */}
        <div className="absolute top-10 right-10 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-primary-400/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="animate-in mb-6">
            <Link
              href="/fiches-pratiques"
              className="inline-flex items-center gap-2 text-primary-300 hover:text-primary-200 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {templateText.backToGuides[language]}
            </Link>
          </nav>

          {/* Icon */}
          <div className="animate-in w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center text-primary-300 mb-6">
            {icons[fiche.icon]}
          </div>

          {/* Title */}
          <h1 className="animate-in text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {keepPunctuationWithWord(fiche.title[language])}
          </h1>

          {/* Date of the last review, when the fiche has one */}
          {fiche.updatedOn && (
            <p className="animate-in text-sm text-gray-300 mb-4">
              {templateText.updatedOn[language]}{' '}
              <time dateTime={fiche.updatedOn}>{formatReviewDate(fiche.updatedOn, language)}</time>
            </p>
          )}

          {/* Intro */}
          <p className="animate-in text-xl text-gray-300">
            {keepPunctuationWithWord(fiche.heroIntro[language])}
          </p>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-gray-900 to-transparent" />
      </section>

      {/* Main Content */}
      <section ref={contentRef} className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {fiche.content.map((block, index) => renderBlock(block, `content-${index}`))}
          </div>

          {/* Image if exists */}
          {fiche.image && (
            <div className="mt-12 content-block">
              <div className="relative rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={fiche.image}
                  alt={(fiche.imageAlt && fiche.imageAlt[language]) || fiche.title[language]}
                  width={800}
                  height={450}
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FAQ (its FAQPage markup is added by the fiche's page.tsx) */}
      {fiche.faq && (
        <FAQSection items={fiche.faq.items} title={text(fiche.faq.title)} />
      )}

      {/* Blocks after the FAQ, such as the sources */}
      {afterFaqBlocks.length > 0 && (
        <section className="py-12 lg:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              {afterFaqBlocks.map((block, index) => renderBlock(block, `after-faq-${index}`))}
            </div>
          </div>
        </section>
      )}

      {/* Resources Section */}
      <section className="py-12 lg:py-16 bg-secondary-50/50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            {templateText.downloadableResources[language]}
          </h2>

          <div
            ref={resourcesRef}
            className={`grid gap-4 ${fiche.resources.length > 1 ? 'md:grid-cols-2 lg:grid-cols-3' : 'max-w-md mx-auto'}`}
          >
            {fiche.resources.map((resource, index) => (
              <a
                key={index}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={(e) => handleResourceHover(e, true)}
                onMouseLeave={(e) => handleResourceHover(e, false)}
                className="resource-btn flex items-center gap-4 bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-200 dark:border-gray-700 shadow-sm hover:border-teal-300 dark:hover:border-teal-600 transition-colors"
              >
                <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/30 rounded-xl flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
                  {getResourceIcon(resource.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 dark:text-white text-sm">
                    {resource.title[language]}
                  </p>
                  {resource.language && (
                    <span className="inline-block mt-1 px-2 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-xs text-gray-500 dark:text-gray-400">
                      {resource.language}
                    </span>
                  )}
                </div>
                <svg className="w-5 h-5 text-teal-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        ref={ctaRef}
        className="py-16 lg:py-20"
        style={{
          background: 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)',
        }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            {fiche.ctaTitle[language]}
          </h2>
          <p className="text-teal-100 mb-8">
            {fiche.ctaDescription[language]}
          </p>
          <Link
            href={fiche.ctaButtonHref}
            className="inline-flex items-center gap-2 bg-white text-teal-700 px-8 py-4 rounded-xl font-semibold hover:bg-teal-50 transition-all duration-300 shadow-lg hover:scale-105"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {fiche.ctaButtonText[language]}
          </Link>
        </div>
      </section>
    </main>
  );
}
