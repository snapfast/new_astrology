'use client';

import Link from 'next/link';
import Logo from './Logo';
import { sendGAEvent } from '@next/third-parties/google';

const TRANSLATIONS = {
  desc: 'Guided by the stars, grounded in ancient wisdom. Professional Vedic astrology services for spiritual clarity and alignment.',
  services: 'Services & Tools',
  dailyPanchang: 'Daily Panchang',
  hora: 'Planetary Hours (Hora)',
  transits: 'Planetary Transits',
  panchPakshi: 'Panch Pakshi',
  freeKundli: 'Free Kundli',
  kpPrashna: 'KP Prashna (1–249)',
  numerology: 'Numerology',
  consultation: 'Book Consultation',
  reviews: 'Client Reviews',
  donate: 'Support & Donate',
  followUs: 'Follow Us',
  company: 'Company',
  aboutUs: 'About Us',
  rights: 'Bali Astrology Services © 2026. All rights reserved.',
  privacy: 'Privacy',
  terms: 'Terms',
  faq: 'FAQ',
  feedback: 'Feedback'
};

const Footer = () => {
  const t = TRANSLATIONS;

  return (
    <footer className="w-full pt-16 pb-12 bg-background border-t border-outline/20 font-body print:hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 px-8">
        <div className="col-span-1 lg:col-span-1">
          <Link prefetch={true} href="/" className="mb-8 block">
            <Logo />
          </Link>
          <p className="text-on-surface text-sm leading-relaxed mb-10 max-w-xs font-normal">
            {t.desc}
          </p>
        </div>
        <div>
          <h6 className="text-on-surface mb-8 font-semibold uppercase font-label text-[10px] tracking-widest">{t.services}</h6>
          <ul className="space-y-3.5 text-sm">
            <li><Link prefetch={true} href="/panchang" className="text-accent font-medium text-left">{t.dailyPanchang}</Link></li>
            <li><Link prefetch={true} href="/hora" className="text-on-surface font-normal text-left">{t.hora}</Link></li>
            <li><Link prefetch={true} href="/transits" className="text-on-surface font-normal text-left">{t.transits}</Link></li>
            <li><Link prefetch={true} href="/panch-pakshi" className="text-on-surface font-normal text-left">{t.panchPakshi}</Link></li>
            <li><Link prefetch={true} href="/free-horoscope" className="text-on-surface font-normal text-left">{t.freeKundli}</Link></li>
            <li><Link prefetch={true} href="/kp-horary" className="text-on-surface font-normal text-left">{t.kpPrashna}</Link></li>
            <li><Link prefetch={true} href="/numerology" className="text-on-surface font-normal text-left">{t.numerology}</Link></li>
            <li><Link prefetch={true} href="/stotras" className="text-on-surface font-normal text-left">Stotras &amp; Stutis</Link></li>
            <li><Link prefetch={true} href="/navagraha-stotram" className="text-on-surface font-normal text-left">Navagraha Stotram</Link></li>
          </ul>
        </div>
        <div>
          <h6 className="text-on-surface mb-8 font-semibold uppercase font-label text-[10px] tracking-widest">{t.followUs}</h6>
          <ul className="space-y-5 text-sm">
            <li><a onClick={() => sendGAEvent({ event: 'action_click', action_name: 'footer_social_instagram' })} className="text-on-surface font-normal" href="https://www.instagram.com/baliastrology" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a onClick={() => sendGAEvent({ event: 'action_click', action_name: 'footer_social_youtube' })} className="text-on-surface font-normal" href="https://www.youtube.com/@RahulBaliAstrology" target="_blank" rel="noopener noreferrer">YouTube</a></li>
            <li><a onClick={() => sendGAEvent({ event: 'action_click', action_name: 'footer_social_tumblr' })} className="text-on-surface font-normal" href="https://baliastrology.tumblr.com/" target="_blank" rel="noopener noreferrer">Tumblr</a></li>
          </ul>
        </div>
        <div>
          <h6 className="text-on-surface mb-8 font-semibold uppercase font-label text-[10px] tracking-widest">{t.company}</h6>
          <ul className="space-y-3.5 text-sm">
            <li><Link prefetch={true} className="text-on-surface font-normal" href="/about">{t.aboutUs}</Link></li>
            <li>
              <Link
                prefetch={true}
                href="/book-astrology-reading-online"
                onClick={() => sendGAEvent({ event: 'action_click', action_name: 'footer_service_consultation' })}
                className="text-on-surface font-normal text-left"
              >
                {t.consultation}
              </Link>
            </li>
            <li><Link prefetch={true} className="text-on-surface font-normal" href="/reviews">{t.reviews}</Link></li>
            <li><Link prefetch={true} className="text-on-surface font-normal" href="/faq">{t.faq}</Link></li>
            <li><Link prefetch={true} className="text-on-surface font-normal" href="/donate">{t.donate}</Link></li>
            <li><a onClick={() => sendGAEvent({ event: 'action_click', action_name: 'footer_company_feedback' })} className="text-on-surface font-normal" href="https://forms.gle/i2qXvXi84FvpH26N6" target="_blank" rel="noopener noreferrer">{t.feedback}</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 mt-16 pt-10 border-t border-outline/20 flex flex-col md:flex-row justify-between items-center gap-6 uppercase font-medium text-on-surface font-label transition-all text-[10px] tracking-widest">
        <Link prefetch={true} href="/" className="text-center md:text-left">{t.rights}</Link>
        <div className="flex gap-10">
          <Link prefetch={true} href="/privacy">{t.privacy}</Link>
          <Link prefetch={true} href="/terms">{t.terms}</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
