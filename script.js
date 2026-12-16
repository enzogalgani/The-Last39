const containerPai = document.getElementById('content');
const cartCountBadge = document.getElementById('cartCountBadge');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartTotalValue = document.getElementById('cartTotalValue');
const shippingValueEl = document.getElementById('shippingValue');
const couponInput = document.getElementById('couponInput');
const couponFeedback = document.getElementById('couponFeedback');
const authActionContainer = document.getElementById('authActionContainer');

const produtos = [
    {
        id: 'luffy',
        nome: 'Gear 5 Luffy',
        tripulacao: 'chapeus',
        tripulacaoLabel: 'Chapéus de Palha',
        descricao: 'Estátua detalhada do Capitão dos Chapéus de Palha em sua forma despertada do Deus do Sol Nika.',
        preco: 299.90,
        imagem: 'assets.img/Gear 5 luffy.jpg',
        garantia: 'Produto colecionável com acabamento premium em PVC e troca garantida.',
        detalhes: 'Altura: 22 cm • Material: PVC/ABS • Acompanha base expositora'
    },
    {
        id: 'chapeu',
        nome: 'Chapéu de Palha',
        tripulacao: 'chapeus',
        tripulacaoLabel: 'Chapéus de Palha',
        descricao: 'Chapéu de Palha clássico do Luffy, trançado artesanalmente com fita vermelha.',
        preco: 80.90,
        imagem: 'assets.img/Chapéu de palha.jpg',
        garantia: 'Palha trançada de alta durabilidade com fita vermelha clássica.',
        detalhes: 'Tamanho único • Circunferência: 58 cm • Uso: Cosplay ou dia a dia'
    },
    {
        id: 'gomu',
        nome: 'Gomu Gomu no Mi',
        tripulacao: 'chapeus',
        tripulacaoLabel: 'Chapéus de Palha',
        descricao: 'Réplica decorativa da famosa Akuma no Mi com espirais em alto-relevo e pintura metálica.',
        preco: 149.90,
        imagem: 'assets.img/Gomu Gomu.webp',
        garantia: 'Resina de alta densidade com proteção UV contra desbotamento.',
        detalhes: 'Diâmetro: 13 cm • Material: Resina • Acompanha suporte acrílico'
    },
    {
        id: 'bandeira',
        nome: 'Bandeira Jolly Roger',
        tripulacao: 'chapeus',
        tripulacaoLabel: 'Chapéus de Palha',
        descricao: 'Bandeira oficial dos Chapéus de Palha para decorar seu quarto, setup ou embarcação.',
        preco: 69.90,
        imagem: 'assets.img/Bandeira.png',
        garantia: 'Tecido reforçado com costura dupla e ilhós metálicos.',
        detalhes: 'Dimensões: 150 x 90 cm • Material: Poliéster Oxford • Lavável'
    }
];

let filtroAtual = 'todos';
let cupomAtivo = localStorage.getItem('cupomAtivo') || '';
let carrinho = JSON.parse(localStorage.getItem('carrinhoOnePiece')) || [];

const formatarMoeda = (valor) =>
    valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const mostrarToast = (mensagem) => {
    const toastEl = document.getElementById('storeToast');
    const toastBody = document.getElementById('storeToastBody');
    if (!toastEl || !toastBody) return;
    toastBody.textContent = mensagem;
    bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2400 }).show();
};

const atualizarUsuarioLogado = () => {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    if (usuarioLogado && usuarioLogado.nome) {
        const primeiroNome = usuarioLogado.nome.trim().split(' ')[0];
        authActionContainer.innerHTML = `
            <div class="d-flex align-items-center gap-2">
                <span class="small text-warning fw-semibold d-none d-md-inline">
                    <i class="bi bi-person-check-fill me-1"></i>Olá, ${primeiroNome}
                </span>
                <button type="button" id="logoutBtn" class="btn btn-outline-danger btn-sm">Sair</button>
            </div>
        `;
        document.getElementById('logoutBtn').addEventListener('click', () => {
            localStorage.removeItem('usuarioLogado');
            window.location.reload();
        });
    }
};

const inicializarTooltipsEPopovers = () => {
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => {
        bootstrap.Tooltip.getOrCreateInstance(el);
    });
    document.querySelectorAll('[data-bs-toggle="popover"]').forEach((el) => {
        bootstrap.Popover.getOrCreateInstance(el);
    });
};

