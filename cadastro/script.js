const cadastroForm = document.getElementById('cadastroForm');
const feedbackBox = document.getElementById('feedback-msg');
const cpfInput = document.getElementById('cpf');
const cepInput = document.getElementById('cep');
const estadoInput = document.getElementById('estado');

const mostrarFeedback = (mensagem, tipo) => {
    feedbackBox.textContent = mensagem;
    feedbackBox.className = `feedback-box ${tipo}`;
    feedbackBox.hidden = false;
    feedbackBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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

cpfInput.addEventListener('input', (e) => {
    let valor = e.target.value.replace(/\D/g, '').slice(0, 11);
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    e.target.value = valor;
});

cepInput.addEventListener('input', (e) => {
    let valor = e.target.value.replace(/\D/g, '').slice(0, 8);
    valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
    e.target.value = valor;
});

estadoInput.addEventListener('input', (e) => {
    e.target.value = e.target.value.toUpperCase().replace(/[^A-Z]/g, '');
});

cadastroForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const nascimento = document.getElementById('nascimento').value;
    const senha = document.getElementById('senha').value;
    const confirmarSenha = document.getElementById('confirmar-senha').value;
    const rg = document.getElementById('rg').value.trim();
    const cpf = cpfInput.value.trim();
    const cep = cepInput.value.trim();
    const endereco = document.getElementById('endereco').value.trim();
    const cidade = document.getElementById('cidade').value.trim();
    const estado = estadoInput.value.trim();
    const pais = document.getElementById('pais').value.trim();

    if (!nome || !email || !nascimento || !senha || !rg || !cpf || !cep || !endereco || !cidade || !estado || !pais) {
        mostrarFeedback('Por favor, preencha todos os campos obrigatórios.', 'error');
        return;
    }

    if (senha.length < 6) {
        mostrarFeedback('A senha precisa ter pelo menos 6 caracteres.', 'error');
        return;
    }

    if (senha !== confirmarSenha) {
        mostrarFeedback('As senhas digitadas não coincidem.', 'error');
        return;
    }

    const listaRecuperada = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const emailJaExiste = listaRecuperada.some((u) => u.email.trim().toLowerCase() === email);

    if (emailJaExiste) {
        mostrarFeedback('Este e-mail já está cadastrado na tripulação.', 'error');
        return;
    }

    const novaLista = [
        ...listaRecuperada,
        { nome, email, nascimento, senha, rg, cpf, cep, endereco, cidade, estado, pais }
    ];

    localStorage.setItem('usuarios', JSON.stringify(novaLista));
    mostrarFeedback('Cadastro realizado com sucesso! Redirecionando para o login...', 'success');

    setTimeout(() => {
        window.location.href = '../login/login.html';
    }, 1200);
});
