import { useContext, useState, useMemo } from "react"
import { FinanceContext } from "../context/FinanceContext"
import { FiSearch, FiFilter, FiArrowUpRight, FiArrowDownLeft, FiMoreVertical, FiCalendar, FiClock } from "react-icons/fi"

const TransactionTable = () => {
  const { transactions, filter, setFilter, search, setSearch } = useContext(FinanceContext)
  const [sort, setSort] = useState("date")

  
  const getCategoryIcon = (category) => {
    const cat = category.toLowerCase()
    if (cat.includes("food")) return "🍕"
    if (cat.includes("salary") || cat.includes("income")) return "💰"
    if (cat.includes("transport") || cat.includes("cab")) return "🚗"
    if (cat.includes("rent") || cat.includes("home")) return "🏠"
    if (cat.includes("shop")) return "🛍️"
    return "📦"
  }

  const filtered = useMemo(() => {
    return transactions
      .filter(t => filter === "All" || t.type === filter)
      .filter(t => t.category.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => {
        if (sort === "amount") return b.amount - a.amount
        return new Date(b.date) - new Date(a.date)
      })
  }, [transactions, filter, search, sort])

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md">
      
      
      <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Transaction History</h2>
          <p className="text-xs text-gray-400 mt-1">Manage and track your recent financial activities</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 bg-gray-50 px-2 py-1 rounded-md">
             {filtered.length} total records
          </span>
        </div>
      </div>

      
      <div className="p-4 bg-gray-50/30 flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1 group">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
          <input
            type="text"
            placeholder="Search records by category..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2">
          <div className="relative">
             <FiFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
             <select
               className="pl-9 pr-8 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none appearance-none cursor-pointer"
               value={filter}
               onChange={(e) => setFilter(e.target.value)}
             >
               <option value="All">All Types</option>
               <option value="Income">Incomes</option>
               <option value="Expense">Expenses</option>
             </select>
          </div>

          <select
            className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none appearance-none cursor-pointer"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="date">Newest First</option>
            <option value="amount">Highest Amount</option>
          </select>
        </div>
      </div>

      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50/50">
              <th className="px-6 py-4 text-left text-[11px] font-bold text-gray-400 uppercase tracking-widest">Transaction</th>
              <th className="px-6 py-4 text-left text-[11px] font-bold text-gray-400 uppercase tracking-widest hidden sm:table-cell">Date</th>
              <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest text-right">Amount</th>
              <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest text-center">Status</th>
              <th className="px-6 py-4 text-center text-[11px] font-bold text-gray-400 uppercase tracking-widest">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map((t) => (
              <tr key={t.id} className="group hover:bg-indigo-50/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-xl group-hover:scale-110 transition-transform shadow-sm border border-white">
                       {getCategoryIcon(t.category)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-700">{t.category}</p>
                      <span className="text-[10px] text-gray-400 flex items-center gap-1 sm:hidden">
                        <FiCalendar /> {t.date}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 hidden sm:table-cell">
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-600 font-medium">{t.date}</span>
                    <span className="text-[10px] text-gray-400 flex items-center gap-1">
                       <FiClock /> 12:45 PM
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                   <p className={`text-sm font-bold ${t.type === 'Income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {t.type === 'Income' ? '+' : '-'}₹{t.amount.toLocaleString()}
                   </p>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center">
                    <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                      t.type === 'Income' 
                        ? 'bg-emerald-50 text-emerald-600' 
                        : 'bg-rose-50 text-rose-600'
                    }`}>
                      {t.type === 'Income' ? <FiArrowDownLeft /> : <FiArrowUpRight />}
                      {t.type}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                   <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg text-gray-400 hover:text-gray-600 transition-all">
                      <FiMoreVertical />
                   </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      
      {filtered.length === 0 && (
        <div className="py-20 flex flex-col items-center text-center">
           <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 border border-gray-100">
              <FiSearch className="text-gray-300 text-2xl" />
           </div>
           <h3 className="text-gray-800 font-bold">No results found</h3>
           <p className="text-sm text-gray-400 mt-1 max-w-[200px]">
              We couldn't find any transactions matching your current filters.
           </p>
           <button 
             onClick={() => { setSearch(''); setFilter('All'); }}
             className="mt-6 text-indigo-600 font-bold text-xs hover:underline"
           >
              Clear all filters
           </button>
        </div>
      )}

      
      <div className="p-4 bg-gray-50/30 border-t border-gray-50 flex justify-between items-center">
         <span className="text-[10px] text-gray-400 font-medium">Page 1 of 1</span>
         <div className="flex gap-2">
            <button className="px-3 py-1 text-[10px] font-bold bg-white border border-gray-200 rounded-md text-gray-400 cursor-not-allowed">Previous</button>
            <button className="px-3 py-1 text-[10px] font-bold bg-white border border-gray-200 rounded-md text-gray-400 cursor-not-allowed">Next</button>
         </div>
      </div>

    </div>
  )
}

export default TransactionTable
