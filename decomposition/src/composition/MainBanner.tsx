export type MainBannerProps = {
  image: string;
  link: string;
};

export default function MainBanner({ image, link }: MainBannerProps) {
  return (
    <div className="main-banner">
      <a href={link}>
        <img src={image} alt="Main banner" className="main-banner__img" />
      </a>
    </div>
  );
}