const renderizarProdutos = () => {
    const filtrados = filtroAtual === 'todos'
        ? produtos
        : produtos.filter((p) => p.tripulacao === filtroAtual);

    containerPai.innerHTML = '';

    if (filtrados.length === 0) {
        containerPai.innerHTML = `
            <div class="col-12">
                <div class="widget text-center py-5">
                    <i class="bi bi-compass fs-1 text-warning d-block mb-2"></i>
                    <h5 class="text-warning fw-bold">Nenhum tesouro deste bando em estoque</h5>
                    <p class="text-secondary mb-3">Novos itens dos mares chegam em breve. Confira nossa coleção completa!</p>
                    <button type="button" class="btn btn-warning btn-sm fw-semibold text-dark" id="resetFilterBtn">
                        Ver todos os produtos
                    </button>
                </div>
            </div>
        `;
        document.getElementById('resetFilterBtn').addEventListener('click', () => aplicarFiltro('todos'));
        return;
    }

    filtrados.forEach((produto) => {
        containerPai.insertAdjacentHTML('beforeend', `
            <div class="col-sm-6 col-lg-6">
                <div class="card h-100 widget product-card text-white shadow">
                    <div class="product-img-wrapper">
                        <img src="${produto.imagem}" class="card-img-top product-card-img" alt="${produto.nome}">
                        <span class="crew-badge">${produto.tripulacaoLabel}</span>
                    </div>

                    <div class="card-body d-flex flex-column px-0 pb-0 pt-3">
                        <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                            <h3 class="h5 card-title text-warning mb-0 fw-bold">${produto.nome}</h3>
                            <span class="price">${formatarMoeda(produto.preco)}</span>
                        </div>
                        <p class="card-text text-light small mb-3">${produto.descricao}</p>

                        <div class="d-flex flex-wrap gap-2 mt-auto pt-2">
                            <button type="button" class="btn btn-warning fw-semibold text-dark btn-add-cart"
                                data-id="${produto.id}" data-bs-toggle="tooltip" data-bs-placement="top"
                                title="Adicionar ${produto.nome} ao baú">
                                <i class="bi bi-bag-plus-fill me-1"></i>Comprar
                            </button>

                            <button type="button" class="btn btn-outline-light btn-sm" data-bs-toggle="popover"
                                data-bs-placement="top" data-bs-trigger="focus" title="Detalhes de Qualidade"
                                data-bs-content="${produto.garantia}">
                                <i class="bi bi-shield-check me-1"></i>Garantia
                            </button>

                            <button class="btn btn-outline-warning btn-sm" type="button" data-bs-toggle="collapse"
                                data-bs-target="#collapse-${produto.id}" aria-expanded="false"
                                aria-controls="collapse-${produto.id}">
                                <i class="bi bi-info-circle me-1"></i>Especificações
                            </button>
                        </div>

                        <div class="collapse mt-3" id="collapse-${produto.id}">
                            <div class="card card-body bg-dark border-secondary border-opacity-50 text-light small">
                                ${produto.detalhes}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `);
    });

    document.querySelectorAll('.btn-add-cart').forEach((btn) => {
        btn.addEventListener('click', () => adicionarAoCarrinho(btn.dataset.id));
    });

    inicializarTooltipsEPopovers();
};

const aplicarFiltro = (crew) => {
    filtroAtual = crew;

    document.querySelectorAll('.crew-filter-btn').forEach((btn) => {
        const ativo = btn.dataset.crew === crew;
        btn.classList.toggle('btn-warning', ativo);
        btn.classList.toggle('text-dark', ativo);
        btn.classList.toggle('fw-semibold', ativo);
        btn.classList.toggle('btn-outline-warning', !ativo);
        btn.classList.toggle('active', ativo);
    });

    document.querySelectorAll('.crew-filter-link').forEach((link) => {
        link.classList.toggle('active', link.dataset.crew === crew);
    });

    renderizarProdutos();
};

const salvarCarrinho = () => {
    localStorage.setItem('carrinhoOnePiece', JSON.stringify(carrinho));
};

const adicionarAoCarrinho = (produtoId) => {
    const produto = produtos.find((p) => p.id === produtoId);
    if (!produto) return;

    const itemExistente = carrinho.find((item) => item.id === produtoId);
    if (itemExistente) {
        itemExistente.qtd += 1;
    } else {
        carrinho.push({ id: produto.id, nome: produto.nome, preco: produto.preco, imagem: produto.imagem, qtd: 1 });
    }

    salvarCarrinho();
    renderizarCarrinho();
    mostrarToast(`${produto.nome} adicionado ao seu baú!`);
};

const alterarQuantidade = (produtoId, delta) => {
    const item = carrinho.find((i) => i.id === produtoId);
    if (!item) return;

    item.qtd += delta;
    if (item.qtd <= 0) {
        carrinho = carrinho.filter((i) => i.id !== produtoId);
    }

    salvarCarrinho();
    renderizarCarrinho();
};

