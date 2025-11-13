import type { Stock } from "../types";
import StocksItem from "./StocksItem";

type StocksProps = {
  stocks: Stock[];
};

export default function Stocks({ stocks }: StocksProps) {
  return (
    <div className="stocks-list">
      {stocks.map((item, index) => (
        <StocksItem stock={item} key={index} />
      ))}
    </div>
  );
}
