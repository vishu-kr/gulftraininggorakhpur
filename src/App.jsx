import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Departments from "./pages/Departments"
import CivilTraining from "./pages/CivilTraining"
import MEPTraining from "./pages/MEPTraining"
import TradeDetail from "./pages/TradeDetail"
import BestCompanies from "./pages/BestCompanies"

function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/civil" element={<CivilTraining />} />
            <Route path="/mep" element={<MEPTraining />} />
            <Route path="/trade/:trade" element={<TradeDetail />} />
            <Route path="/best-companies" element={<BestCompanies />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
