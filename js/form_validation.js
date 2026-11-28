function initFormValidation() {
    checkName();
}


function checkName() {
    const nameInput = document.querySelector("#name");

    nameInput.addEventListener("blur", validateName);

    nameInput.addEventListener("input", () => {
        validateName();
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

}


function validateMessage() {

}


function validatePrivacyPolicy() {

}


function updateSubmitButton() {

}


function validateForm() {

}


initFormValidation()