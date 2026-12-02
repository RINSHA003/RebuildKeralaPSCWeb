import Link from "next/link";
export default function SmartLink({ href, children, ...rest }) {
  if (href.startsWith("/")) return <Link href={href} {...rest}>{children}</Link>;
  return <a href={href} target="_blank" rel="noreferrer" {...rest}>{children}</a>;
}
