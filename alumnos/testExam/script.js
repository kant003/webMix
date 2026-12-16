
const questions = [
  {
    category: "JAVA / PROGRAMACIÓN",
    question: "¿Qué principio de POO permite que una clase herede atributos y métodos de otra?",
    answers: ["Encapsulación", "Herencia", "Polimorfismo", "Abstracción"],
    correct: 1,
    explanation: "La herencia permite crear una clase a partir de otra y reutilizar o especializar su comportamiento."
  },
  {
    category: "BASES DE DATOS",
    question: "¿Qué propiedad garantiza que una transacción se ejecuta por completo o no se ejecuta?",
    answers: ["Consistencia", "Aislamiento", "Atomicidad", "Durabilidad"],
    correct: 2,
    explanation: "La atomicidad hace que una transacción sea indivisible: se confirma entera o se revierte."
  },
  {
    category: "DESARROLLO WEB",
    question: "¿Qué método HTTP se utiliza habitualmente para actualizar parcialmente un recurso?",
    answers: ["GET", "POST", "PUT", "PATCH"],
    correct: 3,
    explanation: "PATCH aplica modificaciones parciales. PUT suele representar la sustitución completa del recurso."
  },
  {
    category: "JAVA / PROGRAMACIÓN",
    question: "¿Cuál es la finalidad principal de una interfaz en Java?",
    answers: [
      "Definir un contrato que pueden implementar distintas clases",
      "Crear objetos sin utilizar constructores",
      "Impedir que una clase tenga métodos",
      "Almacenar exclusivamente atributos privados"
    ],
    correct: 0,
    explanation: "Una interfaz define operaciones que una clase se compromete a implementar, favoreciendo el desacoplamiento."
  },
  {
    category: "SISTEMAS",
    question: "En un sistema operativo, ¿qué describe mejor a un proceso?",
    answers: [
      "Un archivo ejecutable guardado en disco",
      "Un programa en ejecución con su propio contexto",
      "Una instrucción individual de la CPU",
      "Un usuario conectado al sistema"
    ],
    correct: 1,
    explanation: "Un proceso es una instancia de un programa en ejecución, con recursos y estado asociados."
  },
  {
    category: "BASES DE DATOS",
    question: "¿Para qué se utiliza principalmente un índice en una base de datos?",
    answers: [
      "Para cifrar automáticamente las tablas",
      "Para evitar cualquier duplicado",
      "Para acelerar la búsqueda de registros",
      "Para sustituir las claves primarias"
    ],
    correct: 2,
    explanation: "Un índice permite localizar filas con mayor eficiencia, aunque ocupa espacio y puede añadir coste a las escrituras."
  },
  {
    category: "DESARROLLO WEB",
    question: "¿Qué significa que una API REST sea stateless?",
    answers: [
      "Que el servidor no conserva el estado de sesión del cliente entre peticiones",
      "Que solo puede responder con texto plano",
      "Que no puede utilizar autenticación",
      "Que todas las peticiones deben usar GET"
    ],
    correct: 0,
    explanation: "Cada petición debe incluir la información necesaria para ser entendida; el servidor no depende de una sesión previa."
  },
  {
    category: "JAVA / PROGRAMACIÓN",
    question: "¿Qué ocurre si un método sobrescrito se invoca mediante una referencia de tipo padre?",
    answers: [
      "Siempre se ejecuta el método de la clase padre",
      "El programa no compila",
      "Se ejecuta el método según el tipo declarado de la variable",
      "Se ejecuta la implementación del objeto real"
    ],
    correct: 3,
    explanation: "El polimorfismo dinámico selecciona la implementación sobrescrita del tipo real del objeto en tiempo de ejecución."
  },
  {
    category: "ENTORNOS DE DESARROLLO",
    question: "¿Qué ventaja aporta Git al trabajar en equipo?",
    answers: [
      "Evita que dos personas editen el mismo archivo",
      "Permite registrar cambios y fusionar trabajo entre ramas",
      "Sustituye la necesidad de probar el software",
      "Convierte automáticamente cualquier proyecto en ejecutable"
    ],
    correct: 1,
    explanation: "Git registra el historial, facilita el trabajo paralelo con ramas y permite integrar cambios."
  },
  {
    category: "ACCESO A DATOS",
    question: "¿Qué problema ayuda a prevenir una consulta SQL parametrizada?",
    answers: [
      "La pérdida de conexiones",
      "La falta de índices",
      "La inyección SQL",
      "La duplicación de claves primarias"
    ],
    correct: 2,
    explanation: "Los parámetros separan los datos de la estructura SQL y evitan que la entrada se interprete como código."
  },
  {
    category: "PROGRAMACIÓN ASÍNCRONA",
    question: "En JavaScript, ¿qué representa una Promise?",
    answers: [
      "Un valor que estará disponible de forma inmediata",
      "Un objeto que representa el resultado futuro de una operación asíncrona",
      "Una función que se ejecuta siempre en un hilo nuevo",
      "Una excepción que todavía no se ha lanzado"
    ],
    correct: 1,
    explanation: "Una Promise representa una operación que puede estar pendiente, cumplirse o rechazarse."
  },
  {
    category: "ARQUITECTURA",
    question: "¿Qué responsabilidad corresponde principalmente a la capa de presentación en una arquitectura por capas?",
    answers: [
      "Gestionar la interacción y mostrar información al usuario",
      "Ejecutar directamente todas las consultas SQL",
      "Definir las reglas de negocio centrales",
      "Administrar el almacenamiento físico de los datos"
    ],
    correct: 0,
    explanation: "La presentación gestiona la interfaz y la interacción; la lógica de negocio y el acceso a datos se separan en otras capas."
  }
];


