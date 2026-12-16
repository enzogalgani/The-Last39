const loginForm = document.getElementById('loginForm');
const feedbackBox = document.getElementById('feedback-msg');

const mostrarFeedback = (mensagem, tipo) => {
    feedbackBox.textContent = mensagem;
    feedbackBox.className = `feedback-box ${tipo}`;
    feedbackBox.hidden = false;
};

document.querySelectorAll('.toggle-password').forEach((btn) => {
    btn.addEventListener('click', () => {
        const input = document.getElementById(btn.dataset.target);
        if (!input) return;
        const visivel = input.type === 'text';
        input.type = visivel ? 'password' : 'text';
        btn.textContent = visivel ? '👁' : '🙈';
    });
});

loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const emailDigitado = document.getElementById('email').value.trim().toLowerCase();
    const senhaDigitada = document.getElementById('senha').value;

    if (!emailDigitado || !senhaDigitada) {
        mostrarFeedback('Preencha seu e-mail e sua senha para continuar.', 'error');
        return;
    }

    const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios')) || [];

    const usuarioEncontrado = usuariosSalvos.find(
        (user) => user.email.trim().toLowerCase() === emailDigitado && user.senha === senhaDigitada
    );

    if (usuarioEncontrado) {
        localStorage.setItem('usuarioLogado', JSON.stringify({
            nome: usuarioEncontrado.nome,
            email: usuarioEncontrado.email
        }));
        mostrarFeedback(`Bem-vindo a bordo, ${usuarioEncontrado.nome}! Redirecionando...`, 'success');
        setTimeout(() => {
            window.location.href = '../index.html';
        }, 900);
    } else {
        mostrarFeedback('E-mail ou senha incorretos. Verifique seus dados e tente novamente.', 'error');
    }
});
