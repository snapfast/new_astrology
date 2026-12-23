'use client';

import { FC, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import ScheduleButton from '@/components/ScheduleButton';
import { sendGAEvent } from '@next/third-parties/google';

const TRANSLATIONS = {
  en: {
    title: "Personalised Birth Chart Reading",
    subtitle: "Online Consultation",
    description: (
      <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm md:text-base font-body text-on-surface">
        <span className="whitespace-nowrap">In-depth birth chart analysis</span>
        <span className="hidden sm:inline text-on-surface/40">•</span>
        <span className="whitespace-nowrap">Easy online slot booking</span>
        <span className="hidden sm:inline text-on-surface/40">•</span>
        <span className="text-center">Practical remedies based on Vedic Shastra</span>
      </div>
    ),
    whatToExpect: {
      tag: "Session Overview",
      title: "About Your Future",
      intro: "Each 30-minute session is a direct live consultation strongly dedicated to studying your future while briefly touching upon your present and past to verify your birth chart details.",
      sessionTitle: "30 Minutes Consultation",
      sessionDesc: "Suitable for detailed birth chart analysis, pressing career or personal questions, horary analysis (Prashna), auspicious timing (Muhurta), or Kundli matching. Available consultation types when booking on Calendly: Google Meet, Phone Call, or Recorded Audio sent to your email address.",
      partsTitle: "Three Main Parts of the Session",
      partsDesc: "During our conversation, we cover three primary areas:",
      parts: [
        {
          num: "1",
          title: "Present & Past Verification",
          desc: "Touching upon your past and present life events to verify your birth details so all calculations are exact."
        },
        {
          num: "2",
          title: "In-Depth Study of Your Future",
          desc: "Strongly focused on studying your future—analyzing upcoming Vimshottari Dasha periods, planetary transits (Gochar), career, relationships, and major life timing."
        },
        {
          num: "3",
          title: "Planetary Analysis & Practical Remedies",
          desc: "Evaluating planetary influences and root causes, providing practical mantric or traditional Vedic remedies to guide your future path."
        }
      ],
      knowledgeNote: "No prior background in astrology is required. If you study astrology yourself, chart screen-sharing can also be arranged during our call upon request."
    },
    technicalMethod: {
      tag: "Methodology",
      title: "Calculations & Astrological Approach",
      pointsIntro: "Readings are prepared using classical Parashari principles calculated on standard astronomical software (Jagannath Hora):",
      points: [
        "Panchanga analysis (Rashi, Tithi, Nakshatra, and Nakshatra Lords)",
        "Functional Karakas, Upagrahas, and planetary aspects",
        "Rashi chart (D1), Navamsha (D9), and key divisional charts (Vargas)",
        "Planetary strength (Bala) and active Vimshottari Dasha periods",
        "Chitra Paksha (Lahiri) Ayanamsha for precise planetary positions"
      ],
      details: [
        "All calculations strictly follow classical Parashari Jyotish principles.",
        "Analysis excludes KP and Bhava Chalit methods to maintain focus on classical Vedic astrology.",
        "Technical chart details serve as our working foundation and are explained in plain, simple terms during the call."
      ]
    },
    howToBook: {
      title: "How It Works (Pay What You Feel)",
      subtitle: "All personal consultations are purely donation-based. There is no fixed fee and no upfront payment required to reserve your session—contribute whatever amount feels right from the heart.",
      steps: [
        {
          num: "1",
          title: "Choose Your Slot on Calendly",
          desc: "Select a convenient date, time slot, and consultation format (Google Meet, Phone Call, or Recorded Audio). No payment is needed to confirm your booking."
        },
        {
          num: "2",
          title: "Share Birth Details & Prepare",
          desc: "Enter your birth date, time, birthplace, and primary questions in the Calendly form. For live sessions, find a quiet space with a stable internet connection and keep a notebook ready."
        },
        {
          num: "3",
          title: "Pay What You Feel (Voluntary Dakshina)",
          desc: (
            <>
              Contribute any amount you feel genuinely comfortable sharing—before or after your reading—via UPI or PayPal (
              <a href="#payment-details" className="text-primary underline hover:opacity-80 transition-opacity font-medium">
                view details below
              </a>
              {' '}or visit our{' '}
              <Link href="/donate" className="text-primary underline hover:opacity-80 transition-opacity font-medium">
                Donate page
              </Link>
              ). There is no minimum or fixed fee, and sending a screenshot is optional.
            </>
          )
        }
      ]
    },
    donationBadge: "Purely Donation-Based · Pay What You Feel",
    paymentDetailsTitle: "Pay What You Feel (Voluntary Donation)",
    paymentDetailsDesc: (
      <>
        Consultations are offered purely on a voluntary donation (Dakshina) basis with no fixed cost. Give whatever amount feels right to you via UPI or PayPal, or scan the QR code on our{' '}
        <Link href="/donate" className="text-primary underline hover:opacity-80 transition-opacity font-medium">
          Donate page
        </Link>
        .
      </>
    ),
    upiLabel: "UPI (India):",
    upiId: "rahul.bali@ybl",
    paypalLabel: "PayPal (International):",
    paypalEmail: "rahulbaliastrology@gmail.com",
    donateCtaText: "Donate (Pay What You Feel)",
    donateQrBtnText: "Open Donate Page (UPI QR Code)",
    scheduleBtnText: "Schedule Reading on Calendly",
    copied: "Copied!",
    calendlyUrl: "https://calendly.com/rahulbaliastrology/kundli/",
    faq: {
      title: "Frequently Asked Questions",
      items: [
        {
          q: "How much does a consultation cost?",
          a: "Nothing fixed—consultations are purely donation-based (pay what you feel). No upfront payment or minimum contribution is required to schedule a session. You are welcome to offer any voluntary amount via UPI or PayPal before or after your reading—and if you don't have any donation, simply bless us with your kind words on our Reviews page."
        },
        {
          q: "What if I do not have my exact birth time?",
          a: "If your birth time is approximate, Pandit Rahul Bali Ji begins the call by verifying key past milestones to validate the chart. For specific or pressing questions, horary analysis (Prashna Jyotish) can also be cast during the session."
        },
        {
          q: "Is my consultation private and confidential?",
          a: "Yes, completely. Every consultation is conducted in strict privacy and sacred confidence. Your birth chart details and personal conversations are never disclosed or shared."
        },
        {
          q: "Can I ask about specific life areas or family members?",
          a: "Yes. The 30-minute session is tailored to your pressing questions—covering career, marriage, relationships, business, or spiritual direction—accompanied by practical remedies based on Vedic Shastra."
        },
        {
          q: "How will I receive the meeting link or recording?",
          a: "Upon scheduling on Calendly, you will receive an instant calendar invite with the Google Meet link (or phone details). If you select Recorded Audio, a comprehensive personal audio reading will be delivered directly to your email address."
        }
      ]
    }
  }
};

const CopyableField: FC<{ value: string; label: string; copiedLabel: string }> = ({ value, label, copiedLabel }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      sendGAEvent({ event: 'action_click', action_name: 'book_reading_field_copy', field: label });
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <span className="text-on-surface/70 font-label text-xs tracking-wider">
        {label}
      </span>
      <div className="relative group">
        <button
          onClick={handleCopy}
          className="w-full flex items-center justify-between px-4 py-3 bg-white border border-outline/20 rounded-xl hover:border-primary/30 transition-all text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 active:scale-[0.98]"
        >
          <span className="text-sm md:text-base font-body text-on-surface font-medium mr-2">
            {value}
          </span>
          <div className="flex items-center shrink-0">
             <span className="material-symbols-outlined text-on-surface/60 group-hover:text-primary transition-colors text-lg">
               {copied ? 'check' : 'content_copy'}
             </span>
          </div>
        </button>
        {copied && (
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-on-surface text-surface text-xs px-3 py-1.5 rounded-lg shadow-xl animate-in fade-in slide-in-from-bottom-2 duration-300 z-50 whitespace-nowrap font-medium font-label tracking-wider">
            {copiedLabel}
          </div>
        )}
      </div>
    </div>
  );
};

