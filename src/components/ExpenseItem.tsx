import type { Expense } from "../types/expense"
import './style/expenseItem.css'

interface ExpenseItemProps{
    expense: Expense,
    remove: (id:number) => void
}

export default function ExpenseItem({expense, remove}: ExpenseItemProps) {

    const [year,month,day] = expense.date.split("-")
    const formated = `${day}/${month}/${year}`


    return(
    <div className="item-container">
        <p>Nom : {expense.name}</p>
        <p>Montant : {expense.amount} €</p>
        <p>Catégorie : {expense.category}</p>
        <p>Date : {formated}</p>
        <button onClick={()=>remove(expense.id)}>Supprimer</button>
    </div>
    )
}