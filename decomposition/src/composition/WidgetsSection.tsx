import Weather from "./Weather";
import PopularLinks from "./PopularLinks";
import Map from "./Map";
import TVSchedule from "./TVSchedule";
import LiveStreams from "./LiveStreams";
import type { PopularLink, TVScheduleItem, LiveStream } from "../types";

export default function WidgetsSection() {
  const weather = {
    currentWeather: "Дождь",
    currentTemperature: 17,
    morningTemperature: 17,
    dayTemperature: 20,
  };

  const popularLinks: PopularLink[] = [
    { title: "Недвижимость", link: "/", description: "о сталинках" },
    { title: "Маркет", link: "/", description: "люстры и светильники" },
    { title: "Авто.ру", link: "/", description: "привод 4х4 до 500 000" },
  ];

  const tvSchedule: TVScheduleItem[] = [
    { time: "02:00", link: "/", title: "ТНТ.Best", channel: "THT International" },
    { time: "02:15", link: "/", title: "Джинглики", channel: "Карусель INT" },
    { time: "02:25", link: "/", title: "Наедине со всеми", channel: "Первый" },
  ];

  const liveStreams: LiveStream[] = [
    { link: "/", title: "Управление как искусство", channel: "Успех" },
    { link: "/", title: "Ночь. Мир в это время", channel: "earthTV" },
    { link: "/", title: "Андрей Вознесенский", channel: "Совершенно секретно" },
  ];

  return (
    <section className="widgets-section">
      <Weather {...weather} />
      <PopularLinks links={popularLinks} />
      <Map />
      <TVSchedule items={tvSchedule} />
      <LiveStreams streams={liveStreams} />
    </section>
  );
}
