const form = document.getElementById("converterForm")
const amount = document.getElementById("amount")
const fromCurrency = document.getElementById("fromCurrency")
const converteAmount = document.getElementById("converteAmount")
const toCurrency = document.getElementById("toCurrency")
const loading = document.querySelector(".loading")
const result = document.querySelector(".result")
const error = document.querySelector(".error")
const API_URL = " https://api.exchangerate-api.com/v4/latest/"

async function convertMoney() {
    loading.style.display = "block"
    result.style.display = "none"
    error.style.display = "none"

    try {
        const response = await fetch(API_URL + fromCurrency.value)
        const data = await response.json()
        const rate = data.rates[toCurrency.value]
        const convertedValue = (amount.value * rate).toFixed(2)

        converteAmount.value = convertedValue

        result.style.display = "block"


        result.innerHTML = `
            <div class="values">
                ${amount.value} ${fromCurrency.value} = ${converteAmount.value} ${toCurrency.value} 

            </div>

            <div class="descript">
                Taxa: 1 ${fromCurrency.value} = ${rate} ${toCurrency.value} 
            </div>
        `



    } catch (crash) {

        error.style.display = "block"
        error.innerHTML = `Falha ao converter moeda! Tente novamente`
    }

    loading.style.display = "none"

}

form.addEventListener("submit", function (event) {
    event.preventDefault

    convertMoney()
})