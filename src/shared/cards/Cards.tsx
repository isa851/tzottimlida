import cloudy from "../images/image/cloudy.svg"
import rain from "../images/image/rain.svg"
import aLittleRain from "../images/image/aLittleRain.svg"
import clear from "../images/image/clear.svg"
import overcast from "../images/image/overcast.svg"

export type TCardData = {
  id: number
  day: string
  date: string
  icon: string
  dayTemp: string
  nightTemp: string
  condition: string
}

export const cardsData: TCardData[] = [
  {
    id: 1,
    day: "Сегодня",
    date: "28 авг",
    icon: cloudy,
    dayTemp: "+18°",
    nightTemp: "+15°",
    condition: "Облачно",
  },
  {
    id: 2,
    day: "Завтра",
    date: "29 авг",
    icon: aLittleRain,
    dayTemp: "+15°",
    nightTemp: "+10°",
    condition: "Небольшой дождь",
  },
  {
    id: 3,
    day: "Пн",
    date: "30 авг",
    icon: rain,
    dayTemp: "+18°",
    nightTemp: "+15°",
    condition: "Дождь",
  },
  {
    id: 4,
    day: "Вт",
    date: "31 авг",
    icon: overcast,
    dayTemp: "+20°",
    nightTemp: "+16°",
    condition: "Пасмурно",
  },
  {
    id: 5,
    day: "Ср",
    date: "1 сен",
    icon: clear,
    dayTemp: "+22°",
    nightTemp: "+18°",
    condition: "Ясно",
  },
  {
    id: 6,
    day: "Чт",
    date: "2 сен",
    icon: cloudy,
    dayTemp: "+19°",
    nightTemp: "+14°",
    condition: "Облачно",
  },
  {
    id: 7,
    day: "Пт",
    date: "3 сен",
    icon: clear,
    dayTemp: "+21°",
    nightTemp: "+17°",
    condition: "Ясно",
  },
  {
    id: 8,
    day: "Сб",
    date: "4 сен",
    icon: cloudy,
    dayTemp: "+20°",
    nightTemp: "+16°",
    condition: "Облачно",
  },
  {
    id: 9,
    day: "Вс",
    date: "5 сен",
    icon: clear,
    dayTemp: "+23°",
    nightTemp: "+19°",
    condition: "Ясно",
  },
  {
    id: 10,
    day: "Пн",
    date: "6 сен",
    icon: cloudy,
    dayTemp: "+21°",
    nightTemp: "+17°",
    condition: "Облачно",
  },
  {
    id: 11,
    day: "Вт",
    date: "7 сен",
    icon: clear,
    dayTemp: "+24°",
    nightTemp: "+20°",
    condition: "Ясно",
  },
  {
    id: 12,
    day: "Ср",
    date: "8 сен",
    icon: cloudy,
    dayTemp: "+22°",
    nightTemp: "+18°",
    condition: "Облачно",
  },
  {
    id: 13,
    day: "Чт",
    date: "9 сен",
    icon: clear,
    dayTemp: "+23°",
    nightTemp: "+19°",
    condition: "Ясно",
  },
  {
    id: 14,
    day: "Пт",
    date: "10 сен",
    icon: cloudy,
    dayTemp: "+20°",
    nightTemp: "+16°",
    condition: "Облачно",
  },
  {
    id: 15,
    day: "Сб",
    date: "11 сен",
    icon: clear,
    dayTemp: "+22°",
    nightTemp: "+18°",
    condition: "Ясно",
  },
  {
    id: 16,
    day: "Вс",
    date: "12 сен",
    icon: cloudy,
    dayTemp: "+21°",
    nightTemp: "+17°",
    condition: "Облачно",
  },
  {
    id: 17,
    day: "Пн",
    date: "13 сен",
    icon: clear,
    dayTemp: "+23°",
    nightTemp: "+19°",
    condition: "Ясно",
  },
  {
    id: 18,
    day: "Вт",
    date: "14 сен",
    icon: cloudy,
    dayTemp: "+22°",
    nightTemp: "+18°",
    condition: "Облачно",
  },  {
    id: 19,
    day: "Ср",
    date: "15 сен",
    icon: clear,
    dayTemp: "+21°",
    nightTemp: "+17°",
    condition: "Ясно",
  },
  {
    id: 20,
    day: "Сб",
    date: "16 сен",
    icon: cloudy,
    dayTemp: "+20°",
    nightTemp: "+16°",
    condition: "Облачно",
  },
  {
    id: 21,
    day: "Вс",
    date: "17 сен",
    icon: clear,
    dayTemp: "+23°",
    nightTemp: "+19°",
    condition: "Ясно",
  },
  {
    id: 22,
    day: "Пн",
    date: "18 сен",
    icon: cloudy,
    dayTemp: "+21°",
    nightTemp: "+17°",
    condition: "Облачно",
  },
  {
    id: 23,
    day: "Вт",
    date: "19 сен",
    icon: clear,
    dayTemp: "+24°",
    nightTemp: "+20°",
    condition: "Ясно",
  },
  {
    id: 24,
    day: "Ср",
    date: "20 сен",
    icon: cloudy,
    dayTemp: "+22°",
    nightTemp: "+18°",
    condition: "Облачно",
  },
  {
    id: 25,
    day: "Чт",
    date: "21 сен",
    icon: clear,
    dayTemp: "+23°",
    nightTemp: "+19°",
    condition: "Ясно",
  },
  {
    id: 26,
    day: "Пт",
    date: "22 сен",
    icon: cloudy,
    dayTemp: "+20°",
    nightTemp: "+16°",
    condition: "Облачно",
  },
  {
    id: 27,
    day: "Сб",
    date: "23 сен",
    icon: clear,
    dayTemp: "+22°",
    nightTemp: "+18°",
    condition: "Ясно",
  },
  {
    id: 28,
    day: "Вс",
    date: "24 сен",
    icon: cloudy,
    dayTemp: "+21°",
    nightTemp: "+17°",
    condition: "Облачно",
  },
  {
    id: 29,
    day: "Пн",
    date: "13 сен",
    icon: clear,
    dayTemp: "+23°",
    nightTemp: "+19°",
    condition: "Ясно",
  },
  {
    id: 30,
    day: "Вт",
    date: "14 сен",
    icon: cloudy,
    dayTemp: "+22°",
    nightTemp: "+18°",
    condition: "Облачно",
  },
]

function Cards({ card }: { card: TCardData }) {
  return (
    <div className="bg-[#2E3035] rounded-xl !p-4 text-white h-[200px] !w-[149px]">
      <h3 className="font-semibold text-[18px] text-[#FFFFFF] font-Montserrat">{card.day}</h3>
      <p className="text-[#939CB0] text-[14px] font-Montserrat">{card.date}</p>

      <img src={card.icon} alt={card.condition} className="!my-2 !w-[48px]" />

      <p className="font-Montserrat text-[#FFFFFF] text-[18px]">{card.dayTemp}</p>
      <p className="text-[#939CB0] text-[13px] font-Montserrat">{card.nightTemp}</p>

      <p className="text-[#939CB0]  text-[12px] font-Montserrat">{card.condition}</p>
    </div>
  )
}

export default Cards