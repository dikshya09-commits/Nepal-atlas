/* Thin wrapper so components keep the familiar `href` prop. */
import { forwardRef } from 'react';
import { Link as RLink, type LinkProps } from 'react-router-dom';
type Props = Omit<LinkProps, 'to'> & { href: string };
const Link = forwardRef<HTMLAnchorElement, Props>(({ href, ...p }, ref) => <RLink ref={ref} to={href} {...p} />);
Link.displayName = 'Link';
export default Link;
