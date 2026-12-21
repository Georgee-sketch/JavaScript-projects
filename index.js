const myText = document.getElementById(`myText`);
const mySubmit = document.getElementById(`mySubmit`);
const resultElement = document.getElementById(`resultElement`);
let age;

mySubmit.onclick = function () {
  age = myText.value;
  age = Number(age);

  if (age >= 18 && age <= 100) {
    resultElement.textContent = `მობრძანდი შვილო`;
  } else if (age < 0) {
    resultElement.textContent = `დაიბადე და მერე დარეგისტრირდი`;
  } else if (age >= 100) {
    resultElement.textContent = `ძაან ხოარ გაგექცა 💔💔`;
  } else if (age < 18) {
    resultElement.textContent = `ბავშვიხარ ჯერ`;
  } else {
    window.alert(`აეეე ჩაწერე შენი ასაკი`);
  }
};
