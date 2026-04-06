import { BrowserRouter, Routes, Route } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import { FinanceProvider } from "./context/FinanceContext"
import Transactions from "./pages/Transactions"
import Analytics from "./pages/Analytics"
import Settings from "./pages/Settings"
import HelpCenter from "./pages/HelpCenter"

function App() {

  return (

    <FinanceProvider>

      <BrowserRouter>

        <div className="min-h-screen bg-gray-100">

          <Routes>

            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/help" element={<HelpCenter />} />

          </Routes>

        </div>

      </BrowserRouter>

    </FinanceProvider>

  )

}

export default App