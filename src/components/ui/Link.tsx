import { Link as RouterLink, type LinkProps as RouterLinkProps } from "react-router-dom";

type Props = Omit<RouterLinkProps, "to"> & { href: string };

export default function Link({ href, ...props }: Props) {
  return <RouterLink to={href} {...props} />;
}
