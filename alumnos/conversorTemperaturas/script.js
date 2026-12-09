const celsiusInput = document.getElementById('celsius');
const fahrenheitInput = document.getElementById('fahrenheit');
const kelvinInput = document.getElementById('kelvin');
const clearBtn = document.getElementById('clear-btn');

// Redondea a 2 decimales evitando ceros innecesarios
function formatNumber(num) {
  return Math.round(num * 100) / 100;
}

celsiusInput.addEventListener('input', () => {
  const c = parseFloat(celsiusInput.value);
  if (isNaN(c)) {
    fahrenheitInput.value = '';
    kelvinInput.value = '';
    return;
  }
  fahrenheitInput.value = formatNumber((c * 9 / 5) + 32);
  kelvinInput.value = formatNumber(c + 273.15);
});

fahrenheitInput.addEventListener('input', () => {
  const f = parseFloat(fahrenheitInput.value);
  if (isNaN(f)) {
    celsiusInput.value = '';
    kelvinInput.value = '';
    return;
  }
  const c = (f - 32) * 5 / 9;
  celsiusInput.value = formatNumber(c);
  kelvinInput.value = formatNumber(c + 273.15);
});

kelvinInput.addEventListener('input', () => {
  const k = parseFloat(kelvinInput.value);
  if (isNaN(k)) {
    celsiusInput.value = '';
    fahrenheitInput.value = '';
    return;
  }
  const c = k - 273.15;
  celsiusInput.value = formatNumber(c);
  fahrenheitInput.value = formatNumber((c * 9 / 5) + 32);
});

clearBtn.addEventListener('click', () => {
  celsiusInput.value = '';
  fahrenheitInput.value = '';
  kelvinInput.value = '';
});