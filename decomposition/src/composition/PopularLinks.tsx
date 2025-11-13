import type { PopularLink } from "../types";
import PopularLinkItem from "./PopularLinkItem";

export type PopularLinksProps = {
  links: PopularLink[];
};

export default function PopularLinks({ links }: PopularLinksProps) {
  return (
    <div className="popular-links-widget">
      <h3>Популярное</h3>
      <ul>
        {links.map((item, index) => (
          <PopularLinkItem link={item} key={index} />
        ))}
      </ul>
    </div>
  );
}
