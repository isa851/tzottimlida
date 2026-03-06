import { Select } from "antd"
import headerLogo from "../shared/images/HeaderLogo.svg"
import HeaderIcon from "../shared/images/HeaderIcon.svg"

function Header() {

  const handleChange = (value: string) => {
    console.log(`selected ${value}`)
  }

  return (
    <header className="">

      <div className="border-[white] justify-between flex items-center">

        <div className="flex items-center gap-3">
          <img src={headerLogo} alt="logo" className="w-[65px] h-[65px]" />

          <h1 className="text-[#4793FF] font-semibold text-[25px] tracking-wide uppercase">
            React Weather
          </h1>
        </div>

        <div className="flex items-center gap-4">

          <img src={HeaderIcon} alt="icon" className="w-[35px] h-[35px] opacity-80" />

          <Select
            defaultValue="Выбрать город"
            style={{ width: 160,
              backgroundColor:"#4F4F4F",
              border:"none",
              color:"#FFFFFF"
            }}
            onChange={handleChange}
            options={[
              { value: "Osh", label: "Osh" },
              { value: "Bishkek", label: "Bishkek" },
              { value: "Tokmok", label: "Tokmok" },
              { value: "Tashkent", label: "Tashkent", disabled: true },
            ]}
          />

        </div>

      </div>
    </header>

  )
}

export default Header