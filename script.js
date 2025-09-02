// Adiciona valores ao visor
function appendValue(value) {
  document.getElementById("display").value += value
}

// Limpa o visor
function clearDisplay() {
  document.getElementById("display").value = ""
}

// Apaga o último caractere
function deleteLast() {
  let display = document.getElementById("display")
  display.value = display.value.slice(0, -1)
}

// Calcula o resultado da expressão
function calculate() {
  let display = document.getElementById("display")
  try {
    display.value = eval(display.value) // eval resolve a expressão
  } catch {
    display.value = "Erro" // Caso a expressão seja inválida
  }
}
