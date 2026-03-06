
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Header from '../widgets/Header'

function App() {

  return (
    <BrowserRouter>
      <main className="!max-w-300 !mx-auto !mt-[20px]">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
