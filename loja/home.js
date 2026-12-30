// A página inicial de cada estilo. As partes que se repetem (busca, tipos de imóvel,
// destaques, diferenciais, anuncie seu imóvel e avaliações) são as mesmas peças, em
// outra ordem e com outro visual: é o que cada estilo do Kit Imóveis monta no Arkanno CMS.

const todos = Store.publicados();
// Os destaques primeiro, completados pelos mais recentes até fechar 6.
const destaques = [...todos.filter((v) => v.destaque), ...todos.filter((v) => !v.destaque)].slice(0, 6);
const contarTipo = (t) => todos.filter((v) => v.tipo === t).length;
const ICONES = { Casa: 'ri-home-4-line', Apartamento: 'ri-building-line', Sobrado: 'ri-home-3-line', Cobertura: 'ri-building-4-line', 'Chácara': 'ri-plant-line', Terreno: 'ri-landscape-line', 'Sala comercial': 'ri-store-2-line' };
const DIFERENCIAIS = [
    ['ri-file-shield-2-line', 'Documentação conferida', 'Matrícula, certidões e IPTU verificados antes de cada anúncio.'],
    ['ri-bank-line', 'Financiamento e FGTS', 'Cuidamos da simulação e do processo com os principais bancos.'],
    ['ri-calendar-check-line', 'Visita no seu horário', 'Agende pelo site ou WhatsApp, inclusive aos sábados.'],
    ['ri-exchange-line', 'Aceitamos permuta', 'Seu imóvel, terreno ou carro podem entrar na negociação.'],
];
const AVALIACOES = [
    ['A Bruna entendeu exatamente o que a gente procurava. Visitamos três casas e fechamos a segunda, com o financiamento aprovado em duas semanas.', 'Carla Menezes', 'Comprou uma casa no Alvorada'],
    ['Aluguei meu apartamento em 12 dias. Fizeram as fotos, cuidaram do contrato e da vistoria.', 'Lucas Ferreira', 'Proprietário no Centro'],
    ['Aceitaram meu terreno na permuta e resolveram toda a documentação. Transparência do começo ao fim.', 'Fernanda Alves', 'Comprou um apartamento na Matriz'],
];
const opcoes = (lista) => lista.map((x) => `<option>${esc(x)}</option>`).join('');

const P = {
    busca: () => `<div class="tabs" id="tabs"><button type="button" class="on" data-fin="venda">Comprar</button><button type="button" data-fin="aluguel">Alugar</button></div>
        <form action="imoveis.html" id="busca">
            <input type="hidden" name="finalidade" value="venda">
            <div class="field"><label for="b-tipo">Tipo</label><select id="b-tipo" name="tipo"><option value="">Todos</option>${opcoes(TIPOS)}</select></div>
            <div class="field"><label for="b-bairro">Bairro</label><select id="b-bairro" name="bairro"><option value="">Todos</option>${opcoes(BAIRROS)}</select></div>
            <div class="field"><label for="b-quartos">Quartos</label><select id="b-quartos" name="quartos"><option value="">Qualquer</option><option value="1">1 ou mais</option><option value="2">2 ou mais</option><option value="3">3 ou mais</option><option value="4">4 ou mais</option></select></div>
            <div class="field"><label for="b-preco">Valor até</label><select id="b-preco" name="preco_max"></select></div>
            <button class="btn btn-accent" type="submit"><i class="ri-search-line"></i> Buscar <span id="b-count"></span></button>
        </form>`,
    tipos: () => TIPOS.map((c) => { const n = contarTipo(c); return `<a class="cat" href="imoveis.html?tipo=${encodeURIComponent(c)}"><i class="${ICONES[c]}"></i><b>${c}</b><span>${n} ${n === 1 ? 'imóvel' : 'imóveis'}</span></a>`; }).join(''),
    diferenciais: () => DIFERENCIAIS.map(([i, t, d]) => `<div class="benefit"><i class="${i}"></i><h3>${t}</h3><p>${d}</p></div>`).join(''),
    avaliacoes: () => AVALIACOES.map(([t, n, c]) => `<div class="review"><div class="stars">★★★★★</div><p>${t}</p><b>${n}</b><span>${c}</span></div>`).join(''),
    anuncie: (titulo = 'Quer vender ou alugar seu imóvel?') => `<div class="cta">
        <div><h2>${titulo}</h2><p>Avaliamos sem custo pelo valor de mercado do bairro e anunciamos no site, no portal e nas redes. Um corretor responde em até 1 hora.</p></div>
        <form id="form-anuncie">
            <div class="field"><label>Seu nome</label><input name="nome" required></div>
            <div class="field"><label>WhatsApp</label><input name="telefone" required data-mask="tel" inputmode="tel"></div>
            <div class="field"><label>Tipo</label><select name="tipo">${opcoes(TIPOS)}</select></div>
            <div class="field"><label>Bairro</label><select name="bairro">${opcoes(BAIRROS)}</select></div>
            <div class="field"><label>Quero</label><select name="finalidade"><option value="venda">Vender</option><option value="aluguel">Alugar</option></select></div>
            <div class="field"><label>Valor que espera (R$)</label><input name="valor" inputmode="numeric" placeholder="Ex.: 650.000"></div>
            <button class="btn btn-accent full" type="submit">Quero uma avaliação</button>
            <div class="ok-msg full" id="anuncie-ok">Recebemos! Um corretor vai falar com você em até 1 hora.</div>
        </form></div>`,
    cabeca: (kicker, titulo, texto = '', acao = '') => `<div class="section-head"><div><span class="kicker">${kicker}</span><h2>${titulo}</h2>${texto ? `<p>${texto}</p>` : ''}</div>${acao}</div>`,
};

