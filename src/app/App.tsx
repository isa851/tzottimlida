import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Header from '../widgets/Header'
import { WeatherProvider, useWeather } from '../shared/context/WeatherContext'

function AppContent() {
  const { theme } = useWeather();
  
  return (
    <div className={`${theme === 'dark' ? 'dark bg-[#2E3035]' : 'light bg-white'} min-h-screen transition-colors duration-300`}>
      <BrowserRouter>
        <main className="!max-w-[1200px] !mx-auto !pt-[20px] !px-4">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  )
}

function App() {
  return (
    <WeatherProvider>
      <AppContent />
    </WeatherProvider>
  )
}

export default App
