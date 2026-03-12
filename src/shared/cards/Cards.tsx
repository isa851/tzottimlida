import { useWeather } from "../context/WeatherContext"

export type TCardData = {
  id: number
  day: string
  date: string
  icon: string
  dayTemp: string
  nightTemp: string
  condition: string
}

function Cards({ card }: { card: TCardData }) {
  const { theme } = useWeather();
  const isDark = theme === 'dark';
  
  return (
    <div className={`${isDark ? 'bg-[#2E3035] text-white' : 'bg-[#F0F5FF] text-black'} rounded-xl !p-4 h-[200px] !w-[149px] transition-colors duration-300 shadow-sm flex flex-col items-center text-center`}>
      <h3 className="font-semibold text-[18px] font-Montserrat">{card.day}</h3>
      <p className="text-[#939CB0] text-[14px] font-Montserrat">{card.date}</p>

      <img src={card.icon} alt={card.condition} className="!my-2 !w-[48px]" />

      <p className="font-Montserrat text-[18px]">{card.dayTemp}</p>
      <p className="text-[#939CB0] text-[13px] font-Montserrat">{card.nightTemp}</p>

      <p className="text-[#939CB0] text-[12px] font-Montserrat line-clamp-1">{card.condition}</p>
    </div>
  )
}

export default Cards