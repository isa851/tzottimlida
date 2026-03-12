import { Select } from "antd"
import headerLogo from "../shared/images/HeaderLogo.svg"
import HeaderIcon from "../shared/images/HeaderIcon.svg"
import { useWeather } from "../shared/context/WeatherContext"

function Header() {
  const { city, setCity, toggleTheme, theme } = useWeather();
  const isDark = theme === 'dark';

  return (
    <header className="!mb-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={headerLogo} alt="logo" className="w-[65px] h-[65px]" />
          <h1 className="text-[#4793FF] font-semibold text-[25px] tracking-wide uppercase">
            React Weather
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div 
            onClick={toggleTheme} 
            className="cursor-pointer hover:scale-110 transition-transform active:scale-95"
          >
            <img 
              src={HeaderIcon} 
              alt="theme" 
              className={`w-[35px] h-[35px] ${isDark ? 'opacity-100' : 'invert opacity-80'}`} 
            />
          </div>

          <Select
            value={city}
            className={`weather-select ${isDark ? 'dark' : 'light'}`}
            style={{ width: 160 }}
            onChange={setCity}
            options={[
              { value: "Osh", label: "Ош" },
              { value: "Bishkek", label: "Бишкек" },
              { value: "Tokmok", label: "Токмок" },
              { value: "Tashkent", label: "Ташкент" },
              { value: "London", label: "Лондон" },
            ]}
          />
        </div>
      </div>
    </header>
  )
}

export default Header