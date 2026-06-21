import './App.css'
import type { Expense } from './types/expense'
import { mockExpenses } from './datas/mockExpenses'
import { useEffect, useState } from 'react'
import ExpenseList from './components/ExpenseList'
import ExpenseForm from './components/ExpenseForm'
import ExpenseSummary from './components/ExpenseSummary'

const now = new Date()
const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`
const monthNames = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"]

function getLastThreeMonths() {
  return [0, 1, 2].map((offset) => {
    const date = new Date()
    date.setMonth(date.getMonth() - offset)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const monthName = monthNames[date.getMonth()]
    return {
      value: `${year}-${month}`,    // "2026-06" → utilisé pour le filtrage
      label: `${monthName} ${year}` // "Juin 2026" → affiché à l'utilisateur
    }
  })
}

const lastThreeMonths = getLastThreeMonths()


function App() {
  const stored = localStorage.getItem('expenses')
  const [expenses, setExpenses] = useState<Expense[]>(stored !== null ? JSON.parse(stored) : mockExpenses)
  const [selectedMonth, setSelectedMonth] = useState<string>(currentMonth)
  const filteredExpenses = expenses.filter((expense) => expense.date.startsWith(selectedMonth))
  
  function createExpense(newExpense: Omit<Expense, "id">) {
  const expenseWithId: Expense = {
    ...newExpense,
    id: Date.now()
  }
  setExpenses([...expenses, expenseWithId])
}

function removeExpense(id:number) {
  setExpenses(expenses.filter((expense) => expense.id !== id))
  
}


useEffect(() => {
  localStorage.setItem('expenses', JSON.stringify(expenses))
}, [expenses])

  return (
    <>
      <h1>Tableau de gestion des dépenses</h1>
      <ExpenseForm onSave={createExpense}/>
      <div className='filter-container'>
        <label>Filter par mois :</label>
      <select id='filter' value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)}>
        {
          lastThreeMonths.map((month) => (
            <option key={month.value} value={month.value}>{month.label}</option>
          ))
        }
      </select>
      </div>
      <ExpenseList expenses={filteredExpenses} remove={removeExpense}/>   
      <ExpenseSummary expenses={filteredExpenses}/> 
    </>
  )
}

export default App
