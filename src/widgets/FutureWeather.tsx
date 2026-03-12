import Cards from "../shared/cards/Cards"
import type { TCardData } from "../shared/cards/Cards"
import { useWeather } from "../shared/context/WeatherContext"
import { useState } from "react"

function FutureWeather() {
  const { forecast, loading, theme, getIconPath } = useWeather();
  const [mode, setMode] = useState<"week" | "month" | "ten" | "none">("week")

  if (loading && !forecast) return null;

  const isDark = theme === 'dark';
  const active = "bg-[#4793FF] text-white shadow-[0_0_18px_rgba(150,150,150,0.5)]"
  const inactive = isDark 
    ? "bg-[#4F4F4F] text-white shadow-[0_0_18px_rgba(150,150,150,0.5)]" 
    : "bg-white text-black shadow-[0_0_18px_rgba(150,150,150,0.5)]";

  const apiCards: TCardData[] = (forecast || []).map((item, index) => ({
    id: index,
    day: index === 0 ? "Сегодня" : index === 1 ? "Завтра" : item.day,
    date: item.date,
    icon: getIconPath(item.icon),
    dayTemp: `${item.dayTemp}°`,
    nightTemp: `${item.nightTemp}°`,
    condition: item.condition
  }));

  let visibleCards: TCardData[] = []
  if (mode === "week") visibleCards = apiCards.slice(0, 5) 
  if (mode === "month") visibleCards = apiCards 
  if (mode === "ten") visibleCards = apiCards
  if (mode === "none") visibleCards = []

  return (
    <div className="w-full !pb-10">
      <div className="!mt-[50px] flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center rounded-xl">
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setMode("week")}
            className={`${mode === "week" ? active : inactive} !px-[28px] !py-[7px] rounded-lg transition-colors`}
          >
            На неделю
          </button>
          <button
            onClick={() => setMode("month")}
            className={`${mode === "month" ? active : inactive} !px-[28px] !py-[7px] rounded-lg transition-colors`}
          >
            На месяц
          </button>
          <button
            onClick={() => setMode("ten")}
            className={`${mode === "ten" ? active : inactive} !px-[28px] !py-[7px] rounded-lg transition-colors`}
          >
            На 10 дней
          </button>
        </div>

        <div className="flex sm:justify-end">
          <button
            onClick={() => setMode("none")}
            className={`${inactive} !px-[28px] !py-[7px] rounded-lg transition-colors`}
          >
            Отменить
          </button>
        </div>
      </div>

      {visibleCards.length > 0 && (
        <div className={`${isDark ? 'bg-[#4F4F4F]' : 'bg-white'} shadow-[0_0_18px_rgba(150,150,150,0.5)] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-[12px] sm:gap-[16px] md:gap-[20px] !mt-[20px] !mb-[20px] !p-[16px] sm:!p-[20px] rounded-xl overflow-x-auto transition-colors duration-300`}>
          {visibleCards.map((card) => (
            <Cards key={card.id} card={card} />
          ))}
        </div>
      )}
    </div>
  )
}

export default FutureWeather
