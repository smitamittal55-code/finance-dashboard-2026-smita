import { useContext, useMemo } from "react"
import { FinanceContext } from "../context/FinanceContext"
import { FiTrendingUp, FiTrendingDown, FiPieChart, FiAlertCircle, FiCheckCircle, FiTarget, FiZap } from "react-icons/fi"

const Insights = () => {
  const { transactions } = useContext(FinanceContext)

  
  const stats = useMemo(() => {
    const income = transactions.filter(t => t.type === "Income").reduce((sum, t) => sum + t.amount, 0)
    const expenses = transactions.filter(t => t.type === "Expense").reduce((sum, t) => sum + t.amount, 0)
    const savings = income - expenses
    const savingsRate = income > 0 ? (savings / income) * 100 : 0

    
    const categories = transactions
      .filter(t => t.type === "Expense")
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount
        return acc
      }, {})

    const topCategory = Object.entries(categories).sort((a, b) => b[1] - a[1])[0] || ["None", 0]
    
    
    const avgSpend = transactions.length > 0 ? expenses / (new Set(transactions.map(t => t.date.slice(0, 7))).size || 1) : 0

    return { income, expenses, savings, savingsRate, topCategory, avgSpend }
  }, [transactions])

  const alerts = [
    {
      title: stats.savingsRate > 20 ? "Excellence" : "Notice",
      desc: stats.savingsRate > 20 ? "You've saved over 20% of your income this month. Great job!" : "Try to reduce non-essential spending to reach 20% savings.",
      icon: stats.savingsRate > 20 ? <FiCheckCircle className="text-emerald-500" /> : <FiAlertCircle className="text-amber-500" />,
      color: stats.savingsRate > 20 ? "border-emerald-100 bg-emerald-50" : "border-amber-100 bg-amber-50"
    },
    {
      title: "Top Spending",
      desc: `Your highest expense is ${stats.topCategory[0]} at ₹${stats.topCategory[1].toLocaleString()}.`,
      icon: <FiPieChart className="text-indigo-500" />,
      color: "border-indigo-100 bg-indigo-50"
    }
  ]

  return (
    <div className="space-y-6">
      
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
              <FiTarget className="text-xl" />
            </div>
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${stats.savingsRate > 20 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
              {stats.savingsRate.toFixed(1)}%
            </span>
          </div>
          <p className="text-sm text-gray-500 font-medium">Savings Rate</p>
          <h3 className="text-2xl font-bold text-gray-800">₹{stats.savings.toLocaleString()}</h3>
          <div className="mt-4 w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
             <div 
               className="h-full bg-purple-500 transition-all duration-1000" 
               style={{ width: `${Math.min(stats.savingsRate, 100)}%` }}
             ></div>
          </div>
        </div>

        
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
              <FiZap className="text-xl" />
            </div>
            <span className="text-[10px] uppercase font-bold text-gray-400">Monthly Avg</span>
          </div>
          <p className="text-sm text-gray-500 font-medium">Avg. Spending</p>
          <h3 className="text-2xl font-bold text-gray-800">₹{stats.avgSpend.toFixed(0).toLocaleString()}</h3>
          <p className="text-[10px] text-gray-400 mt-2 flex items-center gap-1">
            <FiTrendingDown className="text-emerald-500" /> 2% lower than last period
          </p>
        </div>

        
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-pink-50 text-pink-600 rounded-lg">
              <FiPieChart className="text-xl" />
            </div>
          </div>
          <p className="text-sm text-gray-500 font-medium">Top Category</p>
          <h3 className="text-xl font-bold text-gray-800 truncate">{stats.topCategory[0]}</h3>
          <p className="text-[10px] text-gray-400 mt-2">
            Consumes {( (stats.topCategory[1] / (stats.expenses || 1)) * 100 ).toFixed(1)}% of total expenses
          </p>
        </div>

        
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <FiTrendingUp className="text-xl" />
            </div>
          </div>
          <p className="text-sm text-gray-500 font-medium">Efficiency</p>
          <h3 className="text-2xl font-bold text-gray-800">High</h3>
          <p className="text-[10px] text-emerald-600 font-bold mt-2">Optimal Balance</p>
        </div>

      </div>

      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {alerts.map((alert, idx) => (
          <div key={idx} className={`p-4 rounded-2xl border ${alert.color} flex gap-4 items-start`}>
             <div className="text-2xl mt-1">
               {alert.icon}
             </div>
             <div>
               <h4 className="text-sm font-bold text-gray-800">{alert.title}</h4>
               <p className="text-xs text-gray-600 mt-1 leading-relaxed">{alert.desc}</p>
             </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Insights
