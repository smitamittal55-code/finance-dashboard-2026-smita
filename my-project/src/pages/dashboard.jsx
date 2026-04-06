import { useContext } from "react"
import { FinanceContext } from "../context/FinanceContext"
import SummaryCard from "../components/SummaryCard"
import TransactionTable from "../components/TransactionTable"
import Charts from "../components/Charts"
import Insights from "../components/Insights"
import Header from "../components/Header"
import Sidebar from "../components/Sidebar"

const Dashboard = () => {
  const { stats, role } = useContext(FinanceContext)

  return (
    <div className="flex min-h-screen bg-gray-50/50">
      <Sidebar />

      <div className="lg:ml-64 w-full flex flex-col min-w-0">
        <Header />

        <main className="p-8 space-y-8">

        
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-gray-800 tracking-tight">Main Hub Overview</h1>
              <p className="text-sm text-gray-400 font-medium">Reporting as <span className="text-indigo-600 font-bold">{role}</span>. Here's what's happening today.</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Last Data Sync</p>
                <p className="text-xs font-bold text-gray-800">Just Now</p>
              </div>
              <div className="w-1.5 h-8 bg-indigo-500 rounded-full"></div>
            </div>
          </div>

          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SummaryCard
              title="Total Cash Balance"
              value={stats.balance}
            />
            <SummaryCard
              title="Total Income Flow"
              value={stats.income}
            />
            <SummaryCard
              title="Total Outgoing Focus"
              value={stats.expenses}
            />
          </div>

        
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">

            
            <div className="space-y-8 lg:col-span-1">
              <div className="bg-white p-2 md:p-6 rounded-4xl border border-gray-100 shadow-sm relative overflow-hidden">
                <div className="flex items-center justify-between mb-6 px-2">
                  <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">Trend Analysis</h3>
                </div>
                <Charts />
              </div>

              <h3 className="font-black tracking-tight uppercase text-xs text-gray-400 px-2">Recent Operations</h3>
              <TransactionTable />
            </div>

            
            <div className="space-y-8">
              <div className="bg-linear-to-br from-indigo-900 via-indigo-950 to-black p-8 rounded-4xl text-white shadow-2xl relative overflow-hidden">
                
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full"></div>
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-2">Smart Strategy Insights</h3>
                  <p className="text-indigo-200/60 text-xs mb-8 leading-relaxed">Deriving actual financial recommendations based on your current ledger activity.</p>
                  <Insights />
                </div>
              </div>

              
              <div className="bg-white p-8 rounded-4xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Financial Health Score</h3>
                <div className="flex items-end gap-2">
                  <span className="text-5xl font-black text-indigo-600">84</span>
                  <span className="text-sm font-bold text-gray-400 mb-2">/ 100</span>
                  <span className="ml-auto text-emerald-500 text-xs font-bold bg-emerald-50 px-2.5 py-1 rounded-full">+4 pts improvement</span>
                </div>
                <p className="text-xs text-gray-400 mt-4 leading-relaxed">Your credit health and savings ratio have improved significantly over the last 14 days.</p>
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  )
}

export default Dashboard
