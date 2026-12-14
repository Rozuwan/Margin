const Card = ({ className = "", ...props }) => (
  <div
    className={`rounded-md border-2 border-border bg-surface ${className}`}
    {...props}
  />
);

export default Card;
