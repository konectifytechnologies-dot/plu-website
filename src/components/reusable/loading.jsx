
import { LoaderCircle } from "lucide-react";

const Loader = ({
  message = "Loading...",
  size = "md",
  variant = "section",
  className = "",
  minHeight,
}) => {
  const sizes = {
    sm: "h-4 w-4",
    md: "h-7 w-7",
    lg: "h-10 w-10",
    xl: "h-12 w-12",
  };

  const iconSize = sizes[size] || sizes.md;

  if (variant === "spinner") {
    return (
      <span
        role="status"
        aria-label={message}
        className={`inline-flex items-center gap-2 text-sm text-slate-500 ${className}`}
      >
        <LoaderCircle
          className={`${iconSize} shrink-0 animate-spin text-[#168FC5]`}
        />
        {message && <span>{message}</span>}
      </span>
    );
  }

  if (variant === "fullscreen") {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`flex min-h-screen w-full flex-col items-center justify-center gap-4 bg-[#F3F7FA] px-4 ${className}`}
      >
        <LoaderCircle
          className={`${iconSize} animate-spin text-[#168FC5]`}
        />
        {message && (
          <p className="text-sm font-medium text-[#071D2B]">{message}</p>
        )}
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex w-full flex-col items-center justify-center gap-3 rounded-xl bg-white px-4 ${
        minHeight || "min-h-64"
      } ${className}`}
    >
      <LoaderCircle
        className={`${iconSize} animate-spin text-[#168FC5]`}
      />

      {message && (
        <p className="text-sm font-medium text-slate-500">{message}</p>
      )}
    </div>
  );
};

export default Loader;