const HOME = {
    classico: () => `
    <section class="hero"><div class="wrap">
        <span class="eyebrow">Há 18 anos em Videira</span>
        <h1>O lugar certo para <em>a sua próxima casa</em>.</h1>
        <p>Casas, apartamentos e terrenos à venda e para alugar em Videira e região, com corretor do primeiro clique até a entrega das chaves.</p>
        <div class="hero-actions"><a class="btn btn-accent" href="imoveis.html?finalidade=venda"><i class="ri-home-4-line"></i> Quero comprar</a><a class="btn btn-outline btn-on-dark" href="imoveis.html?finalidade=aluguel"><i class="ri-key-2-line"></i> Quero alugar</a></div>
    </div></section>
    <div class="search"><div class="wrap">${P.busca()}</div></div>
    <section class="section"><div class="wrap">${P.cabeca('Tipos de imóvel', 'O que você procura?')}<div class="cats">${P.tipos()}</div></div></section>
    <section class="section alt"><div class="wrap">${P.cabeca('Destaques', 'Imóveis selecionados', 'Escolhidos pela nossa equipe de corretores.', '<a class="btn btn-dark" href="imoveis.html">Ver todos os imóveis <i class="ri-arrow-right-line"></i></a>')}<div class="grid" id="destaques"></div></div></section>
    <section class="section" id="diferenciais"><div class="wrap">${P.cabeca(`Por que a ${esc(IMOB.nome.split(' ')[0])}`, 'Negócio seguro do começo ao fim')}<div class="benefits">${P.diferenciais()}</div></div></section>
    <section class="section alt" id="anuncie"><div class="wrap">${P.anuncie()}</div></section>
    <section class="section"><div class="wrap">${P.cabeca('Avaliações', 'Quem fechou negócio, recomenda', 'Nota 4,9 no Google, com mais de 240 avaliações.')}<div class="reviews">${P.avaliacoes()}</div></div></section>`,

    alto: () => {
        const colecao = [...todos].filter((v) => v.finalidade === 'venda').sort((a, b) => b.preco - a.preco).slice(0, 4);
        return `
    <section class="a-hero"><div class="wrap">
        <span class="a-eyebrow">${esc(IMOB.nome)} · ${esc(IMOB.cidade)}</span>
        <h1>Imóveis que contam<br><em>a sua história.</em></h1>
        <p>Uma curadoria de casas, coberturas e apartamentos de alto padrão, com atendimento reservado e visitas com hora marcada.</p>
        <div class="hero-actions"><a class="btn btn-accent" href="imoveis.html?finalidade=venda">Conhecer a coleção</a><a class="btn btn-ghost" href="#anuncie">Avaliar meu imóvel</a></div>
    </div></section>
    <div class="a-busca"><div class="wrap">${P.busca()}</div></div>
    <section class="section"><div class="wrap">
        <div class="a-titulo"><span class="kicker">Coleção</span><h2>Residências em destaque</h2><p>Selecionadas pela nossa equipe, com documentação conferida.</p></div>
        <div class="grid grid-2" id="colecao">${colecao.map(cardImovel).join('')}</div>
        <div class="a-centro"><a class="btn btn-outline" href="imoveis.html?finalidade=venda">Ver todos os imóveis à venda <i class="ri-arrow-right-line"></i></a></div>
    </div></section>
    <section class="section alt" id="diferenciais"><div class="wrap a-split">
        <img src="../assets/img/casa-moderna-2.jpg" alt="" loading="lazy">
        <div><span class="kicker">Atendimento reservado</span><h2>Do primeiro contato à entrega das chaves</h2>
            <ul class="a-lista">${DIFERENCIAIS.map(([i, t, d]) => `<li><i class="${i}"></i><div><b>${t}</b><span>${d}</span></div></li>`).join('')}</ul>
            <a class="btn btn-accent" href="contato.html">Falar com um corretor</a></div>
    </div></section>
    <section class="section"><div class="wrap"><div class="a-titulo"><span class="kicker">Bairros</span><h2>Onde estão os nossos imóveis</h2></div><div class="a-bairros">${BAIRROS.map((b) => { const n = todos.filter((v) => v.bairro === b).length; return `<a href="imoveis.html?bairro=${encodeURIComponent(b)}">${esc(b)}<span>${n} ${n === 1 ? 'imóvel' : 'imóveis'}</span></a>`; }).join('')}</div></div></section>
    <section class="section alt"><div class="wrap a-depoimento"><div class="stars">★★★★★</div><blockquote>“${AVALIACOES[0][0]}”</blockquote><b>${AVALIACOES[0][1]}</b><span>${AVALIACOES[0][2]} · nota 4,9 no Google</span></div></section>
    <section class="section" id="anuncie"><div class="wrap">${P.anuncie('Seu imóvel merece a mesma atenção')}</div></section>`;
    },

    busca: () => `
    <div class="b-faixa"><div class="wrap"><i class="ri-bank-line"></i> <b>Feirão da casa própria:</b> simulação grátis com FGTS e entrada facilitada. <a href="#diferenciais">Saiba mais</a></div></div>
    <section class="b-home"><div class="wrap">
        <div class="b-topo">
            <div><h1>Imóveis em ${esc(IMOB.cidade.split(' - ')[0])} e região</h1><p><b>${todos.length} imóveis</b> à venda e para alugar, com documentação conferida.</p></div>
            <div class="field b-ordem"><label for="b-ordem">Ordenar</label><select id="b-ordem"><option value="recentes">Mais recentes</option><option value="menor">Menor valor</option><option value="maior">Maior valor</option><option value="area">Maior área</option><option value="m2">Menor valor do m²</option></select></div>
        </div>
        <div class="chips b-fins" id="b-fins"></div>
        <div class="chips b-tipos" id="b-tipos"></div>
        <div class="grid grid-4" id="b-lista"></div>
        <div class="b-mais"><a class="btn btn-dark" href="imoveis.html"><i class="ri-filter-3-line"></i> Ver todos os imóveis com os filtros</a></div>
    </div></section>
    <section class="b-vantagens" id="diferenciais"><div class="wrap">${DIFERENCIAIS.map(([i, t, d]) => `<div><i class="${i}"></i><b>${t}</b><span>${d}</span></div>`).join('')}</div></section>
    <section class="section alt" id="anuncie"><div class="wrap">${P.anuncie('Anuncie seu imóvel com a gente')}</div></section>
    <section class="section"><div class="wrap">${P.cabeca('Avaliações', 'Quem fechou negócio, recomenda', 'Nota 4,9 no Google, com mais de 240 avaliações.')}<div class="reviews">${P.avaliacoes()}</div></div></section>`,

    moderno: () => `
    <section class="m-hero"><div class="wrap m-hero-grid">
        <div>
            <span class="m-badge"><i></i> ${todos.length} imóveis disponíveis agora</span>
            <h1>Seu novo endereço <span class="m-grad">começa aqui.</span></h1>
            <p>Casas e apartamentos para comprar ou alugar, com simulação de financiamento, visita no seu horário e tudo pelo WhatsApp.</p>
            <form class="m-search" action="imoveis.html" role="search">
                <select name="finalidade" aria-label="Comprar ou alugar"><option value="venda">Comprar</option><option value="aluguel">Alugar</option></select>
                <select name="tipo" aria-label="Tipo"><option value="">Qualquer tipo</option>${opcoes(TIPOS)}</select>
                <button class="btn btn-accent" type="submit"><i class="ri-search-line"></i> Buscar</button>
            </form>
            <div class="m-rapido">${TIPOS.filter(contarTipo).slice(0, 5).map((c) => `<a href="imoveis.html?tipo=${encodeURIComponent(c)}"><i class="${ICONES[c]}"></i> ${c}</a>`).join('')}</div>
        </div>
        <div class="m-visual"><img src="../assets/img/casa-jardim-1.jpg" alt="">
            <div class="m-flutua a"><i class="ri-bank-line"></i><div><b>Financiamento e FGTS</b><span>simulação sem custo</span></div></div>
            <div class="m-flutua b"><i class="ri-file-shield-2-line"></i><div><b>Documentação conferida</b><span>em todos os imóveis</span></div></div>
        </div>
    </div></section>
    <section class="section"><div class="wrap">
        ${P.cabeca('Destaques', 'Os mais procurados', '', '<div class="m-setas"><button type="button" data-rolar="-1" aria-label="Anteriores"><i class="ri-arrow-left-line"></i></button><button type="button" data-rolar="1" aria-label="Próximos"><i class="ri-arrow-right-line"></i></button></div>')}
        <div class="m-carrossel" id="destaques"></div>
    </div></section>
    <section class="section" id="diferenciais"><div class="wrap m-duo">
        <div class="m-bloco m-sim">
            <span class="kicker">Simulador</span><h3>Quanto fica a parcela?</h3>
            <div class="field"><label for="m-valor">Valor do imóvel: <b id="m-valor-txt"></b></label><input type="range" id="m-valor" min="150000" max="2000000" step="10000" value="600000"></div>
            <div class="field"><label for="m-entrada">Entrada: <b id="m-entrada-txt"></b></label><input type="range" id="m-entrada" min="20" max="70" step="5" value="30"></div>
            <div class="chips" id="m-meses">${[180, 240, 300, 360].map((m) => `<button type="button" class="chip ${m === 360 ? 'on' : ''}" data-m="${m}">${m / 12} anos</button>`).join('')}</div>
            <div class="m-resultado"><span>Primeira parcela estimada (SAC)</span><b id="m-parcela"></b><a class="btn btn-wa btn-sm" href="#" data-wa><i class="ri-whatsapp-line"></i> Quero simular de verdade</a></div>
        </div>
        <div class="m-bloco m-troca"><span class="kicker">Proprietário</span><h3>Quanto vale o seu imóvel?</h3><p>Avaliamos pelo valor de mercado do bairro e anunciamos no site, no portal e nas redes.</p>
            <div class="benefits m-mini">${P.diferenciais()}</div><a class="btn btn-dark" href="#anuncie">Quero uma avaliação</a></div>
    </div></section>
    <section class="section alt" id="anuncie"><div class="wrap">${P.anuncie()}</div></section>
    <section class="section"><div class="wrap">${P.cabeca('Avaliações', 'Quem fechou negócio, recomenda', 'Nota 4,9 no Google, com mais de 240 avaliações.')}<div class="reviews">${P.avaliacoes()}</div></div></section>`,
};

