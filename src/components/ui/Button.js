import Link from "next/link";

/**
 * Reusable button / link styled with the original .btn classes.
 * variant: lime | outline | ghost | dark   size: sm   wide: full width
 * Pass href for a link (external opens in a new tab), otherwise renders <button>.
 */
export default function Button({
  variant = "lime",
  size,
  wide = false,
  href,
  external = false,
  className = "",
  type = "button",
  children,
  ...rest
}) {
  const cls = ["btn", `btn-${variant}`, size && `btn-${size}`, wide && "btn-wide", className]
    .filter(Boolean)
    .join(" ");

  if (href && external) {
    return (
      <a className={cls} href={href} target="_blank" rel="noopener" {...rest}>
        {children}
      </a>
    );
  }
  if (href) {
    return (
      <Link className={cls} href={href} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} type={type} {...rest}>
      {children}
    </button>
  );
}
