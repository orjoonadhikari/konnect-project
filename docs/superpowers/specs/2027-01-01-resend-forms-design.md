# Send website forms through Resend

**Why:** the inquiry and careers forms only open a draft in the visitor's email app, so nothing is actually sent from the page.

**Goal:** submitting either form delivers an email to the team, with reply-to set to the visitor.
**Non-goals:** auto-replies to visitors, storing submissions, an admin view.
**Anti-goals:** exposing the API key; letting visitors choose the recipient; claiming success when sending failed.

## Approaches
1. **Vercel function `/api/send` (chosen):** fits the existing Vercel hosting and keeps the key on the server.
2. Separate Express server: extra hosting to run.
3. Calling Resend from the browser: exposes the key.

## Design
- Inquiry goes to `santosh.mishra@konnectsolution.com.np`; careers goes to `info@konnectsolution.com.np`. Both fixed on the server.
- From `website@konnectsolution.com.np` (domain verified in Resend). Key in `RESEND_API_KEY`.
- Careers form gains an optional CV upload: PDF, DOC or DOCX, up to 3 MB (Vercel limits request bodies to 4.5 MB, and base64 adds a third).
- The form shows "Sending…", then a confirmation. On failure, input is kept and the existing email draft is offered as a fallback.
- Spam: server-side validation and a hidden trap field. A Vercel firewall rate limit on `/api/send` is set up separately in the Vercel project.
