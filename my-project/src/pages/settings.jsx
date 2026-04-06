import React, { useState, useEffect } from "react"
import { FiUser, FiSliders, FiShield, FiLogOut, FiRefreshCw, FiCamera, FiCheckCircle, FiBell, FiMoon, FiGlobe } from "react-icons/fi"
import Sidebar from "../components/Sidebar"
import Header from "../components/Header"

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile")
  const [showToast, setShowToast] = useState(false)
  
  const [user, setUser] = useState({
    name: "Smita Kumari",
    email: "smita.k@example.com",
    phone: "+91 98765 43210",
    city: "New Delhi",
    bio: "Financial enthusiast and crypto investor. Managing wealth with flow."
  })

  const [darkMode, setDarkMode] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [currency, setCurrency] = useState("INR")
  const [language, setLanguage] = useState("English")
  const [image, setImage] = useState(null)

  
  useEffect(() => {
    const saved = localStorage.getItem("app_settings")
    if (saved) {
      const data = JSON.parse(saved)
      if (data.user) setUser(data.user)
      setDarkMode(data.darkMode)
      setCurrency(data.currency)
      setLanguage(data.language)
    }
  }, [])

  
  const handleSave = () => {
    const data = { user, darkMode, currency, language }
    localStorage.setItem("app_settings", JSON.stringify(data))
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const handleImage = (e) => {
    const file = e.target.files[0]
    if (file) setImage(URL.createObjectURL(file))
  }

  const tabs = [
    { id: "profile", label: "My Profile", icon: <FiUser /> },
    { id: "preferences", label: "Preferences", icon: <FiSliders /> },
    { id: "security", label: "Security & Safety", icon: <FiShield /> }
  ]

  return (
    <div className="flex min-h-screen bg-gray-50/50">
      <Sidebar />
      
      <div className="lg:ml-64 w-full flex flex-col min-w-0">
        <Header />

        <main className="p-8 max-w-5xl mx-auto w-full relative">
          
          
          {showToast && (
            <div className="fixed top-8 right-8 z-50 animate-bounce">
              <div className="bg-emerald-600 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-500/20 backdrop-blur-md">
                <FiCheckCircle className="text-xl" />
                <span className="font-bold text-sm">Settings Updated Successfully!</span>
              </div>
            </div>
          )}

          <div className="mb-10">
            <h1 className="text-3xl font-black text-gray-800 tracking-tight">Account Settings</h1>
            <p className="text-sm text-gray-400 font-medium">Manage your personal profile and application preferences</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            
            <div className="lg:col-span-1 space-y-1">
               {tabs.map(tab => (
                 <button
                   key={tab.id}
                   onClick={() => setActiveTab(tab.id)}
                   className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-bold text-sm ${
                     activeTab === tab.id 
                       ? 'bg-white text-indigo-600 shadow-sm border border-gray-100 ring-4 ring-indigo-50/50' 
                       : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100/50'
                   }`}
                 >
                   {tab.icon} {tab.label}
                 </button>
               ))}
               
               <div className="pt-8 mt-8 border-t border-gray-100">
                  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-rose-500 hover:bg-rose-50 transition-all font-bold text-sm">
                     <FiLogOut /> Sign Out
                  </button>
               </div>
            </div>

            
            <div className="lg:col-span-3">
               
               
               {activeTab === "profile" && (
                 <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                       <div className="relative group">
                          <div className="w-32 h-32 rounded-[2.5rem] bg-indigo-50 border-4 border-white shadow-xl overflow-hidden flex items-center justify-center text-indigo-600 text-4xl">
                            {image ? <img src={image} className="w-full h-full object-cover" /> : <FiUser />}
                          </div>
                          <label className="absolute -bottom-2 -right-2 p-2.5 bg-indigo-600 text-white rounded-2xl border-4 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform">
                             <FiCamera />
                             <input type="file" className="hidden" onChange={handleImage} />
                          </label>
                       </div>
                       <div className="flex-1 space-y-1 text-center md:text-left">
                          <h2 className="text-2xl font-black text-gray-800">{user.name}</h2>
                          <p className="text-sm font-medium text-gray-400 uppercase tracking-widest">{user.city} • Regular Account</p>
                       </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                       <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                          <input 
                            value={user.name} 
                            onChange={(e) => setUser({...user, name: e.target.value})}
                            className="w-full px-4 py-3 bg-gray-50/50 border border-transparent rounded-2xl text-sm focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all" 
                          />
                       </div>
                       <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Email ID</label>
                          <input 
                            value={user.email} 
                            onChange={(e) => setUser({...user, email: e.target.value})}
                            className="w-full px-4 py-3 bg-gray-50/50 border border-transparent rounded-2xl text-sm focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all" 
                          />
                       </div>
                       <div className="space-y-1.5 lg:col-span-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Short Bio</label>
                          <textarea 
                            rows="3"
                            value={user.bio} 
                            onChange={(e) => setUser({...user, bio: e.target.value})}
                            className="w-full px-4 py-3 bg-gray-50/50 border border-transparent rounded-2xl text-sm focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all resize-none" 
                          />
                       </div>
                    </div>
                    
                    <button 
                      onClick={handleSave}
                      className="w-full py-4 bg-gray-900 border-2 border-gray-900 hover:bg-black text-white rounded-2xl text-sm font-bold shadow-xl shadow-gray-200 transition-all active:scale-95"
                    >
                      Commit Profile Changes
                    </button>
                 </div>
               )}

               
               {activeTab === "preferences" && (
                 <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm p-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="flex items-center justify-between p-4 bg-gray-50/50 rounded-2xl">
                       <div className="flex items-center gap-4">
                          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><FiMoon /></div>
                          <div>
                             <p className="text-sm font-bold text-gray-800">Advanced Dark Mode</p>
                             <p className="text-[10px] font-medium text-gray-400">Optimize UI for nighttime analysis</p>
                          </div>
                       </div>
                       <button 
                         onClick={() => setDarkMode(!darkMode)}
                         className={`w-12 h-6 rounded-full relative transition-colors ${darkMode ? 'bg-indigo-600' : 'bg-gray-200'}`}
                       >
                         <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${darkMode ? 'left-7' : 'left-1'}`}></div>
                       </button>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50/50 rounded-2xl">
                       <div className="flex items-center gap-4">
                          <div className="p-3 bg-rose-50 text-rose-600 rounded-xl"><FiBell /></div>
                          <div>
                             <p className="text-sm font-bold text-gray-800">Smart Notifications</p>
                             <p className="text-[10px] font-medium text-gray-400">Get alerts on overspending or patterns</p>
                          </div>
                       </div>
                       <button 
                         onClick={() => setNotifications(!notifications)}
                         className={`w-12 h-6 rounded-full relative transition-colors ${notifications ? 'bg-rose-600' : 'bg-gray-200'}`}
                       >
                         <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${notifications ? 'left-7' : 'left-1'}`}></div>
                       </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1"><FiGlobe className="inline mr-1" /> Language</label>
                          <select 
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50/50 border border-transparent rounded-2xl text-sm focus:bg-white focus:border-indigo-500 outline-none transition-all"
                          >
                             <option>English</option>
                             <option>Hindi (Beta)</option>
                          </select>
                       </div>
                       <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Reporting Currency</label>
                          <select 
                            value={currency}
                            onChange={(e) => setCurrency(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50/50 border border-transparent rounded-2xl text-sm focus:bg-white focus:border-indigo-500 outline-none transition-all"
                          >
                             <option>INR (₹)</option>
                             <option>USD ($)</option>
                             <option>EUR (€)</option>
                          </select>
                       </div>
                    </div>
                    
                    <button 
                      onClick={handleSave}
                      className="w-full py-4 mt-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-sm font-bold shadow-xl shadow-indigo-100 transition-all active:scale-95"
                    >
                      Update Preferences
                    </button>
                 </div>
               )}

            
               {activeTab === "security" && (
                 <div className="bg-white rounded-[32px] border border-rose-100 shadow-sm p-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div>
                       <h2 className="text-lg font-bold text-rose-600">Danger Zone</h2>
                       <p className="text-xs text-gray-400 font-medium">Irreversible actions regarding your financial data</p>
                    </div>

                    <div className="p-4 rounded-2xl bg-rose-50 border border-rose-100 space-y-4">
                       <div className="flex items-center justify-between">
                          <div>
                             <p className="text-sm font-bold text-gray-800">Clear Cloud Storage</p>
                             <p className="text-[10px] font-medium text-gray-500">Wipes all cached transactions from this device</p>
                          </div>
                          <button 
                            onClick={() => { if(window.confirm("Delete all data?")) localStorage.clear(); }}
                            className="px-4 py-2 bg-white text-rose-600 border border-rose-200 rounded-xl text-[10px] font-black uppercase tracking-wider hover:bg-rose-600 hover:text-white transition-all shadow-sm"
                          >
                             PURGE DATA
                          </button>
                       </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-4">
                       <div className="flex items-center justify-between">
                          <div>
                             <p className="text-sm font-bold text-gray-800">Request Data Export</p>
                             <p className="text-[10px] font-medium text-gray-500">Get a CSV of all your ledger records</p>
                          </div>
                          <button className="px-4 py-2 bg-gray-900 text-white rounded-xl text-[10px] font-black uppercase tracking-wider hover:bg-black transition-all">
                             EXPORT JSON
                          </button>
                       </div>
                    </div>
                 </div>
               )}

            </div>
          </div>

        </main>
      </div>
    </div>
  )
}

export default Settings
