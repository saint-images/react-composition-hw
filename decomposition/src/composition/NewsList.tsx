import type { News } from "../types";
import NewsItem from "./NewsItem";

type NewsListProps = {
  news: News[];
};

export default function NewsList({ news }: NewsListProps) {
  return (
    <div className="news-list">
      {news.map((item, index) => (
        <NewsItem news={item} key={index} />
      ))}
    </div>
  );
}
