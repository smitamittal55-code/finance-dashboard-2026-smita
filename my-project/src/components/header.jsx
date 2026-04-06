import { FiSearch, FiBell, FiUser, FiSettings, FiMenu } from "react-icons/fi"
import { useContext } from "react"
import { FinanceContext } from "../context/FinanceContext"
import RoleSwitcher from "./RoleSwitcher"

const Header = () => {
  const { toggleSidebar } = useContext(FinanceContext)

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-gray-200 flex flex-col justify-center h-20 px-6 sm:px-10 transition-all duration-300">
      <div className="flex items-center justify-between gap-4">
        
        
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleSidebar}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors"
          >
            <FiMenu className="text-xl" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <span className="text-white font-bold text-xl">F</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold bg-clip-text text-transparent bg-linear-to-r from-indigo-700 to-purple-600">
                FinanceFlow
              </h1>
              <span className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold leading-none">
                 Dashboard Pro
              </span>
            </div>
          </div>
        </div>

        
        <div className="flex-1 max-w-xl group hidden md:block">
          <div className="relative flex items-center w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="text-gray-400 group-hover:text-indigo-500 transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Search financials, records, or help..."
              className="block w-full pl-10 pr-12 py-2.5 bg-gray-50 border-none ring-1 ring-gray-200 rounded-2xl text-sm transition-all focus:ring-2 focus:ring-indigo-500/20 focus:bg-white placeholder:text-gray-400 text-gray-700"
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border bg-white px-1.5 font-mono text-[10px] font-medium text-gray-500 opacity-100">
                <span className="text-xs">⌘</span>K
              </kbd>
            </div>
          </div>
        </div>

        
        <div className="flex items-center gap-2 sm:gap-4">
          
          <div className="hidden lg:block mr-2 scale-90 origin-right">
             <RoleSwitcher />
          </div>

          <button className="relative p-2.5 hover:bg-gray-100 rounded-xl text-gray-600 hover:text-indigo-600 transition-all duration-200">
            <FiBell className="text-xl" />
            <span className="absolute top-2.5 right-2.5 block h-2.5 w-2.5 rounded-full bg-rose-500 border-2 border-white ring-1 ring-rose-300"></span>
          </button>

          <button className="hidden sm:flex p-2.5 hover:bg-gray-100 rounded-xl text-gray-600 hover:text-indigo-600 transition-all duration-200">
            <FiSettings className="text-xl" />
          </button>

          
          <div className="flex items-center gap-3 pl-2 sm:pl-4 border-l border-gray-100 cursor-pointer group">
            <div className="hidden xl:flex flex-col items-end">
              <span className="text-sm font-semibold text-gray-700 group-hover:text-indigo-600 transition-colors">Smita Das</span>
              <span className="text-[11px] text-gray-400 font-medium">Premium Member</span>
            </div>
            <div className="relative group">
               <div className="w-10 h-10 rounded-full bg-linear-to-tr from-indigo-500 via-purple-500 to-pink-500 p-[2px] transition-transform duration-300 group-hover:scale-110">
                 <div className="w-full h-full rounded-full bg-white p-0.5">
                   <div className="w-full h-full rounded-full bg-gray-100 flex items-center justify-center text-indigo-600">
                     <FiUser className="text-lg" />
                   </div>
                 </div>
               </div>
               <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
            </div>
          </div>

        </div>
      </div>
    </header>
  )
}

export default Header
