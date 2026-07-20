// Form Elements
const nameInput = document.getElementById("name")
const phoneInput = document.getElementById("phone")
const emailInput = document.getElementById("email")
const emailPrefButton = document.getElementById("email-pref")
const textPrefButton = document.getElementById("text-pref")
const callPrefButton = document.getElementById("call-pref")
const subjectInput = document.getElementById("subject")
const messageInput = document.getElementById("message")
const submitButton = document.getElementById("submit")

// 

nameInput.addEventListener("input", () => {
    name.textContent = nameInput.value.trim
});

phoneInput.addEventListener("input", () => {
    phone.textContent = phoneInput.value.trim
});

emailInput.addEventListener("input", () => {
    email.textContent = emailInput.value.trim
});

emailPrefButton.addEventListener("input", () => {
    emailPref.textContent = emailPrefButton.value.trim
});

textPrefButton.addEventListener("input", () => {
    textPref.textContent = textPrefButton.value.trim
});

callPrefButton.addEventListener("input", () => {
    callPref.textContent = callPrefButton.value.trim
});

subjectInput.addEventListener("input", () => {
    subject.textContent = subjectInput.value.trim
});

messageInput.addEventListener("input", () => {
    message.textContent = messageInput.value.trim
});

submitButton.addEventListener("click", () => {
    phone.textContent = submitButton.value.trim
});

//

function handleFormData() {

}