const form = document.getElementById("contact-form");

const statusMessage = document.getElementById("form-status");

const submitButton = document.getElementById("submit-button");


form.addEventListener("submit", async function (event) {

    event.preventDefault();

    submitButton.disabled = true;

    submitButton.textContent = "Enviando...";

    statusMessage.textContent = "";
    statusMessage.className = "";


    const formData = new FormData(form);


    try {

        const response = await fetch(
            "https://formspree.io/f/mljdbejd",
            {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            }
        );


        if (response.ok) {

            statusMessage.textContent =
                "✅ Mensagem enviada com sucesso! Obrigada pelo contato.";

            statusMessage.className = "success";

            form.reset();

        } else {

            statusMessage.textContent =
                "❌ Não foi possível enviar a mensagem. Tente novamente.";

            statusMessage.className = "error";

        }

    } catch (error) {

        statusMessage.textContent =
            "❌ Ocorreu um erro. Verifique sua conexão e tente novamente.";

        statusMessage.className = "error";

    }


    submitButton.disabled = false;

    submitButton.textContent = "Enviar mensagem";

});