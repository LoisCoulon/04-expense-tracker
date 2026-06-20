import type { Expense } from "../types/expense"
import './style/expenseItem.css'

interface ExpenseItemProps{
    expense: Expense,
    remove: (id:number) => void
}

export default function ExpenseItem({expense, remove}: ExpenseItemProps) {



    return(
    <div className="item-container">
        <p>Nom : {expense.name}</p>
        <p>Montant : {expense.amount} €</p>
        <p>Catégorie : {expense.category}</p>
        <p>Date : {expense.date}</p>
        <button onClick={()=>remove(expense.id)}>Supprimer</button>
    </div>
    )
}