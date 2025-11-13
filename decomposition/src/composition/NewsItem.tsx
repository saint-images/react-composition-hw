import type { News } from "../types";

type NewsItemProps = {
  news: News;
};

export default function NewsItem({ news }: NewsItemProps) {
  return (
    <div className="news-item">
      <img src={news.icon} alt="" className="news-item__icon" />
      <a href={news.link} className="news-item__title">{news.title}</a>
    </div>
  );
}
