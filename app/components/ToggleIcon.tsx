/**
 * Plus when closed, minus when open: the vertical stroke folds away.
 *
 * Hidden at rest so a page full of headings stays quiet. It appears when its
 * heading (a parent with the `group` class) is hovered or keyboard-focused,
 * stays visible while its section is open, and is always shown on touch
 * screens, which have no hover.
 */
export default function ToggleIcon({ open, className = "" }: { open: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={`relative inline-block size-3.5 shrink-0 transition-opacity duration-300 ${
        open
          ? "opacity-100"
          : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
      } ${className}`}
    >
      <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-current" />
      <span
        className={`absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-current transition-transform duration-300 ${
          open ? "scale-y-0" : "scale-y-100"
        }`}
      />
    </span>
  );
}
