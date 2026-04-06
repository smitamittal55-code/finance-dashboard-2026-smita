import { useContext, useMemo } from "react"
import { AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, ResponsiveContainer, CartesianGrid } from "recharts"
import { FinanceContext } from "../context/FinanceContext"

const COLORS = ["#6366f1", "#8b5cf6", "#ec4899", "#f43f5e", "#f59e0b", "#10b981"]

const Charts = () => {
  const { transactions } = useContext(FinanceContext)

  
  const balanceData = useMemo(() => {
    if (!transactions || transactions.length === 0) return []
    
    
    const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date))
    
    let runningBalance = 0
    return sorted.map((t) => {
      runningBalance += (t.type === "Income" ? t.amount : -t.amount)
      return {
        name: t.date,
        balance: runningBalance
      }
    })
  }, [transactions])

  
  const categoryData = useMemo(() => {
    if (!transactions || transactions.length === 0) return []

    const categories = transactions
      .filter(t => t.type === "Expense")
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount
        return acc
      }, {})

    return Object.entries(categories).map(([name, value]) => ({ name, value }))
  }, [transactions])

  if (!transactions || transactions.length === 0) {
    return (
      <div className="h-64 flex flex-col items-center justify-center bg-gray-50 rounded-3xl border border-dashed border-gray-200">
        <p className="text-gray-400 text-sm font-medium">No data available for visualization</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      
      
      <div className="bg-white p-4 rounded-2xl border border-gray-50 shadow-xs">
        <h3 className="text-sm font-bold text-gray-800 mb-6 flex items-center gap-2 px-2">
           <div className="w-1 h-3 bg-indigo-500 rounded-full"></div>
           Liquidity Trend
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={balanceData}>
            <defs>
              <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" hide />
            <YAxis hide />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            />
            <Area 
              type="monotone" 
              dataKey="balance" 
              stroke="#6366f1" 
              strokeWidth={3} 
              fillOpacity={1} 
              fill="url(#colorBalance)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      
      <div className="bg-white p-4 rounded-2xl border border-gray-50 shadow-xs">
        <h3 className="text-sm font-bold text-gray-800 mb-6 flex items-center gap-2 px-2">
           <div className="w-1 h-3 bg-pink-500 rounded-full"></div>
           Expense Source
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              stroke="none"
            >
              {categoryData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>
  )
}

export default Charts
