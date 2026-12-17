export default function AuthButton({
  children,
  loading,
  disabled,
  className = "",
  ...props
}) {
  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex h-12 w-full items-center justify-center gap-3 rounded-2xl bg-brand-solid px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-solid-hover disabled:cursor-not-allowed disabled:bg-border-strong disabled:text-text-disabled cursor-pointer
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <>
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          <span>{children}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
