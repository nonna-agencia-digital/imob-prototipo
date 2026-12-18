// Partes comuns do site: barra do protótipo, cabeçalho, rodapé, card de
// imóvel e o botão de WhatsApp com captação (como o widget do Arkanno CMS).

const PAGINA = document.body.dataset.page;

function protoBar() {
    return `<div class="proto-bar"><div class="wrap">
        <span><b>Protótipo para imobiliárias</b> · site da imobiliária, com domínio próprio</span>
        <nav><a href="../index.html">Início</a><a href="../painel/index.html">Painel</a><a href="../portal/index.html">Portal</a><a href="../app/index.html">App</a><button type="button" id="proto-reset">Restaurar dados</button></nav>
    </div></div>`;
}

function header() {
    const ativo = PAGINA === 'estoque' ? (params().finalidade ?? 'venda') : PAGINA;
    const link = (href, text, key) => `<a href="${href}" class="${ativo === key ? 'active' : ''}">${text}</a>`;
    return `
    <div class="top"><div class="wrap">
        <span><i class="ri-map-pin-line"></i> ${esc(IMOB.endereco)}</span>
        <span><i class="ri-time-line"></i> ${esc(IMOB.horario)}</span>
    </div></div>
    <header class="header"><div class="wrap">
        <a href="index.html" class="logo"><span class="logo-mark"><i class="ri-home-heart-fill"></i></span><span>${esc(IMOB.nome)}<small>${esc(IMOB.creci)}</small></span></a>
        <nav class="menu" id="menu">
            ${link('index.html', 'Início', 'home')}
            ${link('imoveis.html?finalidade=venda', 'Comprar', 'venda')}
            ${link('imoveis.html?finalidade=aluguel', 'Alugar', 'aluguel')}
            ${link('index.html#anuncie', 'Anuncie seu imóvel', '')}
            ${link('contato.html', 'Contato', 'contato')}
        </nav>
        <a class="btn btn-wa btn-sm" href="#" data-wa><i class="ri-whatsapp-line"></i> WhatsApp</a>
        <button class="menu-toggle" type="button" aria-label="Abrir o menu" onclick="document.getElementById('menu').classList.toggle('open')"><i class="ri-menu-line"></i></button>
    </div></header>`;
}

function footer() {
    return `<footer class="footer"><div class="wrap">
        <div class="cols">
            <div>
                <a href="index.html" class="logo"><span class="logo-mark"><i class="ri-home-heart-fill"></i></span><span>${esc(IMOB.nome)}</span></a>
                <p>${esc(IMOB.slogan)}. ${esc(IMOB.creci)}. Venda, locação e administração de imóveis.</p>
                <div class="social"><a href="#" aria-label="Instagram"><i class="ri-instagram-line"></i></a><a href="#" aria-label="Facebook"><i class="ri-facebook-fill"></i></a><a href="#" aria-label="YouTube"><i class="ri-youtube-fill"></i></a></div>
            </div>
            <div><h4>Navegação</h4><ul><li><a href="index.html">Início</a></li><li><a href="imoveis.html?finalidade=venda">Comprar</a></li><li><a href="imoveis.html?finalidade=aluguel">Alugar</a></li><li><a href="index.html#anuncie">Anuncie seu imóvel</a></li><li><a href="contato.html">Contato</a></li></ul></div>
            <div><h4>Tipos de imóvel</h4><ul>${TIPOS.map((c) => `<li><a href="imoveis.html?tipo=${encodeURIComponent(c)}">${c}</a></li>`).join('')}</ul></div>
            <div><h4>Atendimento</h4><ul><li>${esc(IMOB.telefone)}</li><li>${esc(IMOB.email)}</li><li>${esc(IMOB.endereco)}</li><li>${esc(IMOB.horario)}</li></ul></div>
        </div>
        <div class="bottom"><span>© ${new Date().getFullYear()} ${esc(IMOB.nome)}. Todos os direitos reservados.</span><span><a href="creditos.html">Créditos das fotos</a> · Site no Arkanno CMS · Nonna Agência Digital</span></div>
    </div></footer>`;
}

function waWidget() {
    return `<button class="wa-float" type="button" data-wa aria-label="Falar no WhatsApp"><i class="ri-whatsapp-line"></i></button>
    <div class="wa-box" id="wa-box" role="dialog" aria-label="WhatsApp">
        <header><i class="ri-whatsapp-line" style="font-size:28px"></i><div><b>${esc(IMOB.nome)}</b><div style="font-size:13px;opacity:.85">Responde em poucos minutos</div></div><button type="button" data-wa-close aria-label="Fechar">×</button></header>
        <form id="wa-form">
            <div class="bubble">Olá! 👋 Para agilizar seu atendimento, informe seu nome e telefone.</div>
            <div class="field"><input name="nome" required placeholder="Seu nome"></div>
            <div class="field"><input name="telefone" required placeholder="(49) 99999-9999" inputmode="tel" data-mask="tel"></div>
            <button class="btn btn-wa" type="submit"><i class="ri-whatsapp-line"></i> Iniciar conversa</button>
            <p class="note" style="margin:0">Seus dados ficam só com a imobiliária, para retornar seu contato.</p>
        </form>
    </div>`;
}

