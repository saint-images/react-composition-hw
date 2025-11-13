import type { Stock } from "../types";

export type StocksItemProps = {
  stock: Stock;
};

export default function StocksItem({ stock }: StocksItemProps) {
  return (
    <div className="stocks-item">
      <span className="stocks-item__title">{stock.title}</span>
      <span className="stocks-item__price">{stock.price}</span>
      <span className="stocks-item__change">{stock.change}</span>
    </div>
  );
}