const intro = document.querySelector("#intro");
const quizPanel = document.querySelector("#quiz-panel");
const resultsPanel = document.querySelector("#results-panel");

const startButton = document.querySelector("#start-button");
const nextButton = document.querySelector("#next-button");
const restartButton = document.querySelector("#restart-button");

const questionCategory = document.querySelector("#question-category");
const questionText = document.querySelector("#question-text");
const answersContainer = document.querySelector("#answers");

const currentNumber = document.querySelector("#current-number");
const progressFill = document.querySelector("#progress-fill");

const scoreElement = document.querySelector("#score");
const resultTitle = document.querySelector("#result-title");
const resultCopy = document.querySelector("#result-copy");
const reviewList = document.querySelector("#review-list");


let currentQuestion = 0;
let selectedAnswer = null;
let userAnswers = [];


function startQuiz() {
  currentQuestion = 0;
  selectedAnswer = null;
  userAnswers = [];

  intro.classList.add("hidden");
  resultsPanel.classList.add("hidden");
  quizPanel.classList.remove("hidden");

  renderQuestion();
}


function renderQuestion() {
  const question = questions[currentQuestion];

  selectedAnswer = null;

  currentNumber.textContent = String(currentQuestion + 1).padStart(2, "0");

  progressFill.style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  questionCategory.textContent = question.category;
  questionText.textContent = question.question;

  nextButton.disabled = true;

  nextButton.innerHTML = currentQuestion === questions.length - 1
    ? 'Ver resultados <span aria-hidden="true">↗</span>'
    : 'Siguiente <span aria-hidden="true">→</span>';

  answersContainer.replaceChildren();

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "answer";
    button.setAttribute("aria-pressed", "false");

    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.textContent = String.fromCharCode(65 + index);

    const text = document.createElement("span");
    text.className = "answer-text";
    text.textContent = answer;

    button.append(letter, text);

    button.addEventListener("click", () => {
      selectAnswer(index);
    });

    answersContainer.append(button);
  });
}


function selectAnswer(index) {
  selectedAnswer = index;

  [...answersContainer.children].forEach((button, buttonIndex) => {
    const isSelected = buttonIndex === index;

    button.classList.toggle("selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });

  nextButton.disabled = false;
}

function goToNextQuestion() {
  if (selectedAnswer === null) return;

  userAnswers.push(selectedAnswer);
  currentQuestion++;

  if (currentQuestion < questions.length) {
    renderQuestion();
  } else {
    showResults();
  }
}


function showResults() {
  const score = userAnswers.reduce((total, answer, index) => {
    return total + (
      answer === questions[index].correct ? 1 : 0
    );
  }, 0);

  quizPanel.classList.add("hidden");
  resultsPanel.classList.remove("hidden");

  scoreElement.textContent = score;

  if (score === questions.length) {
    resultTitle.textContent = "Impecable. 12 de 12.";
    resultCopy.textContent =
      "Pleno absoluto. Tienes los conceptos bastante bien asentados.";

  } else if (score >= 9) {
    resultTitle.textContent = "Muy buen nivel.";
    resultCopy.textContent =
      "Vas por buen camino. Repasa los detalles que se te han escapado.";

  } else if (score >= 6) {
    resultTitle.textContent = "Hay una buena base.";
    resultCopy.textContent =
      "Has acertado más de la mitad. La revisión te ayudará a localizar los puntos flojos.";

  } else {
    resultTitle.textContent = "Toca darle otra vuelta.";
    resultCopy.textContent =
      "No pasa nada: revisa las explicaciones y vuelve a intentarlo.";
  }

  renderReview();
}


function renderReview() {
  reviewList.replaceChildren();

  questions.forEach((question, index) => {
    const isCorrect = userAnswers[index] === question.correct;

    const item = document.createElement("article");
    item.className = "review-item";

    const top = document.createElement("div");
    top.className = "review-top";

    const title = document.createElement("p");
    title.className = "review-question";

    title.textContent =
      `${String(index + 1).padStart(2, "0")}. ${question.question}`;

    const status = document.createElement("span");

    status.className = `review-status ${
      isCorrect ? "correct" : "incorrect"
    }`;

    status.textContent = isCorrect ? "CORRECTA" : "INCORRECTA";

    top.append(title, status);

    const answer = document.createElement("p");
    answer.className = "review-answer";

    const chosenText = question.answers[userAnswers[index]];
    const correctText = question.answers[question.correct];

    answer.textContent = `Tu respuesta: ${chosenText}. `;

    const correct = document.createElement("strong");
    correct.textContent = `Respuesta correcta: ${correctText}.`;

    answer.append(
      correct,
      document.createTextNode(` ${question.explanation}`)
    );

    item.append(top, answer);
    reviewList.append(item);
  });
}


startButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", goToNextQuestion);
restartButton.addEventListener("click", startQuiz);
