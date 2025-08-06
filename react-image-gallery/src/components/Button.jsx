import clsx from "clsx";

function Button({ onClick, className, children, disabled }) {
  return (
    <button onClick={onClick} disabled={disabled} className={clsx(className)}>
      {children}
    </button>
  );
}

export default Button;
