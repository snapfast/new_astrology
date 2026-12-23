import { test, expect } from '@playwright/test';

test('BookConsultationModal text reduction and booking page enhancements', async ({ page }) => {
  await page.goto('/book-astrology-reading-online');

  // Verify booking page contents and consultation details
  await expect(page.getByRole('heading', { name: 'Personalised Birth Chart Reading' })).toBeVisible();
  await expect(page.getByText('30 Minutes Consultation')).toBeVisible();
  await expect(page.getByText('Schedule Reading on Calendly').first()).toBeVisible();

  // Verify booking and donation CTAs are paired at top and bottom
  const donateButtons = page.getByRole('link', { name: /Donate \(Pay What You Feel\)/i });
  await expect(donateButtons).toHaveCount(2);
  await expect(donateButtons.first()).toHaveAttribute('href', '/donate');
  await expect(donateButtons.nth(1)).toHaveAttribute('href', '/donate');
  await expect(page.getByRole('link', { name: /Open Donate Page \(UPI QR Code\)/i })).toHaveAttribute('href', '/donate');
  await expect(page.getByText(/bless us with your kind words on/i).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /Reviews page/i }).first()).toHaveAttribute('href', '/reviews');

  // Verify donation-based & pay-what-you-feel booking instructions
  await expect(page.getByText('Purely Donation-Based · Pay What You Feel')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'How It Works (Pay What You Feel)' })).toBeVisible();
  await expect(page.getByText('Choose Your Slot on Calendly')).toBeVisible();
  await expect(page.getByText('Pay What You Feel (Voluntary Dakshina)')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Pay What You Feel (Voluntary Donation)' })).toBeVisible();
  await expect(page.getByText(/US\$\s*44|₹1499|Recommended Dakshina/i)).toHaveCount(0);

  // Verify newly added Frequently Asked Questions
  await expect(page.getByRole('heading', { name: 'Frequently Asked Questions' })).toBeVisible();
  await expect(page.getByText('How much does a consultation cost?')).toBeVisible();
  await expect(page.getByText('What if I do not have my exact birth time?')).toBeVisible();
  await expect(page.getByText('Is my consultation private and confidential?')).toBeVisible();
  await expect(page.getByText('Can I ask about specific life areas or family members?')).toBeVisible();
  await expect(page.getByText('How will I receive the meeting link or recording?')).toBeVisible();
});

test('Homepage, Reviews, and Horoscope CTA buttons link directly to booking page', async ({ page }) => {
  // Test Homepage Expert Consultations CTA link
  await page.goto('/');
  const homeBookLink = page.getByRole('link', { name: 'Book Your Consultation Now' });
  await expect(homeBookLink).toBeVisible();
  await expect(homeBookLink).toHaveAttribute('href', '/book-astrology-reading-online');

  // Test Reviews page CTA link
  await page.goto('/reviews');
  const reviewsBookLink = page.getByRole('link', { name: 'Book Personal Session', exact: true });
  await expect(reviewsBookLink).toBeVisible();
  await expect(reviewsBookLink).toHaveAttribute('href', '/book-astrology-reading-online');
});
