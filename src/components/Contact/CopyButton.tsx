import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

interface CopyButtonProps {
  value: string;
}

const RESET_DELAY = 2000;

const CopyButton = ({ value }: CopyButtonProps) => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) {
      return;
    }

    const timeout = window.setTimeout(() => setIsCopied(false), RESET_DELAY);

    return () => window.clearTimeout(timeout);
  }, [isCopied]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);

    setIsCopied(true);
  };

  const Icon = isCopied ? Check : Copy;

  return (
    <button
      data-sound-hover
      type="button"
      onClick={handleCopy}
      className="flex cursor-pointer items-center gap-2 font-mono text-xs text-(--muted) transition-colors duration-200 hover:text-(--accent)"
    >
      <Icon size={14} strokeWidth={1.8} />
      <span aria-live="polite">{isCopied ? "copied" : "copy"}</span>
    </button>
  );
};

export default CopyButton;
