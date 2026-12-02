type UserIconProps = {
  /* Extra classes for the root element. */
  className?: string;
};

/**
 * Outlined person icon, in the same line style as the cart: the account.
 */
export default function UserIcon({ className }: UserIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="22"
      viewBox="0 0 20 22"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="10"
        cy="6.2"
        r="4.8"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1 20.6C1 16.3 5 13.4 10 13.4C15 13.4 19 16.3 19 20.6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
