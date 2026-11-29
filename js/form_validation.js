function initFormValidation() {
    checkName();
    checkEmail();
    checkMessage();
}


function checkName() {
    const nameInput = document.querySelector("#name");

    nameInput.addEventListener("blur", validateName);

    nameInput.addEventListener("input", () => {
        validateName();
    });
}


function checkEmail() {
    const emailInput = document.querySelector("#email");

    emailInput.addEventListener("blur", validateEmail);

    emailInput.addEventListener("input", () => {
        validateEmail();
    });
}


function checkMessage() {
    const messageInput = document.querySelector("#message");

    messageInput.addEventListener("blur", validateMessage);

    messageInput.addEventListener("input", () => {
        validateMessage();
    });
}


function validateName() {
    const nameInput = document.querySelector("#name");
    const errorMessage = nameInput.nextElementSibling;

    if (nameInput.value.trim().length < 2) {
        errorMessage.classList.remove("d-none");
        return false;
    }

    errorMessage.classList.add("d-none");
    return true;
}


function validateEmail() {
    const emailInput = document.querySelector("#email");
    const errorMessage = emailInput.nextElementSibling;
    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email) || email.includes("..")) {
        errorMessage.classList.remove("d-none");
        return false;
    }

    errorMessage.classList.add("d-none");
    return true;
}


function validateMessage() {
    const messageInput = document.querySelector("#message");
    const errorMessage = messageInput.nextElementSibling;

    if (messageInput.value.trim().length < 5) {
        errorMessage.classList.remove("d-none");
        return false;
    }

    errorMessage.classList.add("d-none");
    return true;
}


function validatePrivacyPolicy() {

}


function updateSubmitButton() {

}


function validateForm() {

}


initFormValidation()