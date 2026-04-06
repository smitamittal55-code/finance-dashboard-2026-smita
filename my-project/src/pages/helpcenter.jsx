import React, { useState } from "react"
import { FiSearch, FiBook, FiShield, FiMessageCircle, FiMail, FiChevronDown, FiHelpCircle, FiZap, FiArrowRight } from "react-icons/fi"
import Sidebar from "../components/Sidebar"
import Header from "../components/Header"

const HelpCenter = () => {
  const [activeFaq, setActiveFaq] = useState(null)

  const faqs = [
    { 
      q: "How do I add a new transaction?", 
      a: "Go to the 'Transactions' page from the sidebar and use the 'New Transaction' form on the left. Note that you must be an Administrator to record new entries."
    },
    { 
      q: "What is the Savings Efficiency score?", 
      a: "It's a ratio of your total savings (Balance) to your total income. A higher percentage means you're managing your wealth effectively!"
    },
    { 
      q: "Is my data stored securely?", 
      a: "Absolutely. We use encrypted local storage to keep your financial records on your device. We do not transmit your private financial data to our servers."
    },
    { 
      q: "How can I change my reporting currency?", 
      a: "Head over to the 'Settings' page, select the 'Preferences' tab, and choose your preferred currency (INR, USD, or EUR) from the dropdown."
    }
  ]

  const categories = [
    { title: "Dashboard Pro", icon: <FiBook className="text-indigo-600" />, count: "12 Articles" },
    { title: "Security Protocols", icon: <FiShield className="text-emerald-600" />, count: "5 Articles" },
    { title: "Data Visualization", icon: <FiZap className="text-amber-600" />, count: "8 Articles" }
  ]

  return (
    <div className="flex min-h-screen bg-gray-50/50">
      <Sidebar />
      
      <div className="lg:ml-64 w-full flex flex-col min-w-0">
        <Header />

        <main className="p-8 max-w-5xl mx-auto w-full space-y-12 animate-in fade-in duration-700">
          
          
          <div className="bg-linear-to-br from-indigo-600 via-indigo-700 to-purple-800 p-12 rounded-[40px] text-white shadow-2xl relative overflow-hidden">
             <div className="absolute -top-24 -right-24 w-80 h-80 bg-white/10 blur-[100px] rounded-full"></div>
             <div className="relative z-10 space-y-6 text-center max-w-2xl mx-auto">
                <div className="inline-flex p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 mb-4">
                   <FiHelpCircle className="text-3xl" />
                </div>
                <h1 className="text-4xl font-black tracking-tight">How can we empower your finances?</h1>
                <p className="text-indigo-100 font-medium">Search our comprehensive documentation or reach out to our support specialists.</p>
                
                <div className="relative group max-w-lg mx-auto pt-4">
                  <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                  <input 
                    type="text" 
                    placeholder="Search for articles, guides, and more..."
                    className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl text-gray-800 font-bold text-sm shadow-xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 placeholder:text-gray-400"
                  />
                </div>
             </div>
          </div>

          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all group cursor-pointer">
                 <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">
                   {cat.icon}
                 </div>
                 <h3 className="text-lg font-bold text-gray-800">{cat.title}</h3>
                 <p className="text-xs text-gray-400 font-medium mb-4">{cat.count}</p>
                 <div className="flex items-center gap-2 text-indigo-600 text-[10px] font-black uppercase tracking-widest">
                    Explore Guides <FiArrowRight />
                 </div>
              </div>
            ))}
          </div>

          
          <section className="space-y-6">
             <h2 className="text-2xl font-black text-gray-800 tracking-tight flex items-center gap-2 px-2">
                <FiBook className="text-indigo-600" /> Frequently Asked Questions
             </h2>
             <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden transition-all">
                    <button 
                      onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                      className="w-full px-8 py-5 flex items-center justify-between text-left hover:bg-gray-50/50 transition-colors"
                    >
                      <span className="font-bold text-gray-700">{faq.q}</span>
                      <FiChevronDown className={`transition-transform duration-300 ${activeFaq === idx ? 'rotate-180 text-indigo-600' : 'text-gray-400'}`} />
                    </button>
                    <div className={`transition-all duration-300 ease-in-out ${activeFaq === idx ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                       <div className="px-8 pb-6 text-sm text-gray-400 leading-relaxed font-medium">
                         {faq.a}
                       </div>
                    </div>
                  </div>
                ))}
             </div>
          </section>

          
          <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm flex flex-col md:flex-row items-center gap-8">
             <div className="flex-1 space-y-2 text-center md:text-left">
                <h3 className="text-xl font-bold text-gray-800">Still need help?</h3>
                <p className="text-sm text-gray-400 font-medium leading-relaxed">Our support masters are available 24/7 to solve your financial queries.</p>
             </div>
             <div className="flex items-center gap-4">
                <button className="px-6 py-3 bg-gray-900 text-white rounded-2xl text-xs font-bold shadow-xl shadow-gray-200 hover:bg-black transition-all flex items-center gap-2">
                   <FiMessageCircle /> Live Chat
                </button>
                <button className="px-6 py-3 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded-2xl text-xs font-bold hover:bg-indigo-100 transition-all flex items-center gap-2">
                   <FiMail /> Submit Ticket
                </button>
             </div>
          </div>

        </main>
      </div>
    </div>
  )
}

export default HelpCenter
