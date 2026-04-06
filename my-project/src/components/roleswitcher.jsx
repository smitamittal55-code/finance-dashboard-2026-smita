import { useContext, useState, useRef, useEffect } from "react"
import { FinanceContext } from "../context/FinanceContext"
import { FiShield, FiEye, FiChevronDown, FiCheck } from "react-icons/fi"

const RoleSwitcher = () => {
  const { role, setRole } = useContext(FinanceContext)
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)

  const roles = [
    {
      id: "Admin",
      label: "Administrator",
      desc: "Full access to edit records",
      icon: <FiShield className="text-indigo-600" />,
      color: "bg-indigo-50 border-indigo-200"
    },
    {
      id: "Viewer",
      label: "Viewer Only",
      desc: "Restricted view access",
      icon: <FiEye className="text-slate-600" />,
      color: "bg-slate-50 border-slate-200"
    }
  ]

  const currentRole = roles.find(r => r.id === role) || roles[0]

  
  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [])

  return (
    <div className="relative" ref={dropdownRef}>
      
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-3 px-3 py-1.5 rounded-xl border transition-all duration-300 ${isOpen ? 'ring-2 ring-indigo-500/20 border-indigo-400 bg-white' : 'bg-gray-50/50 border-gray-200 hover:bg-white hover:border-gray-300'}`}
      >
        <div className={`p-1.5 rounded-lg ${currentRole.color} border`}>
          {currentRole.icon}
        </div>
        <div className="hidden sm:flex flex-col items-start text-left">
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-none">Access Level</span>
          <span className="text-xs font-bold text-gray-700">{currentRole.label}</span>
        </div>
        <FiChevronDown className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      
      {isOpen && (
        <div className="absolute top-full mt-2 right-0 w-64 bg-white border border-gray-200 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in duration-200 origin-top-right">
          <div className="px-3 py-2 mb-1">
             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Select Permission Role</p>
          </div>
          <div className="space-y-1">
            {roles.map((r) => (
              <button
                key={r.id}
                onClick={() => {
                  setRole(r.id)
                  setIsOpen(false)
                }}
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 ${role === r.id ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-gray-50 text-gray-600'}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg border bg-white ${role === r.id ? 'border-indigo-200' : 'border-gray-100'}`}>
                    {r.icon}
                  </div>
                  <div className="text-left">
                    <p className={`text-sm font-bold leading-none ${role === r.id ? 'text-indigo-800' : 'text-gray-700'}`}>{r.label}</p>
                    <p className={`text-[10px] mt-1 ${role === r.id ? 'text-indigo-600' : 'text-gray-400'}`}>{r.desc}</p>
                  </div>
                </div>
                {role === r.id && <FiCheck className="text-indigo-600" />}
              </button>
            ))}
          </div>
          
          
          <div className="mt-2 pt-2 border-t border-gray-50 px-2">
             <div className="bg-gray-50 rounded-lg p-2 text-[10px] text-gray-400 text-center">
                User access is managed by organization admin.
             </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default RoleSwitcher
