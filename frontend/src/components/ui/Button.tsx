import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & {
  variant?:
    | "success"
    | "primary"
    | "outline-primary"
    | "danger"
    | "outline-secondary";
  size?: "sm" | "lg";
};
export function Button({
  variant = "primary",
  className = "",
  children,
  size,
  type = "button",
  ...rest
}: ButtonProps) {
  const buttonClasses = [
    "btn",
    `btn-${variant}`,
    size ? `btn-${size}` : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <button className={buttonClasses} type={type} {...rest}>
      {children}
    </button>
  );
}
