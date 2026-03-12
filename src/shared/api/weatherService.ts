
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = import.meta.env.VITE_WEATHER_BASE_URL;

export interface CurrentWeather {
  temp: number;
  feels_like: number;
  pressure: number;
  humidity: number;
  wind_speed: number;
  description: string;
  city: string;
  icon: string;
}

export interface ForecastDay {
  date: string;
  day: string;
  icon: string;
  dayTemp: number;
  nightTemp: number;
  condition: string;
}

export const fetchCurrentWeather = async (city: string): Promise<CurrentWeather> => {
  const response = await fetch(`${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric&lang=ru`);
  if (!response.ok) throw new Error('Failed to fetch current weather');
  const data = await response.json();

  return {
    temp: Math.round(data.main.temp),
    feels_like: Math.round(data.main.feels_like),
    pressure: data.main.pressure,
    humidity: data.main.humidity,
    wind_speed: data.wind.speed,
    description: data.weather[0].description,
    city: data.name,
    icon: data.weather[0].icon,
  };
};

export const fetchForecast = async (city: string): Promise<ForecastDay[]> => {
  const response = await fetch(`${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=ru`);
  if (!response.ok) throw new Error('Failed to fetch forecast');
  const data = await response.json();

  const dailyData: Record<string, any[]> = {};
  
  data.list.forEach((item: any) => {
    const date = item.dt_txt.split(' ')[0];
    if (!dailyData[date]) dailyData[date] = [];
    dailyData[date].push(item);
  });

  return Object.keys(dailyData).slice(0, 5).map((date) => {
    const dayItems = dailyData[date];
    const dayTemp = Math.round(Math.max(...dayItems.map(i => i.main.temp_max)));
    const nightTemp = Math.round(Math.min(...dayItems.map(i => i.main.temp_min)));
    const icon = dayItems[Math.floor(dayItems.length / 2)].weather[0].icon;
    const condition = dayItems[Math.floor(dayItems.length / 2)].weather[0].description;
    
    const dateObj = new Date(date);
    const dayName = dateObj.toLocaleDateString('ru-RU', { weekday: 'short' });
    const formattedDate = dateObj.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });

    return {
      date: formattedDate,
      day: dayName.charAt(0).toUpperCase() + dayName.slice(1),
      icon,
      dayTemp,
      nightTemp,
      condition: condition.charAt(0).toUpperCase() + condition.slice(1),
    };
  });
};
