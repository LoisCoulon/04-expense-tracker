import type { Expense } from "../types/expense"
import ExpenseItem from "./ExpenseItem"
import "./style/expenseList.css"

interface ExpenseListProps{
    expenses: Expense[],
    remove: (id:number) => void
}

export default function ExpenseList({expenses, remove}: ExpenseListProps) {



    return(
        <div className="list-container">
            {expenses.map((expense) => (
                <ExpenseItem key={expense.id} expense={expense} remove={remove}/>
            ))}
        </div>
    )
}