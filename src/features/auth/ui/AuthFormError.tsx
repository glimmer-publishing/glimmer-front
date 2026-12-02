type AuthFormErrorProps = {
  /* The message, or nothing to show none. */
  message?: string | null;
};

/**
 * A form-wide error above the submit button, announced to screen readers.
 */
export default function AuthFormError({ message }: AuthFormErrorProps) {
  if (!message) return null;

  return (
    <p
      role="alert"
      className="px-4 py-3 rounded-[12px] bg-accent/10 text-[12px] lg:text-[13px] leading-[140%] text-accent text-center"
    >
      {message}
    </p>
  );
}
