type CardImageProps = {
  source: string;
  alt?: string;
};

function CardImage({ source, alt }: CardImageProps) {
  return <img src={source} alt={alt || ""} />;
}

export default CardImage;