document.getElementById('home').innerHTML = HOME[ESTILO]();
const $ = (id) => document.getElementById(id);

const caixaDestaques = $('destaques');
if (caixaDestaques) caixaDestaques.innerHTML = destaques.map(cardImovel).join('');

// Abas Comprar / Alugar: trocam as faixas de valor e a contagem.
const busca = $('busca');
if (busca) {
    const faixas = { venda: [300000, 500000, 800000, 1200000], aluguel: [1500, 2500, 3500, 5000] };
    const contar = () => {
        const f = Object.fromEntries(new FormData(busca));
        const n = todos.filter((v) => v.finalidade === f.finalidade && (!f.tipo || v.tipo === f.tipo) && (!f.bairro || v.bairro === f.bairro) && (!f.quartos || v.quartos >= Number(f.quartos)) && (!f.preco_max || v.preco <= Number(f.preco_max))).length;
        $('b-count').textContent = `(${n})`;
    };
    const setFin = (fin) => {
        busca.finalidade.value = fin;
        $('tabs').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.fin === fin));
        $('b-preco').innerHTML = '<option value="">Qualquer valor</option>' + faixas[fin].map((n) => `<option value="${n}">${fin === 'aluguel' ? `${fmt.preco(n)}/mês` : fmt.mil(n)}</option>`).join('');
        contar();
    };
    $('tabs').onclick = (e) => { const b = e.target.closest('button'); if (b) setFin(b.dataset.fin); };
    busca.addEventListener('change', contar);
    busca.addEventListener('submit', () => [...busca.elements].forEach((el) => { if (!el.value) el.disabled = true; }));
    setFin('venda');
}

