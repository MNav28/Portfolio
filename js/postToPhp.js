
/**
 * Handles the contact form submission.
 *
 * @param {SubmitEvent} event
 * @returns {Promise<void>}
 */
async function sendContactForm(event) {
    event.preventDefault();

    const contactForm = document.querySelector(".form-container");
    const submitButton = contactForm.querySelector(".submit-button button");
    const statusMessage = document.querySelector("#contact-status");

    if (!validateForm()) {
        updateSubmitButton();
        statusMessage.textContent = "Bitte überprüfe deine Eingaben.";
        return;
    }

    submitButton.disabled = true;
    statusMessage.textContent = "Deine Nachricht wird gesendet ...";

    try {
        // Formulardaten auslesen
        const formData = getFormData();

        // Daten an PHP senden
        const result = await sendFormData(formData);

        // Erfolgreiche Antwort
        if (result.success) {
            contactForm.reset();

            // Fehlermeldungen ausblenden
            document.querySelectorAll(".error-message").forEach((error) => {
                error.classList.add("d-none");
            });

            statusMessage.textContent =
                "Vielen Dank! Deine Nachricht wurde erfolgreich gesendet.";

        } else {
            throw new Error(
                result.error || "Die Nachricht konnte nicht gesendet werden."
            );
        }

    } catch (error) {
        console.error("Contact form error:", error);

        statusMessage.textContent =
            "Leider ist ein Fehler aufgetreten. Bitte versuche es später erneut.";

    } finally {
        updateSubmitButton();
    }
}


/**
 * Reads the current form data.
 *
 * @returns {{name: string, email: string, message: string}}
 */
function getFormData() {
    const nameInput = document.querySelector("#name");
    const emailInput = document.querySelector("#email");
    const messageInput = document.querySelector("#message");

    return {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        message: messageInput.value.trim()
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

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(formData)
    });

    // PHP liefert eine JSON-Antwort zurück
    const result = await response.json();

    // HTTP-Fehler oder Fehler von PHP prüfen
    if (!response.ok || !result.success) {
        throw new Error(
            result.error || "Mail konnte nicht gesendet werden."
        );
    }

    return result;
}


// HTML-Formular auswählen
const contactForm = document.querySelector(".form-container");

// Submit-Event registrieren
contactForm.addEventListener("submit", sendContactForm);
