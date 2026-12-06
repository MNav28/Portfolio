const contactForm = document.querySelector(".form-container");
const submitButton = contactForm.querySelector(".submit-button button");
const statusOverlay = document.querySelector(".contact-status-overlay");
const statusMessage = document.querySelector("#contact-status");
const statusContainer = document.querySelector(".contact-status-container");

let statusTimeout;


/**
 * Handles the contact form submission.
 *
 * @param {SubmitEvent} event
 */
async function sendContactForm(event) {
    event.preventDefault();

    if (!validateForm()) {
        updateSubmitButton();
        return;
    }

    submitButton.disabled = true;

    try {
        const result = await sendFormData(getFormData());
        handleSubmissionResult(result);
    } catch (error) {
        handleSubmissionError(error);
    } finally {
        updateSubmitButton();
    }
}


/**
 * Handles the result of the PHP request.
 *
 * @param {Object} result
 */
function handleSubmissionResult(result) {
    if (!result.success) {
        throw new Error(result.error || "Mailversand fehlgeschlagen.");
    }

    resetContactForm();
    showStatusMessage(
        "Vielen Dank! Deine Nachricht wurde erfolgreich gesendet.",
        "success"
    );
}


/**
 * Handles errors during form submission.
 *
 * @param {Error} error
 */
function handleSubmissionError(error) {
    console.error("Contact form error:", error);

    showStatusMessage(
        "Leider ist ein Fehler aufgetreten. Bitte versuche es später erneut.",
        "error"
    );
}


/**
 * Resets the form and hides validation messages.
 */
function resetContactForm() {
    contactForm.reset();
    hideValidationErrors();
}


/**
 * Hides all validation error messages.
 */
function hideValidationErrors() {
    document.querySelectorAll(".error-message").forEach((error) => {
        error.classList.add("d-none");
    });
}


/**
 * Displays a feedback message in the overlay.
 *
 * @param {string} message
 * @param {"success" | "error"} type
 */
function showStatusMessage(message, type) {
    statusMessage.textContent = message;
    setStatusStyle(type);
    statusOverlay.classList.add("is-visible");

    clearTimeout(statusTimeout);
    statusTimeout = setTimeout(hideStatusMessage, 2500);
}


/**
 * Sets the visual style of the feedback message.
 *
 * @param {"success" | "error"} type
 */
function setStatusStyle(type) {
    statusContainer.classList.remove("success", "error");
    statusContainer.classList.add(type);
}


/**
 * Hides the feedback overlay.
 */
function hideStatusMessage() {
    statusOverlay.classList.remove("is-visible");
}


/**
 * Reads the current form data.
 *
 * @returns {{name: string, email: string, message: string}}
 */
function getFormData() {
    const formData = new FormData(contactForm);

    return {
        name: formData.get("name").trim(),
        email: formData.get("email").trim(),
        message: formData.get("message").trim()
    };
}


/**
 * Sends the form data to the PHP backend.
 *
 * @param {{name: string, email: string, message: string}} formData
 * @returns {Promise<Object>}
 */
async function sendFormData(formData) {
    const response = await fetch("./contact_form_mail.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.error || "Mail konnte nicht gesendet werden.");
    }

    return result;
}


// Submit-Event registrieren
contactForm.addEventListener("submit", sendContactForm);