// Busca primeiro: a grade de todos os imóveis, filtrada por finalidade e tipo ali mesmo.
const lista = $('b-lista');
if (lista) {
    let fin = '';
    let tipo = '';
    const ordem = $('b-ordem');
    const naFin = () => todos.filter((v) => !fin || v.finalidade === fin);
    const desenhar = () => {
        $('b-fins').innerHTML = [['', 'Todos'], ['venda', 'Comprar'], ['aluguel', 'Alugar']].map(([k, t]) => `<button type="button" class="chip ${k === fin ? 'on' : ''}" data-f="${k}">${t} <span>${todos.filter((v) => !k || v.finalidade === k).length}</span></button>`).join('');
        $('b-tipos').innerHTML = TIPOS.filter((t) => naFin().some((v) => v.tipo === t)).map((t) => `<button type="button" class="chip ${t === tipo ? 'on' : ''}" data-t="${esc(t)}">${t} <span>${naFin().filter((v) => v.tipo === t).length}</span></button>`).join('');
        const ordens = { menor: (a, b) => a.preco - b.preco, maior: (a, b) => b.preco - a.preco, area: (a, b) => b.area - a.area, m2: (a, b) => a.preco / a.area - b.preco / b.area, recentes: (a, b) => b.criado.localeCompare(a.criado) };
        lista.innerHTML = naFin().filter((v) => !tipo || v.tipo === tipo).sort(ordens[ordem.value]).slice(0, 12).map(cardImovel).join('');
    };
    $('b-fins').addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (b) { fin = b.dataset.f; tipo = ''; desenhar(); } });
    $('b-tipos').addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (b) { tipo = b.dataset.t === tipo ? '' : b.dataset.t; desenhar(); } });
    ordem.addEventListener('input', desenhar);
    desenhar();
}

