# Resend Forms Implementation Plan

**Goal:** both website forms deliver email through Resend.
**Architecture:** the forms POST `FormData` to one Vercel function, which validates it and calls Resend's REST API. Using `fetch` avoids a new dependency and a `bun.lock` change.
**Spec:** `docs/superpowers/specs/2027-01-01-resend-forms-design.md`

## Global Constraints
- Recipients and sender are constants on the server.
- CV: PDF, DOC or DOCX, at most 3 MB.
- Success is shown only after the server returns `{ ok: true }`.

## Review Focus
- Resend rejects or times out: return 502; the form keeps its input and offers the draft.
- Missing API key: return 500 without exposing details.
- Line breaks in a name: must not reach the subject.
- Several addresses in the email field: rejected.
- Oversized or wrong-type CV: clear 400 message.

## Task 1: `api/send.ts`
Produces `POST(request: Request): Promise<Response>`, returning `{ ok: true }` or `{ error: string }`.
Fields: `form` (`inquiry` | `careers`), `name`, `email`, `website` (trap); inquiry adds `organization`, `phone`, `service`, `message`; careers adds `interest`, `cv`.
- [ ] Write `tests/send.test.ts`; run `npm test`; see it fail
- [ ] Implement; see it pass

## Task 2: the forms
Consumes the Task 1 endpoint through `src/lib/sendForm.ts`: `sendForm(fields: Record<string, string | File | null>): Promise<void>`, which throws an `Error` with a displayable message.
- [ ] Update `ContactSection.tsx` and `CareersSection.tsx`: sending state, confirmation, failure fallback, trap field, CV input
- [ ] Type check, build, and try both forms in a browser against a stand-in for Resend

## Task 3: setup
- [ ] Document `RESEND_API_KEY` in `.env.example`
- [ ] Check that Vercel's builder accepts the function
