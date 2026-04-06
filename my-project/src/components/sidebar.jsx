import { NavLink } from "react-router-dom"
import { FiPieChart, FiCreditCard, FiTrendingUp, FiSettings, FiLogOut, FiHelpCircle, FiChevronRight, FiGrid, FiX } from "react-icons/fi"
import { useContext } from "react"
import { FinanceContext } from "../context/FinanceContext"

const Sidebar = () => {
  const { isSidebarOpen, setSidebarOpen } = useContext(FinanceContext)

  const navItems = [
    { label: "Overview", group: "Main", icon: <FiGrid />, path: "/" },
    { label: "Dashboard", group: "Main", icon: <FiPieChart />, path: "/dashboard" },
    { label: "Transactions", group: "Account", icon: <FiCreditCard />, path: "/transactions" },
    { label: "Analytics", group: "Account", icon: <FiTrendingUp />, path: "/analytics" },
    { label: "Settings", group: "System", icon: <FiSettings />, path: "/settings" },
    { label: "Help Center", group: "System", icon: <FiHelpCircle />, path: "/help" },
  ]

  const groupedItems = navItems.reduce((acc, item) => {
    if (!acc[item.group]) acc[item.group] = []
    acc[item.group].push(item)
    return acc
  }, {})

  return (
    <>
      
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`
        w-64 h-screen bg-slate-900 text-slate-300 fixed left-0 top-0 z-50 border-r border-slate-800 flex flex-col shadow-2xl transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}>
        
        
        <div className="h-20 flex items-center justify-between px-8 border-b border-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-linear-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
              <span className="font-bold text-lg">F</span>
            </div>
            <div>
              <h2 className="text-white font-bold leading-tight tracking-tight">FinanceFlow</h2>
              <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest">Enterprise</p>
            </div>
          </div>
          
          
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 text-slate-500 hover:text-white transition-colors"
          >
            <FiX className="text-xl" />
          </button>
        </div>

        
        <div className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar">
          {Object.keys(groupedItems).map((group, idx) => (
            <div key={group} className={idx !== 0 ? "mt-8" : ""}>
              <h3 className="px-4 text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500 mb-3">
                {group}
              </h3>
              <ul className="space-y-1">
                {groupedItems[group].map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      onClick={() => setSidebarOpen(false)} 
                      className={({ isActive }) => `
                        group flex items-center justify-between px-4 py-2.5 rounded-xl transition-all duration-200
                        ${isActive 
                          ? "bg-indigo-600/10 text-indigo-400 font-semibold" 
                          : "hover:bg-slate-800 hover:text-white"
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`text-lg transition-colors duration-200 group-hover:scale-110`}>
                          {item.icon}
                        </span>
                        <span className="text-sm">{item.label}</span>
                      </div>
                      <FiChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        
        <div className="px-4 mb-6 hidden sm:block font-bold">
           <div className="bg-linear-to-br from-indigo-600 to-purple-700 p-4 rounded-2xl relative overflow-hidden group cursor-pointer transition-transform duration-300 hover:scale-[1.02]">
              <div className="absolute top-0 right-0 p-1 opacity-20 group-hover:scale-125 transition-transform">
                 <FiTrendingUp className="w-12 h-12" />
              </div>
              <h4 className="text-white text-sm font-bold mb-1">Go Premium</h4>
              <p className="text-indigo-100 text-[11px] mb-3 leading-relaxed">Upgrade and unlock insights.</p>
              <button className="w-full py-1.5 bg-white/10 backdrop-blur-md rounded-lg text-white text-[11px] font-bold border border-white/20 hover:bg-white hover:text-indigo-600 transition-all">
                 Upgrade Now
              </button>
           </div>
        </div>

        
        <div className="p-4 border-t border-slate-800/50 bg-slate-900/50">
          <button className="flex items-center gap-3 w-full px-4 py-2 text-sm text-slate-400 hover:text-rose-400 hover:bg-rose-500/5 rounded-xl transition-all duration-200">
            <FiLogOut className="text-lg" />
            <span className="font-medium">Logout Session</span>
          </button>
        </div>

      </aside>
    </>
  )
}

export default Sidebar