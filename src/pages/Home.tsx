

import NowWeather from "../widgets/NowWeather"
import FutureWeather from "../widgets/FutureWeather"

import { cardsData } from "../shared/cards/Cards"

function Home() {
    return (
        <div>
            <NowWeather />
            <FutureWeather cards={cardsData} />
        </div>
    )
}

export default Home