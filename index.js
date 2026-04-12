let bank = [];
let odds = [];
let evens = [];

function addNumber(n) {
  bank.push(n);
  bank.sort((a, b) => a - b);
  render();
}

function addRandom() {
  bank.push(Math.floor(Math.random() * 100) + 1);
  bank.sort((a, b) => a - b);
  render();
}

function sortOne() {
  bank[0] % 2 === 0 ? evens.push(bank[0]) : odds.push(bank[0]);
  bank.splice(0, 1);
  odds.sort((a, b) => a - b);
  evens.sort((a, b) => a - b);
  render();
}

function sortAll() {
  let i = 0;
  while (i < bank.length) {
    bank[0] % 2 === 0 ? evens.push(bank[0]) : odds.push(bank[0]);
    bank.splice(0, 1);
  }
  odds.sort((a, b) => a - b);
  evens.sort((a, b) => a - b);
  render();
}
function numberForm() {
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label>
    Add a number to the bank
    <input name="number" type="number" min="1"/>
    </label>
    <button>Add number</button>
    `;

  $form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData($form);
    const number = data.get("number");
    addNumber(Number(number));
  });

  return $form;
}

function buttonOne() {
  const $buttonOne = document.createElement("button");
  $buttonOne.classList.add("sort-one");
  $buttonOne.innerHTML = `
 Sort 1`;

  $buttonOne.addEventListener("click", sortOne);
  return $buttonOne;
}

function buttonTwo() {
  const $buttonTwo = document.createElement("button");
  $buttonTwo.classList.add("sort-all");
  $buttonTwo.innerHTML = `
 Sort All`;

  $buttonTwo.addEventListener("click", sortAll);
  return $buttonTwo;
}

function randomButton() {
  const $random = document.createElement("button");
  $random.classList.add("ran-num");
  $random.innerHTML = `
Add Random Number`;

  $random.addEventListener("click", addRandom);
  return $random;
}

function Bank() {
  const $bank = document.createElement("div");
  $bank.innerHTML = `
    <h2>Bank</h2>
    <div class="storage">${bank.join(" ")}</div>
  `;
  return $bank;
}

function Odds() {
  const $odds = document.createElement("div");
  $odds.innerHTML = `
  <h2>Odds</h2>
  <div class="storage">${odds.join(" ")}</div>`;
  return $odds;
}

function Evens() {
  const $evens = document.createElement("div");
  $evens.innerHTML = `
  <h2>Evens</h2>
  <div class="storage">${evens.join(" ")}</div>`;
  return $evens;
}

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Odds and Events</h1>
    <div class ="top-line">
    <NumberForm></NumberForm>
    <Random></Random>
    <ButtonOne></ButtonOne>
    <ButtonTwo></ButtonTwo>
    </div>
    <Bank></Bank>
    <Odds></Odds>
    <Evens></Evens>
    `;
  $app.querySelector("NumberForm").replaceWith(numberForm());
  $app.querySelector("Random").replaceWith(randomButton());
  $app.querySelector("ButtonOne").replaceWith(buttonOne());
  $app.querySelector("ButtonTwo").replaceWith(buttonTwo());
  $app.querySelector("Bank").replaceWith(Bank());
  $app.querySelector("Odds").replaceWith(Odds());
  $app.querySelector("Evens").replaceWith(Evens());
}
render();
