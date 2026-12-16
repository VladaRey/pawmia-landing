// Main settings of the site. Fill in the TODO values before release.

/** Production domain, no trailing slash. Used for canonical URLs, hreflang, sitemap and OG. */
export const SITE_URL = 'https://pawmia.app'; // TODO: confirm the domain

/** App Store page of Pawmia, e.g. https://apps.apple.com/ua/app/pawmia/id1234567890 */
export const APP_STORE_URL = 'https://apps.apple.com/'; // TODO: real App Store link

/** Numeric App Store ID for the Safari Smart App Banner. Leave empty to hide the banner. */
export const APP_STORE_ID = ''; // TODO: e.g. '1234567890'

export const CONTACT_EMAIL = 'hello@pawmia.app'; // TODO: real support email
export const INSTAGRAM_URL = 'https://instagram.com/'; // TODO: Mia's Instagram

/**
 * Android waitlist goes straight into the Pawmia Supabase project
 * (table `android_waitlist`, see supabase/android_waitlist.sql).
 * Set these in .env / hosting env vars: PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY.
 */
export const SUPABASE_URL: string = import.meta.env?.PUBLIC_SUPABASE_URL ?? '';
export const SUPABASE_ANON_KEY: string = import.meta.env?.PUBLIC_SUPABASE_ANON_KEY ?? '';

/**
 * PostHog (EU Cloud), the same project as the app. The project token is public by design.
 * Events from the site carry `app: 'landing'`, so they are easy to tell apart from the app's.
 */
export const POSTHOG_TOKEN = 'phc_AGLrAgFbrLT8yXwhHZqSJ6Wvxx5AT6FTStVWGzN3jngb';
export const POSTHOG_HOST = 'https://eu.i.posthog.com';
