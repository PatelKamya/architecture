import { business } from '../data/business';

export const NOT_CONFIGURED = 'NOT_CONFIGURED';

/**
 * Sends a project enquiry.
 *
 * 1. VITE_INQUIRY_ENDPOINT set (Formspree, Web3Forms, a serverless function, CRM webhook):
 *    POSTs JSON and resolves { via: 'api' } only when the endpoint answers 2xx.
 * 2. No endpoint but a studio email is configured: opens the visitor's email app with the
 *    enquiry pre-filled and resolves { via: 'email' } — the UI does NOT claim it was received.
 * 3. Neither configured: throws NOT_CONFIGURED so the UI can point people to direct contact.
 */
export async function submitInquiry(data) {
  const endpoint = import.meta.env.VITE_INQUIRY_ENDPOINT;

  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...data, _subject: `New project enquiry — ${data.projectType}` }),
    });
    if (!res.ok) throw new Error(`Request failed (${res.status})`);
    return { via: 'api' };
  }

  const { email } = business.contact;
  if (!email) throw new Error(NOT_CONFIGURED);

  const lines = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.phone ? `Phone: ${data.phone}` : null,
    `Project type: ${data.projectType}`,
    data.location ? `Location: ${data.location}` : null,
    data.budget ? `Budget: ${data.budget}` : null,
    data.timeline ? `Timeline: ${data.timeline}` : null,
    '',
    data.description,
  ].filter((l) => l !== null);
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Project enquiry — ${data.projectType}`)}&body=${encodeURIComponent(lines.join('\n'))}`;
  return { via: 'email' };
}
