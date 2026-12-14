const Input = ({ icon: Icon, className = "", ...props }) => {
  const input = (
    <input
      className={`w-full rounded-md border-2 border-border bg-surface px-3 py-2 text-sm text-text placeholder:text-muted ${Icon ? "pl-9" : ""} ${className}`}
      {...props}
    />
  );

  if (!Icon) return input;

  return (
    <div className="relative w-full">
      <Icon
        className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
      {input}
    </div>
  );
};

export default Input;
