import './style.css'
import { DateTime } from 'luxon'

function calculateAge() {
  // event.preventDefault();
  const birthDateInput = document.getElementById("birthDate").value;
  if (!birthDateInput) {
    alert("Please enter your birth date.");
    return;
  } else {
    const birthDate = DateTime.fromISO(birthDateInput);
    const today = DateTime.now();
    const diff = today.diff(birthDate, ["years", "months", "days"]);
    const age = diff.toObject();
    document.getElementById("result").innerHTML =
      `You are ${Math.floor(age.years)} years, ${Math.floor(age.months)} months, and ${Math.floor(age.days)} days old.`;
  }
}

window.calculateAge = calculateAge;
