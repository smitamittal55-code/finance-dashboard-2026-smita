import React, { useState, useContext } from "react"
import { FinanceContext } from "../context/FinanceContext"
import { FiPlus, FiTrash2, FiTag, FiDollarSign, FiType, FiFilter, FiActivity } from "react-icons/fi"
import Sidebar from "../components/Sidebar"
import Header from "../components/Header"
import TransactionTable from "../components/TransactionTable"

const Transactions = () => {
  const { filteredTransactions, stats, addTransaction, deleteTransaction, isAdmin } = useContext(FinanceContext)
  
  
  const [formData, setFormData] = useState({
    category: "",
    amount: "",
    type: "Expense",
    date: new Date().toISOString().split('T')[0]
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.category || !formData.amount) return alert("Please fill all fields")
    
    addTransaction({
      ...formData,
      amount: parseFloat(formData.amount)
    })
    
    setFormData({ ...formData, category: "", amount: "" })
  }

  return (
    <div className="flex min-h-screen bg-gray-50/50">
      <Sidebar />
      
      <div className="lg:ml-64 w-full flex flex-col min-w-0">
        <Header />

        <main className="p-8 space-y-8 max-w-7xl mx-auto w-full">
          
          
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-black text-gray-800 tracking-tight">Transaction Manager</h1>
              <p className="text-sm text-gray-400 font-medium">Record and manage your income and expenses</p>
            </div>
            
            <div className="bg-white px-4 py-2 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3">
               <div className="text-right">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Available Balance</p>
                  <p className="text-lg font-black text-indigo-600">₹{stats.balance.toLocaleString()}</p>
               </div>
               <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100">
                  <FiActivity />
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            
            <div className="lg:col-span-1 sticky top-28">
               <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
                  <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                     <FiPlus className="text-indigo-600" /> New Transaction
                  </h2>

                  {!isAdmin ? (
                    <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 text-amber-700 text-xs font-medium leading-relaxed">
                       ⚠️ You are in **Viewer Mode**. Only Administrators can record new transactions.
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Category</label>
                        <div className="relative group">
                           <FiTag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                           <input
                             type="text"
                             placeholder="e.g. Groceries, Rent..."
                             className="w-full pl-10 pr-4 py-3 bg-gray-50/50 border border-transparent rounded-2xl text-sm focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all"
                             value={formData.category}
                             onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                           />
                        </div>
                      </div>

                      
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Amount (₹)</label>
                        <div className="relative group">
                           <FiDollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                           <input
                             type="number"
                             placeholder="0.00"
                             className="w-full pl-10 pr-4 py-3 bg-gray-50/50 border border-transparent rounded-2xl text-sm focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all"
                             value={formData.amount}
                             onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                           />
                        </div>
                      </div>

                      
                      <div className="grid grid-cols-2 gap-2">
                        {["Income", "Expense"].map((t) => (
                           <button
                             key={t}
                             type="button"
                             onClick={() => setFormData({ ...formData, type: t })}
                             className={`py-2.5 rounded-xl text-xs font-bold transition-all border ${
                               formData.type === t 
                                 ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100' 
                                 : 'bg-white border-gray-100 text-gray-400 hover:border-gray-200'
                             }`}
                           >
                             {t}
                           </button>
                        ))}
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 bg-gray-900 hover:bg-black text-white rounded-2xl text-sm font-bold shadow-xl shadow-gray-200 transition-all active:scale-95"
                      >
                        Push to Ledger
                      </button>
                    </form>
                  )}
               </div>
            </div>

            
            <div className="lg:col-span-2 space-y-4">
               
               <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm font-bold text-gray-600">
                     <span className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div> {stats.income.toLocaleString()} In
                     </span>
                     <span className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-rose-500"></div> {stats.expenses.toLocaleString()} Out
                     </span>
                  </div>
                  <div className="text-[10px] font-black text-gray-300 uppercase tracking-widest hidden sm:block">
                     Transaction History Grid
                  </div>
               </div>

               
               <TransactionTable />
            </div>

          </div>

        </main>
      </div>
    </div>
  )
}

export default Transactions
