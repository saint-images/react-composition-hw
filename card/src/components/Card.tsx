import CardContainer from "./CardContainer";
import CardImage from "./CardImage";
import type {ReactNode} from "react";

type CardProps = {
  title: string;
  description: string;
  link: string;
  linkText: string;
  image?: string;
}

function Card({ title, description, image, link, linkText }: CardProps) {
  return <CardContainer>
    {image && <CardImage source={image} /> as ReactNode}
    <div className="card__content">
      <h3 className="card__title">{title}</h3>
      <p className="card__description">{description}</p>
      <a href={link} className="card__link">{linkText}</a>
    </div>
  </CardContainer>;
}

export default Card;
