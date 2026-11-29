function initFormValidation() {
    checkName();
    checkEmail();
    checkMessage();
    checkPrivacyPolicy();
}

function checkName() {
    const nameInput = document.querySelector("#name");

    nameInput.addEventListener("blur", () => {
        validateName();
        updateSubmitButton();
    });

    nameInput.addEventListener("input", () => {
        validateName();
        updateSubmitButton();
    });
}

function checkEmail() {
    const emailInput = document.querySelector("#email");

    emailInput.addEventListener("blur", () => {
        validateEmail();
        updateSubmitButton();
    });

    emailInput.addEventListener("input", () => {
        validateEmail();
        updateSubmitButton();
    });
}

function checkMessage() {
    const messageInput = document.querySelector("#message");

    messageInput.addEventListener("blur", () => {
        validateMessage();
        updateSubmitButton();
    });

    messageInput.addEventListener("input", () => {
        validateMessage();
        updateSubmitButton();
    });
}

function checkPrivacyPolicy() {
    const privacyCheckbox = document.querySelector("#my-checkbox");

    privacyCheckbox.addEventListener("change", () => {
        updateSubmitButton();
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
    const privacyCheckbox = document.querySelector("#my-checkbox");

    if (!privacyCheckbox.checked) {
        return false;
    }

    return true;
}

function updateSubmitButton() {
    const submitButton = document.querySelector(".submit-button button");
    submitButton.disabled = !validateForm();
}

function validateForm() {
    return (
        document.querySelector("#name").value.trim().length >= 2 &&
        validateEmailValue() &&
        document.querySelector("#message").value.trim().length >= 5 &&
        validatePrivacyPolicy()
    );
}

function validateEmailValue() {
    const email = document.querySelector("#email").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email) && !email.includes("..");
}


initFormValidation()