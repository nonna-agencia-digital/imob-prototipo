// Partes comuns do portal: barra do protótipo, cabeçalho, rodapé, card de anúncio,
// selo de preço contra o m² da região e o assistente que entende a busca em texto livre.

// Os destaques da Habitat são ligados no painel da imobiliária (No portal).
const DESTAQUES = new Set(JSON.parse(localStorage.getItem('vi-destaques') ?? '[1,6]'));
const ANUNCIOS = anunciosPortal().map((a) => (a.loja === 'habitat' ? { ...a, destaque: DESTAQUES.has(a.id) } : a)).map((a) => {
    const loja = imobRede(a.loja);
    // A média vem da carteira pública de todas as imobiliárias (mesmo tipo, bairro e área); aqui ela é simulada.
    const h = [...a.uid].reduce((s, c) => s + c.charCodeAt(0), 0);
    const media = a.loja === 'habitat' ? a.mercado.media : Math.round((a.preco * (0.96 + (h % 9) / 100)) / 100) * 100;
    return { ...a, lojaNome: loja.nome, uf: loja.uf, media };
});
const anuncio = (uid) => ANUNCIOS.find((a) => a.uid === uid);
const CIDADES = [...new Set(IMOBS_REDE.map((l) => l.cidade))];
const marcaPortal = () => `${PORTAL.marca[0]}<b>${PORTAL.marca[1]}</b><em class="vertical">${PORTAL.vertical}</em>`;
const semAcento = (t) => String(t ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function seloPreco(a) {
    const d = a.preco / a.media - 1;
    if (d <= -0.02) return `<span class="selo bom"><i class="ri-arrow-down-line"></i> Bom preço</span>`;
    if (d <= 0.02) return `<span class="selo justo"><i class="ri-scales-3-line"></i> Preço justo</span>`;
    return `<span class="selo acima"><i class="ri-arrow-up-line"></i> Acima da média</span>`;
}

function protoBar() {
    return `<div class="proto-bar"><div class="wrap">
        <span><b>Protótipo ${esc(PORTAL.nome)}</b> · portal que junta os imóveis dos sites das imobiliárias</span>
        <nav><a href="../index.html">Início</a><a href="../loja/index.html">Site da imobiliária</a><a href="../painel/index.html">Painel</a><a href="../app/index.html">App</a><button type="button" id="proto-reset">Restaurar dados</button></nav>
    </div></div>`;
}

function header() {
    return `<header class="header"><div class="wrap">
        <a href="index.html" class="logo"><span class="logo-mark"><i class="ri-home-smile-fill"></i></span><span>${marcaPortal()}</span></a>
        <form class="busca-mini" action="busca.html"><i class="ri-sparkling-2-line"></i><input name="q" placeholder="Descreva o imóvel que você procura" value="${esc(params().q ?? '')}"></form>
        <nav><a href="busca.html?fin=venda">Comprar</a><a href="busca.html?fin=aluguel">Alugar</a><a href="index.html#imobiliarias">Imobiliárias</a><a href="index.html#anunciar">Para imobiliárias</a></nav>
    </div></header>`;
}

function footer() {
    return `<footer class="footer"><div class="wrap">
        <div class="cols">
            <div><a href="index.html" class="logo"><span class="logo-mark"><i class="ri-home-smile-fill"></i></span><span>${marcaPortal()}</span></a>
                <p>Os imóveis das melhores imobiliárias da região, num lugar só. Cada anúncio vem direto do site da imobiliária, sempre atualizado.</p></div>
            <div><h4>Tipos</h4><ul>${TIPOS.slice(0, 5).map((c) => `<li><a href="busca.html?tipo=${encodeURIComponent(c)}">${c}</a></li>`).join('')}</ul></div>
            <div><h4>Cidades</h4><ul>${CIDADES.map((c) => `<li><a href="busca.html?cidade=${encodeURIComponent(c)}">${c}</a></li>`).join('')}</ul></div>
            <div><h4>Para imobiliárias</h4><ul><li><a href="index.html#anunciar">Como anunciar</a></li><li><a href="../painel/login.html">Entrar no painel</a></li><li>Site, leads e anúncios num só lugar</li></ul></div>
        </div>
        <div class="bottom"><span>© ${new Date().getFullYear()} ${esc(PORTAL.nome)} · protótipo com dados fictícios</span><span>O portal não guarda leads: cada contato vai para o painel da imobiliária.</span></div>
    </div></footer>`;
}

// O comparador (comparar.js): imóveis de imobiliárias diferentes, lado a lado.
const COMPARAR_CFG = {
    chave: 'imob-portal-comparar', max: 4, nome: { um: 'imóvel', varios: 'imóveis' },
    pagina: 'comparar.html', lista: 'busca.html',
    botoes: { ir: 'btn btn-brand btn-sm', ver: 'btn btn-ghost btn-sm', vazio: 'btn btn-brand' },
    item: (uid) => anuncio(uid) ?? null,
    resumo: (a) => ({ titulo: fmt.titulo(a), sub: `${fmt.local(a)} · Cód. ${a.codigo}`, foto: src(a.fotos[0]) ?? FOTO_VAZIA, href: `imovel.html?uid=${encodeURIComponent(a.uid)}`, preco: `${fmt.preco(a.preco)}${a.finalidade === 'aluguel' ? '<small>/mês</small>' : ''}`, selo: FINALIDADES[a.finalidade] }),
    grupos: [
        { titulo: 'Valores', campos: [
            { rotulo: 'Finalidade', texto: (v) => FINALIDADES[v.finalidade] },
            { rotulo: 'Valor', texto: (v) => fmt.valor(v), num: (v) => v.preco, melhor: 'menor', porGrupo: (v) => v.finalidade },
            { rotulo: 'Valor do m²', texto: (v) => (v.area ? fmt.preco(v.preco / v.area) : null), num: (v) => (v.area ? Math.round(v.preco / v.area) : null), melhor: 'menor', porGrupo: (v) => `${v.finalidade}` },
            { rotulo: 'Condomínio', texto: (v) => (v.condominio ? `${fmt.preco(v.condominio)}/mês` : 'Não tem'), num: (v) => v.condominio, melhor: 'menor' },
            { rotulo: 'IPTU', texto: (v) => (v.iptu ? fmt.preco(v.iptu) + (v.finalidade === 'aluguel' ? '/mês' : '/ano') : '—'), num: (v) => v.iptu, melhor: 'menor', porGrupo: (v) => v.finalidade },
            { rotulo: 'Comparado com o bairro', texto: (a) => { const d = a.preco / a.media - 1; return d <= -0.02 ? `Bom preço (${fmt.pct(-d)} abaixo)` : d <= 0.02 ? 'Preço justo' : `Acima da média (${fmt.pct(d)})`; }, num: (a) => Math.round((a.preco / a.media - 1) * 1000), melhor: 'menor' },
        ] },
        { titulo: 'Imobiliária', campos: [
            { rotulo: 'Imobiliária', texto: (a) => a.lojaNome },
            { rotulo: 'Nota', texto: (a) => `${imobRede(a.loja).nota.toLocaleString('pt-BR')} ★`, num: (a) => imobRede(a.loja).nota, melhor: 'maior' },
        ] },
        { titulo: 'Imóvel', campos: [
            { rotulo: 'Tipo', texto: (v) => v.tipo },
            { rotulo: 'Bairro', texto: (v) => fmt.local(v) },
            { rotulo: 'Área construída', texto: (v) => (v.area ? fmt.m2(v.area) : null), num: (v) => v.area, melhor: 'maior' },
            { rotulo: 'Terreno', texto: (v) => (v.terreno ? fmt.m2(v.terreno) : null), num: (v) => v.terreno, melhor: 'maior' },
            { rotulo: 'Quartos', texto: (v) => String(v.quartos || '—'), num: (v) => v.quartos, melhor: 'maior' },
            { rotulo: 'Suítes', texto: (v) => String(v.suites || '—'), num: (v) => v.suites, melhor: 'maior' },
            { rotulo: 'Banheiros', texto: (v) => String(v.banheiros || '—'), num: (v) => v.banheiros, melhor: 'maior' },
            { rotulo: 'Vagas', texto: (v) => String(v.vagas || '—'), num: (v) => v.vagas, melhor: 'maior' },
            { rotulo: 'Código', texto: (v) => v.codigo },
        ] },
        { titulo: 'Características', opcoes: (v) => v.caracteristicas ?? [] },
    ],
};

function cardAnuncio(a) {
    const aluguel = a.finalidade === 'aluguel';
    return `<a class="card-v" href="imovel.html?uid=${encodeURIComponent(a.uid)}">
        <div class="photo"><img src="${esc(src(a.fotos[0]) ?? FOTO_VAZIA)}" alt="${esc(fmt.titulo(a))}" loading="lazy">
            ${a.destaque ? '<span class="tag">Destaque</span>' : ''}
            ${aluguel ? '<span class="tag ink right">Aluguel</span>' : a.status === 'reservado' ? '<span class="tag ink right">Com proposta</span>' : ''}${Comparar.botao(a.uid)}</div>
        <div class="body">
            <h3>${esc(fmt.titulo(a))}</h3>
            <div class="versao">${esc(a.bairro)}, ${esc(a.cidade)}</div>
            <div class="specs"><span>${fmt.m2(a.area)}</span>${a.quartos ? `<span>${a.quartos} ${a.quartos === 1 ? 'quarto' : 'quartos'}</span>` : ''}${a.vagas ? `<span>${a.vagas} ${a.vagas === 1 ? 'vaga' : 'vagas'}</span>` : ''}</div>
            <div class="preco">${fmt.preco(a.preco)}${aluguel ? '<small>/mês</small>' : ''}</div>
            <div>${seloPreco(a)}</div>
            <div class="loja"><span><b>${esc(a.lojaNome)}</b></span><span class="estrelas"><i class="ri-star-fill"></i> ${imobRede(a.loja).nota.toLocaleString('pt-BR')}</span></div>
        </div></a>`;
}

// O assistente lê o pedido em português e transforma em filtros.
function interpretar(texto) {
    const t = semAcento(texto);
    const f = {};
    const chips = [];
    if (/alug|locac|locar/.test(t)) f.fin = 'aluguel';
    else if (/compr|venda|financ/.test(t)) f.fin = 'venda';
    const tipos = [[/cobertura/, 'Cobertura'], [/\bapto?\b|apartamento|\bap\b|studio|kitnet/, 'Apartamento'], [/sobrado/, 'Sobrado'], [/terreno|\blote\b/, 'Terreno'], [/chacara|sitio/, 'Chácara'], [/sala|comercial|escritorio/, 'Sala comercial'], [/\bcasa\b/, 'Casa']];
    const tipo = tipos.find(([re]) => re.test(t));
    if (tipo) f.tipo = tipo[1];
    const q = t.match(/(\d)\s*(?:quartos?|dormitorios?|dorms?|qtos?)/);
    if (q) f.quartos = Number(q[1]);
    else if (/familia|filhos/.test(t)) { f.quartos = 3; chips.push('espaço para a família'); }
    const p = t.match(/(?:ate|max(?:imo)?|por|de)\s*(?:r\$\s*)?(\d+(?:[.,]\d+)?)\s*(mil|k|mi|milhao|milhoes)?/);
    if (p) {
        let v = parseFloat(p[1].replace(/\.(?=\d{3})/g, '').replace(',', '.'));
        if (/^mi/.test(p[2] ?? '')) v *= 1e6; else if (p[2]) v *= 1000;
        else if (v < 100 && f.fin !== 'aluguel') v *= 1000;
        if (v >= 30 && v < 1000 && f.fin !== 'aluguel') v *= 1000;
        f.max = Math.round(v);
        if (!f.fin) f.fin = f.max <= 10000 ? 'aluguel' : 'venda';
    }
    if (/garagem|vaga/.test(t)) { f.vagas = 1; chips.push('com garagem'); }
    if (/\bpet\b|cachorro|gato|animal/.test(t)) { f.carac = 'Aceita pet'; chips.push('aceita pet'); }
    else if (/piscina/.test(t)) f.carac = 'Piscina';
    else if (/churrasqueira|gourmet/.test(t)) f.carac = 'Churrasqueira';
    const bairros = [...new Set(ANUNCIOS.map((a) => a.bairro))].sort((a, b) => b.length - a.length);
    const bairro = bairros.find((b) => t.includes(semAcento(b)));
    if (bairro) f.bairro = bairro;
    const cidade = CIDADES.find((c) => t.includes(semAcento(c)));
    if (cidade) f.cidade = cidade;
    return { f, chips };
}

function filtrar(f) {
    return ANUNCIOS.filter((a) => (!f.fin || a.finalidade === f.fin)
        && (!f.tipo || a.tipo === f.tipo)
        && (!f.quartos || a.quartos >= f.quartos)
        && (!f.vagas || a.vagas >= f.vagas)
        && (!f.max || a.preco <= f.max)
        && (!f.carac || a.caracteristicas.includes(f.carac))
        && (!f.bairro || a.bairro === f.bairro)
        && (!f.cidade || a.cidade === f.cidade)
        && (!f.loja || a.loja === f.loja));
}

function descreverFiltros(f, chips = []) {
    const out = [];
    if (f.fin) out.push(f.fin === 'aluguel' ? 'para alugar' : 'à venda');
    if (f.tipo) out.push(f.tipo);
    if (f.quartos) out.push(`${f.quartos}+ quartos`);
    if (f.max) out.push(f.fin === 'aluguel' ? `até ${fmt.preco(f.max)}/mês` : `até ${fmt.mil(f.max)}`);
    if (f.carac && f.carac !== 'Aceita pet') out.push(f.carac.toLowerCase());
    if (f.bairro) out.push(`no ${f.bairro}`);
    if (f.cidade) out.push(`em ${f.cidade}`);
    return [...out, ...chips];
}

function toast(text, html = false, ms = 3500) {
    let t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.append(t); }
    t[html ? 'innerHTML' : 'textContent'] = text;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), ms);
}

function maskTel(v) {
    const d = v.replace(/\D/g, '').slice(0, 11);
    if (d.length <= 2) return d;
    if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}
document.addEventListener('input', (e) => { if (e.target.dataset.mask === 'tel') e.target.value = maskTel(e.target.value); });

document.body.insertAdjacentHTML('afterbegin', protoBar() + header());
document.body.insertAdjacentHTML('beforeend', footer());
document.getElementById('proto-reset').addEventListener('click', () => {
    if (confirm('Voltar os imóveis e os leads ao início do protótipo?')) { Store.reset(); localStorage.removeItem('vi-destaques'); location.reload(); }
});
