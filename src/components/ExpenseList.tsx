import type { Expense } from "../types/expense"
import ExpenseItem from "./ExpenseItem"

interface ExpenseListProps{
    expenses: Expense[],
    remove: (id:number) => void
}

export default function ExpenseList({expenses, remove}: ExpenseListProps) {



    return(
        <>
            {expenses.map((expense) => (
                <ExpenseItem key={expense.id} expense={expense} remove={remove}/>
            ))}
        </>
    )
}