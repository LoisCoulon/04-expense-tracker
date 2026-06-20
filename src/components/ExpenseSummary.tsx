import { useMemo } from "react"
import type { Expense, ExpenseCategory } from "../types/expense"

interface ExpenseSummaryProps{
    expenses: Expense[],
}

export default function ExpenseSummary({expenses}:ExpenseSummaryProps) {

    const results = useMemo(() =>{
        const totals = expenses.reduce((acc, expense) => {
        acc[expense.category] = (acc[expense.category] ?? 0) + expense.amount
            return acc
        }, {} as Record<ExpenseCategory, number>)

        return totals
    }, [expenses])

    const totalAmount = useMemo(() => {
        return expenses.reduce((acc, expense) => {
            return (acc+expense.amount)
        }, 0)
    }, [expenses])

    return(
        <div className="summary-container">
            <h2>Total des dépenses par catégorie</h2>
            {
                Object.entries(results).map(([category, total]) => (
                    <p key={category}>{category} : {total} €</p>
                ))
            }
            <p>Montant total des dépenses : {totalAmount} €</p>

        </div>
    )
}