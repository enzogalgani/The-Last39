const recoveryForm = document.getElementById('recoveryForm');
const feedbackBox = document.getElementById('feedback-msg');

const mostrarFeedback = (mensagem, tipo) => {
    feedbackBox.textContent = mensagem;
    feedbackBox.className = `feedback-box ${tipo}`;
    feedbackBox.hidden = false;
};

recoveryForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const emailDigitado = document.getElementById('email-recuperacao').value.trim().toLowerCase();
    if (!emailDigitado) {
        mostrarFeedback('Digite o e-mail cadastrado para recuperar sua senha.', 'error');
        return;
    }

    const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios')) || [];
    const usuarioEncontrado = usuariosSalvos.find(
        (user) => user.email.trim().toLowerCase() === emailDigitado
    );

    if (usuarioEncontrado) {
        mostrarFeedback(
            `Instruções de recuperação enviadas para ${usuarioEncontrado.email}. Redirecionando para o login...`,
            'success'
        );
        setTimeout(() => {
            window.location.href = '../login/login.html';
        }, 1600);
    } else {
        mostrarFeedback('E-mail não encontrado na nossa base de piratas.', 'error');
    }
});
