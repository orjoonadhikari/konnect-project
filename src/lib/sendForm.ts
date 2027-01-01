const SEND_FAILED = 'We could not send your message right now.';

/** Posts a form to /api/send. Throws an Error with a displayable message unless the email was sent. */
export async function sendForm(fields: Record<string, string | File | null>): Promise<void> {
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    if (value !== null) body.append(key, value);
  }

  let result: { ok?: boolean; error?: string } | null = null;
  try {
    const response = await fetch('/api/send', { method: 'POST', body });
    result = await response.json();
  } catch {
    // Offline, or the response was not JSON. Handled as a failure below.
  }
  if (!result?.ok) throw new Error(result?.error ?? SEND_FAILED);
}
