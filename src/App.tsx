import './App.css'
import type { Expense } from './types/expense'
import { mockExpenses } from './datas/mockExpenses'
import { useEffect, useState } from 'react'

function App() {
  const stored = localStorage.getItem('expenses')
  const [expenses, setExpenses] = useState<Expense[]>(stored !== null ? JSON.parse(stored) : mockExpenses)

useEffect(() => {
  localStorage.setItem('expenses', JSON.stringify(expenses))
}, [expenses])

  return (
    <>
    <h1>Tableau de gestion des dépenses</h1>

    {expenses.map((expense) => (
      <div>
        <p>Nom : {expense.name}</p>
        <p>Montant de {expense.amount} €</p>
        <p>Catégorie : {expense.category}</p>
        <p>Date : {expense.date}</p>
      </div>
    ))}
     
    </>
  )
}

export default App
