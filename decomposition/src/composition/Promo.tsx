export type PromoProps = {
  icon: string;
  title: string;
  description: string;
};

export default function Promo({ icon, title, description }: PromoProps) {
  return (
    <div className="promo">
      <img src={icon} alt="" className="promo__icon" />
      <div className="promo__content">
        <div className="promo__title">{title}</div>
        <div className="promo__description">{description}</div>
      </div>
    </div>
  );
}