// Moderno: o carrossel dos destaques e o simulador de financiamento (tabela SAC).
document.querySelectorAll('[data-rolar]').forEach((b) => b.addEventListener('click', () => {
    caixaDestaques.scrollBy({ left: Number(b.dataset.rolar) * caixaDestaques.clientWidth * 0.8, behavior: 'smooth' });
}));
const valor = $('m-valor');
if (valor) {
    let meses = 360;
    const entrada = $('m-entrada');
    const calcular = () => {
        const v = Number(valor.value);
        const e = (v * Number(entrada.value)) / 100;
        const financiado = v - e;
        const taxa = 0.0095; // ao mês
        $('m-valor-txt').textContent = fmt.preco(v);
        $('m-entrada-txt').textContent = `${fmt.preco(e)} (${entrada.value}%)`;
        $('m-parcela').textContent = fmt.preco(financiado / meses + financiado * taxa);
    };
    $('m-meses').addEventListener('click', (ev) => {
        const b = ev.target.closest('.chip');
        if (!b) return;
        meses = Number(b.dataset.m);
        document.querySelectorAll('#m-meses .chip').forEach((c) => c.classList.toggle('on', c === b));
        calcular();
    });
    [valor, entrada].forEach((el) => el.addEventListener('input', calcular));
    calcular();
}

// "Anuncie seu imóvel": vira uma captação no painel, separada dos leads de compra.
$('form-anuncie').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const c = Store.novaCaptacao({ nome: f.nome, telefone: f.telefone, tipo: f.tipo, bairro: f.bairro, finalidade: f.finalidade, valor: Number(String(f.valor).replace(/\D/g, '')) || 0, origem: 'site', obs: 'Pediu avaliação pelo formulário do site.' });
    toast(`<b>Captação criada no painel.</b> ${esc(c.nome)} aparece em Captação para o corretor avaliar. <a href="../painel/captacao.html">Ver no painel</a>`, true, 6000);
    e.target.querySelectorAll('.field, button').forEach((el) => { el.style.display = 'none'; });
    $('anuncie-ok').classList.add('show');
});
