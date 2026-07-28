document.addEventListener("DOMContentLoaded", () => {
    
    // Feedback dos botões de produto
    const ctaButtons = document.querySelectorAll(".cta-button");
    
    ctaButtons.forEach(button => {
        button.addEventListener("click", (e) => {
            const card = e.target.parentElement;
            const productName = card.querySelector("h2").textContent;
            const feedbackEl = card.querySelector(".product-feedback");

            feedbackEl.textContent = `Obrigado pelo interesse! Seu item "${productName}" foi adicionado à lista de reserva.`;
            feedbackEl.classList.remove("hidden");
        });
    });

    // Controle do Modal
    const saibaMaisBtn = document.getElementById("saiba-mais-btn");
    const modal = document.getElementById("modal-saiba-mais");
    const closeModal = document.getElementById("close-modal");

    saibaMaisBtn.addEventListener("click", () => {
        modal.classList.remove("hidden");
    });

    closeModal.addEventListener("click", () => {
        modal.classList.add("hidden");
    });

    window.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.classList.add("hidden");
        }
    });

    // Submissão do formulário
    const contactForm = document.getElementById("contact-form");
    const feedbackMessage = document.getElementById("feedback-message");

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value;

        feedbackMessage.textContent = `Obrigado pelo contato, ${name}! Sua mensagem foi enviada com sucesso.`;
        feedbackMessage.classList.remove("hidden");

        contactForm.reset();
    });
});