interface BookingActionButtonsProps {
  calendlyUrl: string;
  scheduleBtnText: string;
  donateCtaText: string;
  placement: 'top' | 'bottom';
}

const BookingActionButtons: FC<BookingActionButtonsProps> = ({
  calendlyUrl,
  scheduleBtnText,
  donateCtaText,
  placement,
}) => (
  <div className="flex flex-col items-center">
    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
      <ScheduleButton
        href={calendlyUrl}
        onClick={() => {
          sendGAEvent({ event: 'action_click', action_name: `calendly_reading_page_${placement}_click` });
        }}
        className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white rounded-full font-medium font-label transition-all active:scale-95 hover:bg-primary/90 shadow-lg shadow-primary/10 text-xs md:text-sm tracking-wider w-full sm:w-auto"
      >
        {scheduleBtnText}
      </ScheduleButton>
      <Link
        href="/donate"
        onClick={() => {
          sendGAEvent({ event: 'action_click', action_name: `book_reading_donate_${placement}_click` });
        }}
        className="btn-secondary inline-flex items-center justify-center gap-2 px-7 py-4 text-xs md:text-sm tracking-wider w-full sm:w-auto"
      >
        <span className="material-symbols-outlined text-base" aria-hidden="true">favorite</span>
        <span>{donateCtaText}</span>
      </Link>
    </div>
    <p className="text-xs font-body text-on-surface/70 mt-3">
      No fixed fee or upfront payment required • Instant calendar confirmation worldwide
    </p>
    <p className="text-xs md:text-sm font-body text-on-surface/80 mt-2 max-w-lg text-center leading-relaxed">
      If you don&apos;t have any donation, simply bless us with your kind words on our{' '}
      <Link
        href="/reviews"
        onClick={() => {
          sendGAEvent({ event: 'action_click', action_name: `book_reading_reviews_${placement}_click` });
        }}
        className="text-primary underline hover:opacity-80 transition-opacity font-medium"
      >
        Reviews page
      </Link>
      .
    </p>
  </div>
);

