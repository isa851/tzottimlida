import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchCurrentWeather, fetchForecast } from '../api/weatherService';
import type { CurrentWeather, ForecastDay } from '../api/weatherService';

import clear from "../images/image/clear.svg";
import cloudy from "../images/image/cloudy.svg";
import rain from "../images/image/rain.svg";
import overcast from "../images/image/overcast.svg";

type Theme = 'light' | 'dark';

interface WeatherContextType {
  city: string;
  theme: Theme;
  weather: CurrentWeather | null;
  forecast: ForecastDay[] | null;
  loading: boolean;
  error: string | null;
  setCity: (city: string) => void;
  toggleTheme: () => void;
  getIconPath: (iconCode: string) => string;
}

const WeatherContext = createContext<WeatherContextType | undefined>(undefined);

export const WeatherProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [city, setCity] = useState('Osh');
  const [theme, setTheme] = useState<Theme>('dark');
  const [weather, setWeather] = useState<CurrentWeather | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getIconPath = (iconCode: string) => {
    if (iconCode.startsWith('01')) return clear;
    if (iconCode.startsWith('02') || iconCode.startsWith('03')) return cloudy;
    if (iconCode.startsWith('04') || iconCode.startsWith('50')) return overcast;
    if (iconCode.startsWith('09') || iconCode.startsWith('11')) return rain;
    if (iconCode.startsWith('10')) return rain; 
    return cloudy; 
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [currentWeather, forecastData] = await Promise.all([
          fetchCurrentWeather(city),
          fetchForecast(city)
        ]);
        setWeather(currentWeather);
        setForecast(forecastData);
      } catch (err: any) {
        setError(err.message || 'Error loading data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [city]);

  return (
    <WeatherContext.Provider 
      value={{ 
        city, 
        theme, 
        weather, 
        forecast, 
        loading, 
        error, 
        setCity, 
        toggleTheme,
        getIconPath
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
};

export const useWeather = () => {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error('useWeather must be used within a WeatherProvider');
  }
  return context;
};
