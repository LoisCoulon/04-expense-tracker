export type ExpenseCategory  ="alimentation" | "transport" | "logement" | "sante" | "loisirs" | "shopping" | "restaurants" | "abonnements" | "autres"

export interface Expense {
  id: number
  name: string
  amount: number
  category: ExpenseCategory
  date: string
}