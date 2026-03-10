let budget = localStorage.getItem("budget") || 0
let expenses = JSON.parse(localStorage.getItem("expenses")) || []

function saveData(){

let budgetInput = document.getElementById("budgetInput").value
let expenseInput = document.getElementById("expenseInput").value

// Save budget
if(budgetInput !== ""){
budget = Number(budgetInput)
localStorage.setItem("budget", budget)
document.getElementById("budgetInput").value = ""
}

// Save expense
if(expenseInput !== ""){

let parts = expenseInput.trim().split(" ")

let amount = Number(parts.pop())
let name = parts.join(" ")

if(name !== "" && amount > 0){

expenses.push({name, amount})

localStorage.setItem("expenses", JSON.stringify(expenses))

}

document.getElementById("expenseInput").value = ""

}

updateUI()

}

function clearAll(){
localStorage.clear()
budget = 0
expenses = []
updateUI()
}

function updateUI(){

let list = document.getElementById("expenseList")
list.innerHTML = ""

let total = 0

expenses.forEach(expense => {

let li = document.createElement("li")
li.textContent = expense.name + " - ₱" + expense.amount
list.appendChild(li)

total += expense.amount

})

document.getElementById("budget").textContent = budget
document.getElementById("total").textContent = total
document.getElementById("balance").textContent = budget - total

}

updateUI()