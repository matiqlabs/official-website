export const CONTACT_TOPICS = ['Product demo', 'Partnership', 'Careers', 'Press & media', 'Investors', 'Something else'] as const;

/** Online delivery is on when an email (Resend) or webhook destination is configured. */
export const contactFormEnabled = () => Boolean(process.env.RESEND_API_KEY || process.env.LEAD_WEBHOOK_URL);
