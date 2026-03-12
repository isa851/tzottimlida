import thermometer from "../shared/images/thermometer.svg"
import humidity from "../shared/images/humidity.svg"
import precipitation from "../shared/images/precipitation.svg"
import wind from "../shared/images/wind.svg"
import cloud from "../shared/images/cloud.png"
import { useWeather } from "../shared/context/WeatherContext"

function hPaToMmHg(hPa: number) {
  return Math.round(hPa * 0.750062)
}

function NowWeather() {
  const { weather, loading, error, theme, getIconPath } = useWeather();

  const timeString = new Date().toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
  })

  const isDark = theme === 'dark';
  const cardBg = isDark ? 'bg-[#4F4F4F]' : 'bg-white';
  const textColor = isDark ? 'text-white' : 'text-black';
  const subTextColor = isDark ? 'text-[#939CB0]' : 'text-[#757575]';

  if (loading && !weather) {
    return (
      <div className="flex justify-center items-center h-[260px]">
        <p className={textColor}>Загрузка погоды...</p>
      </div>
    );
  }

  const temp = weather?.temp ?? '—';
  const feelsLike = weather?.feels_like ?? '—';
  const pressure = weather ? hPaToMmHg(weather.pressure) : '—';
  const description = weather?.description ?? "—";
  const windSpeed = weather?.wind_speed ?? '—';
  const city = weather?.city ?? "—";

  return (
    <section className="!mt-[30px] flex flex-col gap-[20px] lg:flex-row lg:gap-[50px]">
      <div className={`shadow-[0_0_18px_rgba(150,150,150,0.5)] ${cardBg} rounded-[20px] !p-[20px] w-full lg:w-[400px] min-h-[260px] flex justify-between items-center ${textColor} relative overflow-hidden transition-colors duration-300`}>
        <div>
          <div className="flex justify-between gap-[40px] sm:gap-[60px] md:gap-[80px]">
            <h1 className="text-[64px] sm:text-[80px] md:text-[96px] font-Montserrat font-medium text-[#4793FF] leading-none">
              {temp !== '—' ? `${temp}°` : temp}
            </h1>

            {weather && (
              <img 
                src={getIconPath(weather.icon)} 
                alt="weather icon" 
                className="w-[80px] sm:w-[100px] md:w-[120px]" 
              />
            )}
          </div>
          <p className="text-[28px] sm:text-[32px] md:text-[40px] font-medium">Сегодня</p>

          <p className={`${subTextColor} text-[18px] sm:text-[20px] md:text-[25px]`}>Время: {timeString}</p>
          <p className={`${subTextColor} text-[18px] sm:text-[20px] md:text-[25px]`}>Город: {city}</p>

          {error && (
            <p className="text-red-400 text-[14px] !mt-[10px]">
              {error}
            </p>
          )}
        </div>
      </div>

      <div className={`shadow-[0_0_18px_rgba(150,150,150,0.5)] ${cardBg} rounded-[20px] !p-[20px] sm:!p-[30px] lg:!p-[40px] w-full lg:w-[750px] min-h-[260px] ${textColor} relative overflow-hidden transition-colors duration-300`}>
        <img
          src={cloud}
          alt="cloud"
          className="absolute right-0 top-0 opacity-30 pointer-events-none"
        />

        <div className="space-y-6 relative z-10">
          <div className="flex items-center gap-4 flex-wrap">
            <div className={`bg-white shadow w-[36px] h-[36px] sm:w-[40px] sm:h-[40px] rounded-full flex items-center justify-center`}>
              <img src={thermometer} alt="" className="w-[18px] sm:w-[20px]" />
            </div>

            <p className={`${subTextColor} text-[14px] w-[120px] sm:w-[150px]`}>Температура</p>

            <p className="text-[14px]">
              {temp}° - ощущается как {feelsLike}°
            </p>
          </div>

          <div className="flex items-center gap-4 !pt-[20px] flex-wrap">
            <div className={`bg-white shadow w-[36px] h-[36px] sm:w-[40px] sm:h-[40px] rounded-full flex items-center justify-center`}>
              <img src={humidity} alt="" className="w-[18px] sm:w-[20px]" />
            </div>

            <p className={`${subTextColor} text-[14px] w-[120px] sm:w-[150px]`}>Давление</p>

            <p className="text-[14px]">
              {pressure} мм ртутного столба
            </p>
          </div>

          <div className="flex items-center gap-4 !pt-[20px] flex-wrap">
            <div className={`bg-white shadow w-[36px] h-[36px] sm:w-[40px] sm:h-[40px] rounded-full flex items-center justify-center`}>
              <img src={precipitation} alt="" className="w-[18px] sm:w-[20px]" />
            </div>

            <p className={`${subTextColor} text-[14px] w-[150px]`}>Осадки</p>

            <p className="text-[14px] capitalize">
              {description}
            </p>
          </div>

          <div className="flex items-center gap-4 !pt-[20px] flex-wrap">
            <div className={`bg-white shadow w-[36px] h-[36px] sm:w-[40px] sm:h-[40px] rounded-full flex items-center justify-center`}>
              <img src={wind} alt="" className="w-[18px] sm:w-[20px]" />
            </div>

            <p className={`${subTextColor} text-[14px] w-[150px]`}>Ветер</p>

            <p className="text-[14px]">
              {windSpeed} м/с
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NowWeather