const renderizarCarrinho = () => {
    const totalItens = carrinho.reduce((acc, item) => acc + item.qtd, 0);
    cartCountBadge.textContent = totalItens;

    if (carrinho.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="text-center text-secondary py-5">
                <i class="bi bi-bag-x fs-1 d-block mb-2 text-warning opacity-75"></i>
                <p class="mb-0">Seu baú está vazio.<br>Adicione tesouros da loja!</p>
            </div>
        `;
        shippingValueEl.textContent = formatarMoeda(0);
        cartTotalValue.textContent = formatarMoeda(0);
        return;
    }

    cartItemsContainer.innerHTML = carrinho.map((item) => `
        <div class="d-flex align-items-center gap-3 p-2 mb-2 rounded-3 bg-black bg-opacity-25 border border-secondary border-opacity-25">
            <img src="${item.imagem}" alt="${item.nome}" class="rounded-2" style="width: 56px; height: 56px; object-fit: cover;">
            <div class="flex-grow-1 min-width-0">
                <div class="fw-semibold text-warning text-truncate">${item.nome}</div>
                <div class="small text-success fw-semibold">${formatarMoeda(item.preco * item.qtd)}</div>
            </div>
            <div class="d-flex align-items-center gap-1">
                <button class="btn btn-outline-secondary btn-sm px-2 py-0 cart-qty-btn" data-id="${item.id}" data-delta="-1">-</button>
                <span class="px-1 small fw-bold">${item.qtd}</span>
                <button class="btn btn-outline-secondary btn-sm px-2 py-0 cart-qty-btn" data-id="${item.id}" data-delta="1">+</button>
            </div>
        </div>
    `).join('');

    document.querySelectorAll('.cart-qty-btn').forEach((btn) => {
        btn.addEventListener('click', () => alterarQuantidade(btn.dataset.id, Number(btn.dataset.delta)));
    });

    const subtotal = carrinho.reduce((acc, item) => acc + item.preco * item.qtd, 0);
    const freteGratis = cupomAtivo === 'GEAR5' && subtotal >= 199;
    const frete = freteGratis ? 0 : 24.90;

    shippingValueEl.textContent = freteGratis ? 'Grátis (GEAR5)' : formatarMoeda(frete);
    shippingValueEl.className = freteGratis ? 'text-success fw-semibold' : '';
    cartTotalValue.textContent = formatarMoeda(subtotal + frete);

    if (cupomAtivo === 'GEAR5') {
        couponInput.value = 'GEAR5';
        couponFeedback.innerHTML = subtotal >= 199
            ? '<span class="text-success"><i class="bi bi-check-circle me-1"></i>Cupom GEAR5 aplicado! Frete grátis ativado.</span>'
            : `<span class="text-warning"><i class="bi bi-info-circle me-1"></i>Faltam ${formatarMoeda(199 - subtotal)} para frete grátis com GEAR5.</span>`;
    }
};

document.querySelectorAll('.crew-filter-btn, .crew-filter-link').forEach((el) => {
    el.addEventListener('click', () => aplicarFiltro(el.dataset.crew));
});

document.getElementById('copyCouponBtn').addEventListener('click', () => {
    navigator.clipboard?.writeText('GEAR5');
    cupomAtivo = 'GEAR5';
    localStorage.setItem('cupomAtivo', 'GEAR5');
    renderizarCarrinho();
    mostrarToast('Cupom GEAR5 copiado e aplicado ao seu baú!');
});

document.getElementById('applyCouponBtn').addEventListener('click', () => {
    const codigo = couponInput.value.trim().toUpperCase();
    if (codigo === 'GEAR5') {
        cupomAtivo = 'GEAR5';
        localStorage.setItem('cupomAtivo', 'GEAR5');
        renderizarCarrinho();
    } else {
        cupomAtivo = '';
        localStorage.removeItem('cupomAtivo');
        couponFeedback.innerHTML = '<span class="text-danger">Cupom inválido. Tente GEAR5.</span>';
        renderizarCarrinho();
    }
});

document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (carrinho.length === 0) {
        mostrarToast('Adicione pelo menos um item ao baú antes de finalizar.');
        return;
    }
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    if (!usuarioLogado) {
        mostrarToast('Faça login para concluir seu pedido!');
        setTimeout(() => {
            window.location.href = './login/login.html';
        }, 1200);
        return;
    }
    carrinho = [];
    salvarCarrinho();
    renderizarCarrinho();
    mostrarToast(`Pedido confirmado, ${usuarioLogado.nome}! Obrigado por navegar conosco.`);
});

atualizarUsuarioLogado();
renderizarProdutos();
renderizarCarrinho();
