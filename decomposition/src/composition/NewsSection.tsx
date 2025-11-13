import type {News, Stock} from "../types.ts";
import NewsList from "./NewsList";
import Stocks from "./Stocks";
import Promo from "./Promo";

type NewsSectionProps = {
  news: News[];
  stocks: Stock[];
}

export default function NewsSection({ news, stocks }: NewsSectionProps) {
  return (
    <div className="news-section">
      <div className="news-section__content">
        <NewsList news={news} />
        <Stocks stocks={stocks} />
      </div>
      <Promo
        icon="https://png.pngtree.com/png-vector/20230921/ourmid/pngtree-cartoon-face-smiling-png-image_10142908.png"
        title="Работа над ошибками"
        description="Смотрите и зарабатывайте"
      />
    </div>
  );
};
