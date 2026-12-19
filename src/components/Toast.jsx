import { CheckIcon } from "./Icons";

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="toast__icon">
        <CheckIcon size={14} />
      </span>
      {message}
    </div>
  );
}
