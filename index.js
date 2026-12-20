const myCheckbox = document.getElementById(`myCheckbox`);
const visaBtn = document.getElementById(`visaBtn`);
const masterCardBtn = document.getElementById(`mastercardBtn`);
const payPalBtn = document.getElementById(`payPalBtn`);
const mySubmit = document.getElementById(`mySubmit`);
const subResult = document.getElementById(`subResult`);
const paymentResult = document.getElementById(`paymentResult`);

mySubmit.onclick = function () {
  if (myCheckbox.checked) {
    subResult.textContent = `You are subscribed`;
  } else {
    subResult.textContent = `You are not subscribed`;
  }
  if (visaBtn.checked) {
    paymentResult.textContent = `you are paying with visa`;
  } else if (masterCardBtn.checked) {
    paymentResult.textContent = `you are paying with mastercard`;
  } else if (payPalBtn.checked) {
    paymentResult.textContent = `you are paying with paypal`;
  } else paymentResult.textContent = `you must selecet a payment type`;
};
