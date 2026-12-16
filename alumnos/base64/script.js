const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const inputLabel = document.getElementById("inputLabel");
const convertBtn = document.getElementById("convertBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const message = document.getElementById("message");
const encodeTab = document.getElementById("encodeTab");
const decodeTab = document.getElementById("decodeTab");

let mode = "encode";

// TextEncoder/TextDecoder permiten trabajar correctamente con Unicode,
// incluidos acentos, eñes y emojis.
function encodeBase64(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = "";

  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });

  return btoa(binary);
}

function decodeBase64(base64) {
  // Elimina espacios y saltos de línea que suelen aparecer al copiar cadenas.
  const clean = base64.replace(/\s+/g, "");

  if (!clean) {
    throw new Error("Introduce una cadena Base64 para decodificar.");
  }

  // Comprueba el formato antes de intentar decodificar.
  const validFormat = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;
  if (!validFormat.test(clean)) {
    throw new Error("La cadena introducida no tiene un formato Base64 válido.");
  }

  const binary = atob(clean);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));

  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    throw new Error("La cadena Base64 no contiene texto UTF-8 válido.");
  }
}

function showMessage(text, type = "") {
  message.textContent = text;
  message.className = `message ${type}`.trim();
}

function updateMode(nextMode) {
  mode = nextMode;
  const isEncode = mode === "encode";

  encodeTab.classList.toggle("active", isEncode);
  decodeTab.classList.toggle("active", !isEncode);
  encodeTab.setAttribute("aria-selected", String(isEncode));
  decodeTab.setAttribute("aria-selected", String(!isEncode));

  inputLabel.textContent = isEncode
    ? "Texto que quieres codificar"
    : "Cadena Base64 que quieres decodificar";

  inputText.placeholder = isEncode
    ? "Escribe o pega aquí el texto..."
    : "Pega aquí la cadena Base64...";

  convertBtn.textContent = isEncode ? "Codificar" : "Decodificar";
  outputText.value = "";
  copyBtn.disabled = true;
  showMessage("");
}

function convert() {
  try {
    const value = inputText.value;

    if (!value.trim()) {
      throw new Error("Escribe algo en el campo de texto.");
    }

    outputText.value = mode === "encode"
      ? encodeBase64(value)
      : decodeBase64(value);

    copyBtn.disabled = false;
    showMessage("Conversión realizada correctamente.", "success");
  } catch (error) {
    outputText.value = "";
    copyBtn.disabled = true;
    showMessage(error.message || "No se ha podido realizar la conversión.", "error");
  }
}

function clearFields() {
  inputText.value = "";
  outputText.value = "";
  copyBtn.disabled = true;
  showMessage("");
  inputText.focus();
}

async function copyResult() {
  if (!outputText.value) return;

  try {
    await navigator.clipboard.writeText(outputText.value);
    showMessage("Resultado copiado al portapapeles.", "success");
  } catch {
    // Alternativa para navegadores o contextos sin acceso al portapapeles.
    outputText.focus();
    outputText.select();
    const copied = document.execCommand("copy");
    showMessage(
      copied ? "Resultado copiado al portapapeles." : "No se ha podido copiar el resultado.",
      copied ? "success" : "error"
    );
  }
}

encodeTab.addEventListener("click", () => updateMode("encode"));
decodeTab.addEventListener("click", () => updateMode("decode"));
convertBtn.addEventListener("click", convert);
clearBtn.addEventListener("click", clearFields);
copyBtn.addEventListener("click", copyResult);
