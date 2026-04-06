import React, { useState, useContext, useMemo } from "react"
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar
} from "recharts"
import { FinanceContext } from "../context/FinanceContext"
import { FiTrendingUp, FiTrendingDown, FiPieChart, FiBarChart2, FiCalendar, FiArrowUpRight } from "react-icons/fi"
import Sidebar from "../components/Sidebar"
import Header from "../components/Header"

const Analytics = () => {
  const { transactions, stats } = useContext(FinanceContext)
  const [range, setRange] = useState("30") // Days

  // --- Process Date for Line Chart ---
  const chartData = useMemo(() => {
    // Group transactions by date for the last X days
    const grouped = transactions.reduce((acc, t) => {
      acc[t.date] = acc[t.date] || { name: t.date, income: 0, expense: 0 }
      if (t.type === "Income") acc[t.date].income += t.amount
      else acc[t.date].expense += t.amount
      return acc
    }, {})

    return Object.values(grouped).sort((a, b) => new Date(a.date) - new Date(b.date)).slice(-10)
  }, [transactions, range])

  
  const categoryData = useMemo(() => {
    const categories = transactions
      .filter(t => t.type === "Expense")
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount
        return acc
      }, {})
    
    return Object.entries(categories)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
  }, [transactions])

  const COLORS = ["#6366f1", "#8b5cf6", "#ec4899", "#f43f5e", "#f59e0b", "#10b981"]

  return (
    <div className="flex min-h-screen bg-gray-50/50">
      <Sidebar />
      
      <div className="lg:ml-64 w-full flex flex-col min-w-0">
        <Header />

        <main className="p-8 space-y-8">
          
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div>
               <h1 className="text-3xl font-black text-gray-800 tracking-tight">Financial Analytics</h1>
               <p className="text-sm text-gray-400 font-medium">Deep dive into your spending and income patterns</p>
             </div>
             
             <div className="flex bg-white p-1 rounded-xl border border-gray-100 shadow-sm">
                {["7", "14", "30", "90"].map((r) => (
                  <button
                    key={r}
                    onClick={() => setRange(r)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${range === r ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    {r} Days
                  </button>
                ))}
             </div>
          </div>

          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between group overflow-hidden relative">
               <div className="absolute inset-0 bg-linear-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div>
                 <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Savings Efficiency</p>
                 <h3 className="text-2xl font-black text-gray-800 mt-1">
                   {stats.income > 0 ? ((stats.balance / stats.income) * 100).toFixed(1) : 0}%
                 </h3>
               </div>
               <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl border border-indigo-100">
                  <FiTrendingUp className="text-xl" />
               </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between group overflow-hidden relative">
               <div className="absolute inset-0 bg-linear-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Avg Transaction</p>
                  <h3 className="text-2xl font-black text-gray-800 mt-1">₹{(stats.expenses / (stats.transactionCount || 1)).toFixed(0)}</h3>
               </div>
               <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100">
                  <FiArrowUpRight className="text-xl" />
               </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between group overflow-hidden relative">
               <div className="absolute inset-0 bg-linear-to-br from-rose-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Reports</p>
                  <h3 className="text-2xl font-black text-gray-800 mt-1">{stats.transactionCount}</h3>
               </div>
               <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl border border-rose-100">
                  <FiBarChart2 className="text-xl" />
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            
            <div className="lg:col-span-2 bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
               <div className="flex items-center justify-between mb-8">
                 <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    <FiTrendingUp className="text-indigo-600" /> Income vs Expenses
                 </h2>
               </div>
               <div className="h-[350px] w-full">
                 <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={chartData}>
                     <defs>
                       <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                         <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                       </linearGradient>
                       <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1}/>
                         <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                       </linearGradient>
                     </defs>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                     <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} dy={10} />
                     <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                     <Tooltip 
                        contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px'}}
                     />
                     <Area type="monotone" dataKey="income" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
                     <Area type="monotone" dataKey="expense" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorExpense)" />
                   </AreaChart>
                 </ResponsiveContainer>
               </div>
            </div>

            
            <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm flex flex-col">
               <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6">
                  <FiPieChart className="text-pink-600" /> Spending Mix
               </h2>
               <div className="h-[200px] w-full mb-8">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
               </div>
               
               
               <div className="space-y-4 flex-1 overflow-y-auto custom-scrollbar">
                  {categoryData.map((cat, idx) => (
                    <div key={idx} className="flex flex-col gap-1.5">
                       <div className="flex justify-between text-xs font-bold">
                          <span className="text-gray-600 flex items-center gap-2">
                             <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[idx % COLORS.length]}}></div>
                             {cat.name}
                          </span>
                          <span className="text-gray-400">₹{cat.value.toLocaleString()}</span>
                       </div>
                       <div className="w-full h-1.5 bg-gray-50 rounded-full overflow-hidden">
                          <div 
                            className="h-full rounded-full transition-all duration-1000" 
                            style={{
                              width: `${(cat.value / (stats.expenses || 1)) * 100}%`,
                              backgroundColor: COLORS[idx % COLORS.length]
                            }}
                          ></div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  )
}

export default Analytics