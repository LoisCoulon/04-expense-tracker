import './App.css'
import type { Expense } from './types/expense'
import { mockExpenses } from './datas/mockExpenses'
import { useEffect, useState } from 'react'
import ExpenseList from './components/ExpenseList'
import ExpenseForm from './components/ExpenseForm'
import ExpenseSummary from './components/ExpenseSummary'

function App() {
  const stored = localStorage.getItem('expenses')
  const [expenses, setExpenses] = useState<Expense[]>(stored !== null ? JSON.parse(stored) : mockExpenses)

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
      <ExpenseList expenses={expenses} remove={removeExpense}/>   
      <ExpenseSummary expenses={expenses}/> 
    </>
  )
}

export default App
