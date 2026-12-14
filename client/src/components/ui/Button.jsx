const variants = {
  primary: "bg-primary text-surface hover:bg-primary-hover",
  ghost: "bg-transparent text-text hover:bg-background",
  danger: "bg-danger text-surface hover:bg-danger-hover",
};

const Button = ({ variant = "primary", className = "", ...props }) => (
  <button
    className={`inline-flex h-10 items-center justify-center gap-2 rounded-md border-2 border-border px-4 text-sm font-bold transition duration-200 ease-in-out hover:scale-105 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`}
    {...props}
  />
);

export default Button;
