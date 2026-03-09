import { useEffect, useState } from "react"
import sun from "../shared/images/Sun.svg"
import thermometer from "../shared/images/thermometer.svg"
import humidity from "../shared/images/humidity.svg"
import precipitation from "../shared/images/precipitation.svg"
import wind from "../shared/images/wind.svg"
import cloud from "../shared/images/cloud.png"

const API_URL =
  "https://api.openweathermap.org/data/2.5/weather?q=London&appid=2860b7d550cfa5d356e9e931b01234bf"

function kelvinToCelsius(k: number) {
  return Math.round(k - 273.15)
}

function hPaToMmHg(hPa: number) {
  return Math.round(hPa * 0.750062)
}

function NowWeather() {
  const [weather, setWeather] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchWeather() {
      try {
        const res = await fetch(API_URL)
        if (!res.ok) {
          throw new Error("Ошибка при загрузке погоды")
        }
        const data = await res.json()
        setWeather(data)
      } catch (e: any) {
        setError(e.message ?? "Неизвестная ошибка")
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [])

  const timeString = new Date().toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
  })

  const city = weather?.name ?? "—"
  const temp = weather ? kelvinToCelsius(weather.main.temp) : null
  const feelsLike = weather ? kelvinToCelsius(weather.main.feels_like) : null
  const pressure = weather ? hPaToMmHg(weather.main.pressure) : null
  const description =
    weather?.weather?.[0]?.description ?? "Нет данных об осадках"
  const windSpeed = weather?.wind?.speed ?? null

  return (
    <section className="!mt-[30px] flex flex-col gap-[20px] lg:flex-row lg:gap-[50px]">
      <div className="shadow-[0_0_18px_rgba(150,150,150,0.5)] bg-[#4F4F4F] rounded-[20px] !p-[20px] w-full lg:w-[400px] min-h-[260px] flex justify-between items-center text-white relative overflow-hidden">
        <div>
          <div className="flex justify-between gap-[40px] sm:gap-[60px] md:gap-[80px]">
            <h1 className="text-[64px] sm:text-[80px] md:text-[96px] font-Montserrat font-medium text-[#4793FF] leading-none">
              {loading && "..."}
              {!loading && temp !== null && `${temp}°`}
              {!loading && temp === null && "—"}
            </h1>

            <img src={sun} alt="sun" className="w-[80px] sm:w-[100px] md:w-[120px]" />
          </div>
          <p className="text-[28px] sm:text-[32px] md:text-[40px] text-[#FFFFFF]">Сегодня</p>

          <p className="text-[#939CB0] text-[18px] sm:text-[20px] md:text-[25px]">Время: {timeString}</p>
          <p className="text-[#939CB0] text-[18px] sm:text-[20px] md:text-[25px]">Город: {city}</p>

          {error && (
            <p className="text-red-400 text-[14px] !mt-[10px]">
              {error}
            </p>
          )}
        </div>
      </div>

      <div className="shadow-[0_0_18px_rgba(150,150,150,0.5)] bg-[#4F4F4F] rounded-[20px] !p-[20px] sm:!p-[30px] lg:!p-[40px] w-full lg:w-[750px] min-h-[260px] text-white relative overflow-hidden">
        <img
          src={cloud}
          alt="cloud"
          className="absolute right-0 top-0 opacity-30"
        />

        <div className="space-y-6 relative z-10">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="bg-[#FFFFFF] w-[36px] h-[36px] sm:w-[40px] sm:h-[40px] rounded-full flex items-center justify-center">
              <img src={thermometer} alt="" className="w-[18px] sm:w-[20px]" />
            </div>

            <p className="text-[#939CB0] text-[14px] w-[120px] sm:w-[150px]">Температура</p>

            <p className="text-[#FFFFFF] text-[14px]">
              {loading && "Загрузка..."}
              {!loading && temp !== null && feelsLike !== null && (
                <>
                  {temp}° - ощущается как {feelsLike}°
                </>
              )}
              {!loading && (temp === null || feelsLike === null) && "Нет данных"}
            </p>
          </div>

          <div className="flex items-center gap-4 !pt-[20px] flex-wrap">
            <div className="bg-[#FFFFFF] w-[36px] h-[36px] sm:w-[40px] sm:h-[40px] rounded-full flex items-center justify-center">
              <img src={humidity} alt="" className="w-[18px] sm:w-[20px]" />
            </div>

            <p className="text-[#939CB0] text-[14px] w-[120px] sm:w-[150px]">Давление</p>

            <p className="text-[#FFFFFF] text-[14px]">
              {loading && "Загрузка..."}
              {!loading && pressure !== null && (
                <>
                  {pressure} мм ртутного столба
                </>
              )}
              {!loading && pressure === null && "Нет данных"}
            </p>
          </div>

          <div className="flex items-center gap-4 !pt-[20px] flex-wrap">
            <div className="bg-[#FFFFFF] w-[36px] h-[36px] sm:w-[40px] sm:h-[40px] rounded-full flex items-center justify-center">
              <img src={precipitation} alt="" className="w-[18px] sm:w-[20px]" />
            </div>

            <p className="text[#939CB0] text-[14px] w-[150px]">Осадки</p>

            <p className="text-[#FFFFFF] text-[14px]">
              {loading ? "Загрузка..." : description}
            </p>
          </div>

          <div className="flex items-center gap-4 !pt-[20px] flex-wrap">
            <div className="bg-[#FFFFFF] w-[36px] h-[36px] sm:w-[40px] sm:h-[40px] rounded-full flex items-center justify-center">
              <img src={wind} alt="" className="w-[18px] sm:w-[20px]" />
            </div>

            <p className="text-[#939CB0] text-[14px] w-[150px]">Ветер</p>

            <p className="text-[#FFFFFF] text-[14px]">
              {loading && "Загрузка..."}
              {!loading && windSpeed !== null && `${windSpeed} м/с`}
              {!loading && windSpeed === null && "Нет данных"}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NowWeather