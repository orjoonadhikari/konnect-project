interface SendErrorProps {
  message: string;
  /** Email draft with the visitor's details, offered as another way to send them. */
  mailtoHref: string;
  hint?: string;
}

export function SendError({ message, mailtoHref, hint = '' }: SendErrorProps) {
  return (
    <div
      role="alert"
      className="rounded-md border border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-700 dark:text-red-300"
    >
      {message} Your details are still here, so you can try again or{' '}
      <a href={mailtoHref} className="font-semibold underline">
        send them from your email app
      </a>
      {hint}.
    </div>
  );
}
