import { useState } from 'react';
import { sendForm } from '../lib/sendForm';

/** Sends a website form and tracks its progress. `trap` is the hidden field that catches bots. */
export function useFormSubmission(form: 'inquiry' | 'careers') {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [trap, setTrap] = useState('');

  const submit = async (fields: Record<string, string | File | null>) => {
    setStatus('sending');
    setError(null);
    try {
      await sendForm({ form, ...fields, website: trap });
      setStatus('sent');
    } catch (reason) {
      setError((reason as Error).message);
      setStatus('idle');
    }
  };

  return {
    sending: status === 'sending',
    sent: status === 'sent',
    error,
    trap,
    setTrap,
    submit,
    reset: () => setStatus('idle'),
  };
}