function cardImovel(v) {
    const foto = src(v.fotos[0]) ?? FOTO_VAZIA;
    const aluguel = v.finalidade === 'aluguel';
    return `<a class="card-v" href="imovel.html?id=${v.id}">
        <div class="photo"><img src="${esc(foto)}" alt="${esc(fmt.titulo(v))}" loading="lazy">
            ${aluguel ? '<span class="tag rent">Aluguel</span>' : v.destaque ? '<span class="tag">Destaque</span>' : ''}
            ${v.status === 'reservado' ? '<span class="tag dark">Com proposta</span>' : ''}
            <span class="tag right"><i class="ri-camera-line"></i> ${v.fotos.length}</span></div>
        <div class="body">
            <h3>${esc(fmt.titulo(v))}</h3>
            <div class="bairro"><i class="ri-map-pin-line"></i> ${esc(fmt.local(v))} · Cód. ${esc(v.codigo)}</div>
            <div class="specs"><span><i class="ri-ruler-2-line"></i>${fmt.m2(v.area)}</span>${v.quartos ? `<span><i class="ri-hotel-bed-line"></i>${v.quartos} ${v.quartos === 1 ? 'quarto' : 'quartos'}</span>` : ''}${v.banheiros ? `<span><i class="ri-drop-line"></i>${v.banheiros} ${v.banheiros === 1 ? 'banheiro' : 'banheiros'}</span>` : ''}${v.vagas ? `<span><i class="ri-parking-box-line"></i>${v.vagas} ${v.vagas === 1 ? 'vaga' : 'vagas'}</span>` : ''}</div>
            <div class="price"><b>${fmt.preco(v.preco)}${aluguel ? '<small>/mês</small>' : ''}</b><span class="btn btn-outline btn-sm">Ver detalhes</span></div>
        </div></a>`;
}

function toast(text, html = false, ms = 3000) {
    let t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.append(t); }
    t[html ? 'innerHTML' : 'textContent'] = text;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), ms);
}

// Todo contato do site vira lead no painel da própria imobiliária.
function leadCriado(lead) {
    toast(`<b>Lead criado no painel da imobiliária.</b> ${esc(lead.nome)} já aparece na Central de Comércio. <a href="../painel/lead.html?id=${lead.id}">Ver no painel</a>`, true, 6000);
}

// Máscara simples de telefone e dinheiro
function maskTel(v) {
    const d = v.replace(/\D/g, '').slice(0, 11);
    if (d.length <= 2) return d.length ? `(${d}` : '';
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}
document.addEventListener('input', (e) => {
    if (e.target.dataset.mask === 'tel') e.target.value = maskTel(e.target.value);
});

function montar() {
    document.body.insertAdjacentHTML('afterbegin', protoBar() + header());
    document.body.insertAdjacentHTML('beforeend', footer() + waWidget());

    document.getElementById('proto-reset').addEventListener('click', () => {
        if (confirm('Voltar os imóveis e os leads ao início do protótipo?')) { Store.reset(); location.reload(); }
    });

    // O WhatsApp pede nome e telefone antes, e o lead entra no painel na Central de Comércio.
    const box = document.getElementById('wa-box');
    document.addEventListener('click', (e) => {
        if (e.target.closest('[data-wa]')) { e.preventDefault(); box.classList.toggle('open'); box.querySelector('input').focus(); }
        if (e.target.closest('[data-wa-close]')) box.classList.remove('open');
    });
    document.getElementById('wa-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const f = new FormData(e.target);
        const imovel = PAGINA === 'imovel' ? Number(params().id) : null;
        const v = imovel ? Store.imovel(imovel) : null;
        // No produto, aqui abre o WhatsApp da imobiliária; no protótipo, a mensagem cai direto na caixa do painel.
        const texto = v ? `Olá! Tenho interesse no imóvel ${v.codigo}: ${fmt.nome(v)} (${fmt.valor(v)}). Ainda está disponível?` : `Olá! Vim pelo site da ${IMOB.nome}.`;
        const lead = Store.novoLead({ nome: f.get('nome'), telefone: f.get('telefone'), mensagem: texto, imovel, origem: 'site', temperatura: v ? 'quente' : 'morno' });
        box.classList.remove('open');
        e.target.reset();
        leadCriado(lead);
    });
}

montar();
