import type { TVScheduleItem } from "../types";
import TVScheduleItemComponent from "./TVScheduleItemComponent";

export type TVScheduleProps = {
  items: TVScheduleItem[];
};

export default function TVSchedule({ items }: TVScheduleProps) {
  return (
    <div className="tv-schedule-widget">
      <h3>Телепрограмма</h3>
      <ul>
        {items.map((item, index) => (
          <TVScheduleItemComponent item={item} key={index} />
        ))}
      </ul>
    </div>
  );
}
