document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');

    form.addEventListener('submit', (event) => {
        // Evita o recarregamento padrão da página
        event.preventDefault();

        // Captura dos valores para validação extra ou manipulação
        const name = document.getElementById('name').value.trim();
        const age = document.getElementById('age').value;
        const date = document.getElementById('date').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value.trim();
        const contactPreference = document.querySelector('input[name="contact-preference"]:checked').value;
        const newsletter = document.getElementById('newsletter').checked;

        // Como o HTML5 já faz a maior parte das validações (required, minlength, etc.),
        // usamos o JS para dar o feedback visual de sucesso ou alguma lógica customizada.
        if (name && age && date && subject && message) {
            
            // Exibe mensagem de sucesso na tela
            feedback.textContent = `Obrigado pelo contato, ${name}! Sua mensagem foi simulada com sucesso.`;
            feedback.className = "form-feedback success";
            
            // Log dos dados capturados no console para conferência
            console.log("=== Dados Enviados (Simulação) ===");
            console.log(`Nome: ${name}`);
            console.log(`Idade: ${age}`);
            console.log(`Data de Nasc.: ${date}`);
            console.log(`Motivo: ${subject}`);
            console.log(`Preferência de Retorno: ${contactPreference}`);
            console.log(`Mensagem: ${message}`);
            console.log(`Assinou Newsletter? ${newsletter ? 'Sim' : 'Não'}`);

            // Limpa o formulário após o envio bem-sucedido
            form.reset();

            // Esconde a mensagem de sucesso após 5 segundos
            setTimeout(() => {
                feedback.className = "form-feedback hidden";
            }, 5000);

        } else {
            // Caso alguma validação falhe e passe pelo HTML5 por algum motivo
            feedback.textContent = "Por favor, preencha todos os campos obrigatórios.";
            feedback.style.backgroundColor = "#f8d7da";
            feedback.style.color = "#721c24";
            feedback.className = "form-feedback";
        }
    });
});