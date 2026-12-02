console.log("JS is working!")

const personForm = document.getElementById("personForm")
const personInput = document.getElementById("personInput")
const peopleList = document.getElementById("peopleList")

const expenseForm = document.getElementById("expenseForm")
const descriptionInput = document.getElementById("descriptionInput")
const amountInput = document.getElementById("amountInput")
const paidBySelect = document.getElementById("paidBySelect")
const expenseList = document.getElementById("expenseList")

const totalSpent = document.getElementById('totalSpent')
const splitAmount = document.getElementById('splitAmount')
const summaryList = document.getElementById('summaryList')

const people = []
const expenses = []

const render = () => {
     peopleList .innerHTML = ""
     paidBySelect.innerHTML = ""

     /* Rendering People List and Option List */
     people.forEach(person => {
          /* People List */
          const li = document.createElement("li")
          li.textContent = person
          peopleList.appendChild(li)

          /* Options List */
          const option = document.createElement('option')
          option.value = person
          option.textContent = person
          paidBySelect.appendChild(option)
     })

     /* Rendering Expense List */
     expenseList.innerHTML = ""
     expenses.forEach(expense => {
          const li = document.createElement('li')
          li.textContent = `${expense.description} - $${expense.amount.toFixed(2)} Paid by ${expense.paidBy}`
          expenseList.appendChild(li)
     })

     renderSummary()
}

const renderSummary = () => {
     summaryList.innerHTML = ""

     if(people.length ===0) {
          totalSpent.textContent = "$0.00"
          splitAmount.textContent = "$0.00"
          return
     }

     /*
     let total = 0
     expenses.forEach(expense => total += expense.amountInput)
     // or the code below
     */

     const total = expenses.reduce((sum,expense) => sum + expense.amount,0)
     const share = total / people.length

     totalSpent.textContent = `$${total.toFixed(2)}`
     splitAmount.textContent = `$${share.toFixed(2)}`

     people.forEach(person => {
          const paid = expenses.filter(expense => expense.paidBy === person).reduce((sum,expense)=>sum + expense.amount, 0)

          const balance = paid - share

          const li = document.createElement("li")
          li.textContent = balance >= 0 ? `${person} gets $${balance.toFixed(2)}` : `${person} owes $${Math.abs(balance).toFixed(2)}`

          summaryList.appendChild(li)
     })
}

personForm.addEventListener('submit', event => {
     event.preventDefault()

     const name = personInput.value.trim()

     if(!name) return
     
     people.push(name)
     personInput.value=""

     render()
})

expenseForm.addEventListener('submit', event => {
     event.preventDefault()

     const description = descriptionInput.value.trim()
     const amount = parseFloat(amountInput.value)
     const paidBy = paidBySelect.value

     
     if(!description || !amount || !paidBy) return

     expenses.push({
          description, amount, paidBy
     })

     descriptionInput.value = ""
     amountInput.value = ""

     render()
})

render()