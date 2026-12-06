// Vercel serverless function. Secrets stay server-side (RESEND_API_KEY, CONTACT_EMAIL).
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const send = (key, body) => fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' })
  const { RESEND_API_KEY, CONTACT_EMAIL, CONTACT_FROM = 'Manasvi Portfolio <onboarding@resend.dev>', PUBLIC_SITE_URL = '' } = process.env
  if (!RESEND_API_KEY || !CONTACT_EMAIL) return res.status(500).json({ ok: false, error: 'Contact form is not configured' })
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}
  if (b.website) return res.status(200).json({ ok: true, confirmation: false }) // honeypot: pretend OK to bots, send nothing
  const name = String(b.name || '').trim(), email = String(b.email || '').trim(), subject = String(b.subject || '').trim(), message = String(b.message || '').trim()
  if (name.length < 2 || name.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200 || /[\r\n]/.test(email + subject + name) || subject.length < 3 || subject.length > 200 || message.length < 10 || message.length > 4000)
    return res.status(400).json({ ok: false, error: 'Invalid input' })
  try {
    const main = await send(RESEND_API_KEY, { from: CONTACT_FROM, to: [CONTACT_EMAIL], reply_to: email, subject: `[Portfolio] ${subject}`,
      html: `<p><b>From:</b> ${esc(name)} &lt;${esc(email)}&gt;</p><p><b>Subject:</b> ${esc(subject)}</p><p style="white-space:pre-wrap">${esc(message)}</p>` })
    if (!main.ok) return res.status(502).json({ ok: false, error: 'Delivery failed' })
    let confirmation = false
    try {
      const c = await send(RESEND_API_KEY, { from: CONTACT_FROM, to: [email], reply_to: CONTACT_EMAIL, subject: 'Thanks for getting in touch with Manasvi',
        html: `<p>Hi ${esc(name)},</p><p>Thank you for your message. I have received it and will reply soon.</p><p>Your message:</p><blockquote style="white-space:pre-wrap">${esc(message)}</blockquote><p>Manasvi Mahesh Gome<br>${esc(PUBLIC_SITE_URL)}</p>` })
      confirmation = c.ok
    } catch { /* confirmation is best effort */ }
    return res.status(200).json({ ok: true, confirmation })
  } catch { return res.status(502).json({ ok: false, error: 'Delivery failed' }) }
}
