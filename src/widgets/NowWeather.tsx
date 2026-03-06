import sun from "../shared/images/Sun.svg"
import thermometer from "../shared/images/thermometer.svg"
import humidity from "../shared/images/humidity.svg"
import precipitation from "../shared/images/precipitation.svg"
import wind from "../shared/images/wind.svg"
import cloud from "../shared/images/cloud.png"

function NowWeather() {
    return (
        <section className="!mt-[30px] flex gap-[50px]">

            <div className="shadow-[0_0_18px_rgba(150,150,150,0.5)] bg-[#4F4F4F] rounded-[20px] !p-[20px] w-[400px] h-[300px] flex justify-between items-center text-white relative overflow-hidden">

                <div>
                    <div className="flex justify-around gap-[80px]">

                        <h1 className="text-[96px] font-Montserrat font-medium text-[#4793FF] leading-none">
                            20°
                        </h1>

                        <img src={sun} alt="sun" className="w-[120px]" />
                    </div>
                    <p className="text-[40px] text-[#FFFFFF]">Сегодня</p>

                    <p className="text-[#939CB0] text-[25px]">Время: 21:54</p>
                    <p className="text-[#939CB0] text-[25px]">Город: Санкт-Петербург</p>
                </div>


            </div>


            <div className="shadow-[0_0_18px_rgba(150,150,150,0.5)] bg-[#4F4F4F] rounded-[20px] !p-[40px] w-[750px] h-[300px] text-white relative overflow-hidden">

                <img
                    src={cloud}
                    alt="cloud"
                    className="absolute right-0 top-0 opacity-30"
                />

                <div className="space-y-6 relative z-10">

                    <div className="flex items-center gap-4">
                        <div className="bg-[#FFFFFF] w-[40px] h-[40px] rounded-full flex items-center justify-center">
                            <img src={thermometer} alt="" className="w-[20px]" />
                        </div>

                        <p className="text-[#939CB0] text-[14px] w-[150px]">Температура</p>

                        <p className="text-[#FFFFFF] text-[14px]">20° - ощущается как 17°</p>
                    </div>


                    <div className="flex items-center gap-4 !pt-[20px]">
                        <div className="bg-[#FFFFFF] w-[40px] h-[40px] rounded-full flex items-center justify-center">
                            <img src={humidity} alt="" className="w-[20px]" />
                        </div>

                        <p className="text-[#939CB0] text-[14px] w-[150px]">Давление</p>

                        <p className="text-[#FFFFFF] text-[14px]">765 мм ртутного столба - нормальное</p>
                    </div>


                    <div className="flex items-center gap-4 !pt-[20px]">
                        <div className="bg-[#FFFFFF] w-[40px] h-[40px] rounded-full flex items-center justify-center">
                            <img src={precipitation} alt="" className="w-[20px]" />
                        </div>

                        <p className="text[#939CB0] text-[14px] w-[150px]">Осадки</p>

                        <p className="text-[#FFFFFF] text-[14px]">Без осадков</p>
                    </div>


                    <div className="flex items-center gap-4 !pt-[20px]">
                        <div className="bg-[#FFFFFF] w-[40px] h-[40px] rounded-full flex items-center justify-center">
                            <img src={wind} alt="" className="w-[20px]" />
                        </div>

                        <p className="text-[#939CB0] text-[14px] w-[150px]">Ветер</p>

                        <p className="text-[#FFFFFF] text-[14px]">3 м/с юго-запад — лёгкий ветер</p>
                    </div>

                </div>

            </div>

        </section>
    )
}

export default NowWeather