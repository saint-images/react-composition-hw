import type { TVScheduleItem } from "../types";

export type TVScheduleItemComponentProps = {
  item: TVScheduleItem;
};

export default function TVScheduleItemComponent({ item }: TVScheduleItemComponentProps) {
  return (
    <li>
      <span className="tv-schedule__time">{item.time}</span>
      <a href={item.link} className="tv-schedule__title">{item.title}</a>
      <span className="tv-schedule__channel">{item.channel}</span>
    </li>
  );
}
