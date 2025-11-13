export type WeatherProps = {
  currentWeather: string;
  currentTemperature: number;
  morningTemperature: number;
  dayTemperature: number;
};

export default function Weather({
  currentWeather,
  currentTemperature,
  morningTemperature,
  dayTemperature,
}: WeatherProps) {
  return (
    <div className="weather-widget">
      <div className="weather-widget__current">
        <span className="weather-widget__temp">{currentTemperature}°</span>
        <span className="weather-widget__desc">{currentWeather}</span>
      </div>
      <div className="weather-widget__forecast">
        <span>Утром {morningTemperature}</span>
        <span>Днём {dayTemperature}</span>
      </div>
    </div>
  );
}
