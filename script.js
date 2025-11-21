const countryCodesForFlag = {
    "USD": "us",
    "EUR": "eu",
    "GBP": "gb",
    "KGS": "kg",
    "JPY": "jp",
    "UZS": "uz",
    "INR": "in"
};

const fromCurrencySelect = document.getElementById('from-currency');
const toCurrencySelect = document.getElementById('to-currency');
const fromFlagImg = document.getElementById('from-flag');
const toFlagImg = document.getElementById('to-flag');
const swapButton = document.getElementById('swap-btn');
const amountInput = document.getElementById('amount');
const exchangeRateDisplay = document.getElementById('exchange-rate');
const form = document.querySelector('.converter-form');

// Функция обновления флага
function updateFlag(selectElement, imgElement) {
    const currency = selectElement.value;
    const countryCode = countryCodesForFlag[currency];
    if (countryCode) {
        imgElement.src = `https://flagcdn.com/w40/${countryCode}.png`;
        imgElement.alt = `${currency} flag`;
    }
}

// Функция смены валют местами
function swapCurrencies() {
    const tempCurrency = fromCurrencySelect.value;
    fromCurrencySelect.value = toCurrencySelect.value;
    toCurrencySelect.value = tempCurrency;

    updateFlag(fromCurrencySelect, fromFlagImg);
    updateFlag(toCurrencySelect, toFlagImg);

    // Запрашиваем курс после свапа
    getExchangeRate(); 
}

const countryCodesForAPI = {
    "USD": "usd",
    "EUR": "eur",
    "GBP": "gbp",
    "KGS": "kgs",
    "JPY": "jpy",
    "UZS": "uzs",
    "INR": "inr"
};

// Получение курса валют
async function getExchangeRate() {
    // Если поле пустое, можно подставить 1 или выдать ошибку
    const amount = amountInput.value === "" ? 1 : amountInput.value; 
    const fromCurrency = countryCodesForAPI[fromCurrencySelect.value];
    const toCurrency = countryCodesForAPI[toCurrencySelect.value];

    exchangeRateDisplay.textContent = 'Getting exchange rate...';

    const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCurrency}.json`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Network response was not ok');
        
        const data = await response.json();
        const rate = data[fromCurrency][toCurrency];

        if (!rate) {
            exchangeRateDisplay.textContent = 'Exchange rate not found';
            return;
        }

        const total = (amount * rate).toFixed(3);
        // Формат вывода: "1 USD = 89.293 INR"
        exchangeRateDisplay.textContent = `${amount} ${fromCurrencySelect.value} = ${total} ${toCurrencySelect.value}`;

    } catch (error) {
        console.error('Error:', error);
        exchangeRateDisplay.textContent = 'Something went wrong';
    }
}

// Слушатели событий
swapButton.addEventListener('click', swapCurrencies);

fromCurrencySelect.addEventListener('change', () => {
    updateFlag(fromCurrencySelect, fromFlagImg);
    getExchangeRate();
});

toCurrencySelect.addEventListener('change', () => {
    updateFlag(toCurrencySelect, toFlagImg);
    getExchangeRate();
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    getExchangeRate();
});

window.addEventListener('load', () => {
    updateFlag(fromCurrencySelect, fromFlagImg);
    updateFlag(toCurrencySelect, toFlagImg);
});