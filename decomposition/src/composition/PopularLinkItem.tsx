import type { PopularLink } from "../types";

export type PopularLinkItemProps = {
  link: PopularLink;
};

export default function PopularLinkItem({ link }: PopularLinkItemProps) {
  return (
    <li>
      <a href={link.link} className="popular-link__title">{link.title}</a>
      <span className="popular-link__desc">{link.description}</span>
    </li>
  );
}