const BookReadingClientPage: FC = () => {
  const t = TRANSLATIONS.en;

  return (
    <main className="min-h-screen bg-surface">
      <Navbar />

      <PageHeader
        title={t.title}
        subtitle={t.subtitle}
        description={t.description}
      >
        <div className="flex flex-col items-center gap-4 mt-2">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-outline/20 shadow-sm">
            <span className="material-symbols-outlined text-accent text-base" aria-hidden="true">favorite</span>
            <span className="text-sm md:text-base font-semibold font-headline text-on-surface">
              {t.donationBadge}
            </span>
          </div>
          <BookingActionButtons
            calendlyUrl={t.calendlyUrl}
            scheduleBtnText={t.scheduleBtnText}
            donateCtaText={t.donateCtaText}
            placement="top"
          />
        </div>
      </PageHeader>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-8 md:space-y-10">

        {/* How It Works & Donation-Based Instructions */}
        <section id="how-to-book" className="bg-white border border-outline/20 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-normal font-headline text-on-surface">
              {t.howToBook.title}
            </h2>
            <p className="text-sm md:text-base font-body text-on-surface/80 leading-relaxed">
              {t.howToBook.subtitle}
            </p>
          </div>

          <ol className="space-y-3">
            {t.howToBook.steps.map((step) => (
              <li key={step.num} className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-outline/20">
                <span className="w-7 h-7 rounded-full bg-white border border-outline/20 flex items-center justify-center font-headline text-xs text-secondary font-semibold shrink-0 mt-0.5">
                  {step.num}
                </span>
                <div className="space-y-0.5">
                  <span className="text-sm md:text-base font-medium font-headline text-on-surface block">
                    {step.title}
                  </span>
                  <p className="text-xs md:text-sm font-body text-on-surface/80 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* What to Expect Section */}
        <section className="bg-white border border-outline/20 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl md:text-3xl font-normal font-headline text-on-surface">
              {t.whatToExpect.title}
            </h2>
            <h3 className="text-lg md:text-xl font-medium font-headline text-secondary">
              {t.whatToExpect.sessionTitle}
            </h3>
          </div>

          <p className="text-sm md:text-base font-body text-on-surface/80 leading-relaxed">
            Each 30-minute session is a direct live consultation strongly dedicated to studying your future while briefly touching upon your present and past to verify your birth chart details (covering career, personal, horary/Prashna, Muhurta, or Kundli matching). Available consultation types when booking on Calendly: Google Meet, Phone Call, or Recorded Audio sent to your email address.
          </p>

          <div className="space-y-3 pt-2">
            <ol className="space-y-3">
              {t.whatToExpect.parts.map((part) => (
                <li key={part.num} className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-outline/20">
                  <span className="w-7 h-7 rounded-full bg-white border border-outline/20 flex items-center justify-center font-headline text-xs text-secondary font-semibold shrink-0 mt-0.5">
                    {part.num}
                  </span>
                  <div className="space-y-0.5">
                    <span className="text-sm md:text-base font-medium font-headline text-on-surface block">
                      {part.title}
                    </span>
                    <p className="text-xs md:text-sm font-body text-on-surface/80 leading-relaxed">
                      {part.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <p className="text-xs md:text-sm font-body text-on-surface/80 italic leading-relaxed bg-white p-4 rounded-2xl border border-outline/20">
            &ldquo;{t.whatToExpect.knowledgeNote}&rdquo;
          </p>
        </section>

        {/* Technical Calculations & Methodology */}
        <section className="bg-white border border-outline/20 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <h2 className="text-2xl md:text-3xl font-normal font-headline text-on-surface">
            {t.technicalMethod.title}
          </h2>

          <p className="text-sm md:text-base font-body text-on-surface/80 leading-relaxed">
            Readings follow classical Parashari Jyotish principles calculated using Chitra Paksha (Lahiri) Ayanamsha on standard astronomical software (Jagannath Hora):
          </p>

          <ul className="space-y-2">
            {t.technicalMethod.points.map((pt, idx) => (
              <li key={idx} className="flex items-center gap-3 text-sm md:text-base font-body text-on-surface/90">
                <span className="material-symbols-outlined text-accent text-base shrink-0">
                  check_circle
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Voluntary Donation Details Card */}
        <section id="payment-details" className="scroll-mt-24 bg-white border border-outline/20 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-normal font-headline text-on-surface">
              {t.paymentDetailsTitle}
            </h2>
            <p className="text-sm md:text-base font-body text-on-surface/80 leading-relaxed">
              {t.paymentDetailsDesc}
            </p>
          </div>

          <div className="space-y-4">
            <CopyableField
              value={t.upiId}
              label={t.upiLabel}
              copiedLabel={t.copied}
            />
            <CopyableField
              value={t.paypalEmail}
              label={t.paypalLabel}
              copiedLabel={t.copied}
            />
            <div className="pt-2">
              <Link
                href="/donate"
                onClick={() => {
                  sendGAEvent({ event: 'action_click', action_name: 'book_reading_payment_card_donate_click' });
                }}
                className="btn-secondary inline-flex items-center justify-center gap-2 px-6 py-3 text-xs md:text-sm tracking-wider"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">favorite</span>
                <span>{t.donateQrBtnText}</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
              </Link>
            </div>

            <div className="p-4 rounded-2xl bg-surface-container-lowest border border-outline/20 flex items-start gap-3">
              <span className="material-symbols-outlined text-accent text-lg shrink-0 mt-0.5 font-variation-fill" aria-hidden="true">star</span>
              <p className="text-xs md:text-sm font-body text-on-surface/85 leading-relaxed">
                <strong>No donation to offer right now?</strong> That is completely okay—if you don&apos;t have any donation, simply bless us with your kind words on the{' '}
                <Link href="/reviews" className="text-primary underline hover:opacity-80 transition-opacity font-medium">
                  Reviews page
                </Link>
                {' '}or{' '}
                <a
                  href="https://g.page/r/CXBUAJqKmqoBEB0/review"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline hover:opacity-80 transition-opacity font-medium"
                >
                  leave a Google review
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="bg-white border border-outline/20 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <h2 className="text-2xl md:text-3xl font-normal font-headline text-on-surface">
            {t.faq.title}
          </h2>

          <div className="space-y-4">
            {t.faq.items.map((item, idx) => (
              <div key={idx} className="p-4 md:p-5 rounded-2xl border border-outline/20 bg-surface-container-lowest space-y-1.5">
                <h3 className="text-sm md:text-base font-medium font-headline text-on-surface">
                  {item.q}
                </h3>
                <p className="text-xs md:text-sm font-body text-on-surface/80 leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Schedule Call-to-Action Card at end of page */}
        <section className="bg-white border border-outline/20 rounded-3xl p-6 md:p-8 shadow-sm space-y-4 text-center">
          <h2 className="text-2xl md:text-3xl font-normal font-headline text-on-surface">
            Schedule Your Reading
          </h2>
          <p className="text-sm font-body text-on-surface/80 max-w-xl mx-auto">
            Book your preferred time on Calendly first, then contribute whatever feels right via our voluntary donation options.
          </p>

          <div className="pt-2">
            <BookingActionButtons
              calendlyUrl={t.calendlyUrl}
              scheduleBtnText={t.scheduleBtnText}
              donateCtaText={t.donateCtaText}
              placement="bottom"
            />
          </div>
        </section>

      </div>

      <Footer />
    </main>
  );
};

export default BookReadingClientPage;
