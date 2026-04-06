import { FiArrowUp, FiArrowDown, FiTrendingUp, FiCreditCard, FiDollarSign, FiActivity } from "react-icons/fi"

const SummaryCard = ({ title, value, type }) => {
  
  
  const getConfig = () => {
    const t = title.toLowerCase()
    if (t.includes("total balance") || t.includes("balance")) {
      return {
        icon: <FiDollarSign />,
        color: "indigo",
        trend: "+5.2%",
        trendUp: true,
        bg: "bg-indigo-50 text-indigo-600"
      }
    }
    if (t.includes("income")) {
      return {
        icon: <FiArrowDown />,
        color: "emerald",
        trend: "+12.4%",
        trendUp: true,
        bg: "bg-emerald-50 text-emerald-600"
      }
    }
    if (t.includes("expense")) {
      return {
        icon: <FiArrowUp />,
        color: "rose",
        trend: "-2.1%",
        trendUp: false,
        bg: "bg-rose-50 text-rose-600"
      }
    }
    return {
      icon: <FiActivity />,
      color: "blue",
      trend: "+0.0%",
      trendUp: true,
      bg: "bg-blue-50 text-blue-600"
    }
  }

  const config = getConfig()

  return (
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group cursor-default overflow-hidden relative">
      
      
      <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-5 group-hover:scale-150 transition-transform duration-700 ${config.bg}`}></div>

      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-2xl ${config.bg} border border-white shadow-sm`}>
          <span className="text-xl">
             {config.icon}
          </span>
        </div>

        
        <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full ${config.trendUp ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
           {config.trendUp ? <FiTrendingUp /> : <FiArrowUp className="rotate-45" />}
           {config.trend}
        </div>
      </div>

      <div className="space-y-1">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest leading-none">
          {title}
        </h3>
        <p className="text-3xl font-black text-gray-800 tracking-tight">
          ₹{value.toLocaleString()}
        </p>
      </div>

      
      <div className="mt-5 w-full h-[3px] bg-gray-50 rounded-full overflow-hidden">
         <div 
           className={`h-full transition-all duration-1000 w-[70%] ${
             config.color === 'indigo' ? 'bg-indigo-500' : 
             config.color === 'emerald' ? 'bg-emerald-500' : 'bg-rose-500'
           }`}
         ></div>
      </div>

    </div>
  )
}

export default SummaryCard
