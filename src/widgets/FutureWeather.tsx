import { useState } from "react"
import Cards from "../shared/cards/Cards"
import type { TCardData } from "../shared/cards/Cards"

function FutureWeather({ cards }: { cards: TCardData[] }) {

  const [mode, setMode] = useState<"week" | "month" | "ten" | "none">("week")

  let visibleCards: TCardData[] = []

  if (mode === "week") visibleCards = cards.slice(0, 7)
  if (mode === "month") visibleCards = cards.slice(0, 30)
  if (mode === "ten") visibleCards = cards.slice(0, 10)
  if (mode === "none") visibleCards = []

  const active = "bg-[#4793FF] text-white shadow-[0_0_18px_rgba(150,150,150,0.5)]"
  const inactive = "bg-[#4F4F4F] text-white shadow-[0_0_18px_rgba(150,150,150,0.5)]"

  return (
    <div>

      <div className="!mt-[50px] flex justify-between items-center rounded-xl">

        <div className="flex gap-3">

          <button
            onClick={() => setMode("week")}
            className={`${mode === "week" ? active : inactive} !px-[28px] !py-[7px] rounded-lg`}
          >
            На неделю
          </button>

          <button
            onClick={() => setMode("month")}
            className={`${mode === "month" ? active : inactive} !px-[28px] !py-[7px] rounded-lg`}
          >
            На месяц
          </button>

          <button
            onClick={() => setMode("ten")}
            className={`${mode === "ten" ? active : inactive} !px-[28px] !py-[7px] rounded-lg`}
          >
            На 10 дней
          </button>

        </div>

        <button
          onClick={() => setMode("none")}
          className="bg-[#4F4F4F] text-white !px-[28px] !py-[7px] rounded-lg shadow-[0_0_18px_rgba(150,150,150,0.5)]"
        >
          Отменить
        </button>

      </div>

      {visibleCards.length > 0 && (
        <div className="shadow-[0_0_18px_rgba(150,150,150,0.5)] grid grid-cols-7 gap-[20px] !mt-[20px] !mb-[20px] !p-[20px] bg-[#4F4F4F] rounded-xl">
          {visibleCards.map((card) => (
            <Cards key={card.id} card={card} />
          ))}
        </div>
      )}

    </div>
  )
}

export default FutureWeather