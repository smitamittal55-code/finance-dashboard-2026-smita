import { createContext, useState, useEffect, useMemo, useCallback } from "react"
import transactionsData from "../data/transactions"

export const FinanceContext = createContext()

export const FinanceProvider = ({ children }) => {
  
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions")
    return saved ? JSON.parse(saved) : transactionsData
  })

  const [isSidebarOpen, setSidebarOpen] = useState(false)
  const toggleSidebar = () => setSidebarOpen(prev => !prev)

  
  const [role, setRole] = useState("Viewer")
  const [filter, setFilter] = useState("All")
  const [search, setSearch] = useState("")

  
  const isAdmin = role === "Admin"

  
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions))
  }, [transactions])

  
  const stats = useMemo(() => {
    const income = transactions
      .filter(t => t.type === "Income")
      .reduce((sum, t) => sum + t.amount, 0)
    
    const expenses = transactions
      .filter(t => t.type === "Expense")
      .reduce((sum, t) => sum + t.amount, 0)

    const balance = income - expenses
    const transactionCount = transactions.length

    return { income, expenses, balance, transactionCount }
  }, [transactions])

  
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(t => filter === "All" || t.type === filter)
      .filter(t => 
        t.category.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [transactions, filter, search])

  
  const addTransaction = useCallback((transaction) => {
    setTransactions(prev => [...prev, { ...transaction, id: Date.now() }])
  }, [])

  const deleteTransaction = useCallback((id) => {
    setTransactions(prev => prev.filter(t => t.id !== id))
  }, [])

  const updateTransaction = useCallback((id, data) => {
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...data } : t))
  }, [])

  const clearAllTransactions = useCallback(() => {
    if (window.confirm("Are you sure you want to clear all data?")) {
      setTransactions([])
    }
  }, [])

  return (
    <FinanceContext.Provider value={{
      
      transactions,
      filteredTransactions,
      stats,
      
      
      role,
      setRole,
      filter,
      setFilter,
      search,
      setSearch,
      isAdmin,
      
      
      isSidebarOpen,
      setSidebarOpen,
      toggleSidebar,
      
      
      addTransaction,
      updateTransaction,
      deleteTransaction,
      clearAllTransactions
    }}>
      {children}
    </FinanceContext.Provider>
  )
}
