import { useState } from "react"
import type { Expense } from "../types/expense"
import './style/expenseForm.css'


interface ExpenseFormProps{
    onSave:(newExpense:Omit<Expense, "id">) => void
}

export default function ExpenseForm({onSave}: ExpenseFormProps) {
    const [name, setName] = useState<string>("")
    const [amount, setAmount] = useState<number>(0)
    const [category, setCategory] = useState<Expense["category"]>("autres")
    const [date, setDate] = useState<string>("")


function handleNameChange(event:React.ChangeEvent<HTMLInputElement>){
    setName(event.target.value)
}

function handleAmountChange(event: React.ChangeEvent<HTMLInputElement>){
    setAmount(event.target.valueAsNumber)
}

function handleCategoryChange(event: React.ChangeEvent<HTMLSelectElement>){
    setCategory(event.target.value as Expense['category'])
}

function handleDateChange(event: React.ChangeEvent<HTMLInputElement>) {
    setDate(event.target.value)
}

function handleSave() {
    const newExpense:Omit<Expense, "id"> = {
                name: name,
                amount: amount,
                category: category,
                date: date
            }
            onSave(newExpense)
}


    return(
        <div className="form-container">
            <input onChange={handleNameChange} type="text" placeholder="Nom de la dépense" />
            <input onChange={handleAmountChange} type="number" placeholder="Montant en €" />
            <select onChange={handleCategoryChange} value={category} name="category">
                <option value="alimentation">alimentation</option>
                <option value="transport">transport</option>
                <option value="logement">logement</option>
                <option value="sante">sante</option>
                <option value="loisirs">loisirs</option>
                <option value="shopping">shopping</option>
                <option value="restaurants">restaurants</option>
                <option value="abonnements">abonnements</option>
                <option value="autres">autres</option>
            </select>
            <input onChange={handleDateChange} type="date" />
            <button disabled={name === "" || amount === undefined || date === ""} onClick={handleSave}>Ajouter</button>
        </div>
    )
}