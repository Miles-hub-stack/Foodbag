const cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;
cart.forEach((item) => {
  total += item.price * item.quantity;
});

document.getElementById("amount").value = `₦${total.toLocaleString()}`;

const payBtn = document.getElementById("PayBtn");

const field33 = document.getElementById("field33");
let cvcInput1 = document.getElementById("cvc-1");
cvcInput1.addEventListener("input", function () {
  if (cvcInput1.value === "" || cvcInput1.value.length !== 3) {
    field33.classList.remove("hiddenfield3");
  } else {
    field33.classList.add("hiddenfield3");
  }
});

const payError = document.getElementById("payError");
payBtn.addEventListener("click", function () {
  let cvcInput = document.getElementById("cvc-1").value;
  let phoneValue = phoneInput.value;
  let cardNumber = input.value.replace(/\s/g, "");
  let cardNameValue = cardName.value;
  let dateValue = document.getElementById("date1").value;

  if (cvcInput.length !==3 || phoneValue.length !== 11 || cardNumber.length !== 16 || cardNameValue === "" || dateValue === "") {
    payError.classList.remove("hidden5");

    setTimeout(() => {
      payError.classList.add("hidden5");
    }, 2000)
  } else {
    window.location.href = "successful.html";
  }
});

let input = document.getElementById("length");
const cardType1 = document.getElementById("cardType1");
const cardType2 = document.getElementById("cardType2");
const cardType3 = document.getElementById("cardType3");
const field22 = document.getElementById("field22");

input.addEventListener("input", () => {
  let value = input.value.replace(/\D/g, ""); // remove non-numbers
  if (value.length !== 16) {
    field22.classList.remove("hiddenfield2");
  } else {
    field22.classList.add("hiddenfield2");
  }

  if (value.startsWith("5")) {
    cardType1.classList.remove("hidden1");
    cardType2.classList.add("hidden2");
    cardType3.classList.add("hidden3");
  } else if (value.startsWith("4")) {
    cardType2.classList.remove("hidden2");
    cardType1.classList.add("hidden1");
    cardType3.classList.add("hidden3");
  } else if (
    value.startsWith("1") ||
    value.startsWith("2") ||
    value.startsWith("3") ||
    value.startsWith("6") ||
    value.startsWith("7") ||
    value.startsWith("8") ||
    value.startsWith("9") ||
    value.startsWith("0")
  ) {
    cardType3.classList.remove("hidden3");
    cardType1.classList.add("hidden1");
    cardType2.classList.add("hidden2");
  } else {
    cardType1.classList.add("hidden1");
    cardType2.classList.add("hidden2");
    cardType3.classList.add("hidden3");
  }
  value = value.substring(0, 16); // limit to 16 digits

  let formatted = value.match(/.{1,4}/g);
  input.value = formatted ? formatted.join(" ") : "";
});

let nummax = document.getElementById("cvc-1");

nummax.addEventListener("input", () => {x 
  nummax.value = nummax.value
    .replace(/\D/g, "") // remove letters & symbols
    .slice(0, 3); // limit to 3 digits
});

const field11 = document.getElementById("field11");
const phoneInput = document.getElementById("phone");

phoneInput.addEventListener("input", function () {
  if (phoneInput.value === "") {
    field11.classList.remove("hiddenfield");
  } else if (phoneInput.value.length !== 11) {
    field11.classList.remove("hiddenfield");
  } else {
    field11.classList.add("hiddenfield");
  }
});

const homeText3 = document.getElementById("homeText3");

homeText3.addEventListener("click", function () {
  window.location.href = "index.html";
});

const cartText = document.getElementById("cartText");

cartText.addEventListener("click", function () {
  window.location.href = "cart.html";
});

const cardName = document.getElementById("cardName");
const field44 = document.getElementById("field44");

cardName.addEventListener("input", function() {
  if (cardName.value === "") {
    field44.classList.remove("hiddenfield4");
  } else {
    field44.classList.add("hiddenfield4");
  }
})