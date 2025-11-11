const countryCodesForFlag = {
    "USD": "us",
    "EUR": "eu",
    "GBP": "gb",
    "KGS": "kg",
    "JPY": "jp"
};
 
const fromCurrencySelect = document.getElementById('from-currency');
const toCurrencySelect = document.getElementById('to-currency');
const fromFlagImg = document.getElementById('from-flag');
const toFlagImg = document.getElementById('to-flag');
const swapButton = document.getElementById('swap-btn');
const amountInput = document.getElementById('amount');
const exchangeRateDisplay = document.getElementById('exchange-rate');
const getRateButton = document.querySelector('.get-rate-btn');
const form = document.querySelector('.converter-form');


function updateFlag(selectElement, imgElement) {
    const currency = selectElement.value; 
    const countryCode = countryCodesForFlag[currency];
    if (countryCode) {
        imgElement.src = `https://flagcdn.com/w40/${countryCode}.png`;
        imgElement.alt = `${currency} flag`;
    }
}

function swapCurrencies() {
    const tempCurrency = fromCurrencySelect.value;
    fromCurrencySelect.value = toCurrencySelect.value;
    toCurrencySelect.value = tempCurrency;

    updateFlag(fromCurrencySelect, fromFlagImg);
    updateFlag(toCurrencySelect, toFlagImg);

    getExchangeRate();
}

const countryCodesForAPI = {
    "USD": "usd",
    "EUR": "eur",
    "GBP": "gbp",
    "KGS": "kgs",
    "JPY": "jpy"
};


async function getExchangeRate() {
    const amount = amountInput.value || 1;
    const fromCurrency = countryCodesForAPI[fromCurrencySelect.value]; 
    const toCurrency = countryCodesForAPI[toCurrencySelect.value]; 

    exchangeRateDisplay.textContent = 'Loading...';

    const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCurrency}.json`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Network error. Could not fetch rates.');
        }
        
        const data = await response.json();
        console.log(data);


        const rate = data[fromCurrency][toCurrency];

        if (!rate) {
            exchangeRateDisplay.textContent = 'Rate not available.';
            return;
        }

        const total = (amount * rate).toFixed(3); 

        exchangeRateDisplay.textContent = 
            `${amount} ${fromCurrency.toUpperCase()} = ${total} ${toCurrency.toUpperCase()}`;

    } catch (error) {
        console.error('Fetch error:', error);
        exchangeRateDisplay.textContent = 'Error fetching rate.';
    }
}



swapButton.addEventListener('click', swapCurrencies);

fromCurrencySelect.addEventListener('change', () => {
    updateFlag(fromCurrencySelect, fromFlagImg);
});

toCurrencySelect.addEventListener('change', () => {
    updateFlag(toCurrencySelect, toFlagImg);
});

form.addEventListener('submit', (e) => {
    e.preventDefault(); 
    getExchangeRate();
});

