// Comparador: o visitante marca os itens nos cards ou na página do item, uma
// barra embaixo mostra os escolhidos e a página de comparação põe tudo lado a
// lado, destacando o melhor valor de cada linha. É o que fazem os widgets
// "Botão comparar" e "Comparar" do módulo Catálogo do Arkanno CMS.
// Cada protótipo descreve os seus itens em COMPARAR_CFG (antes deste arquivo):
//   chave      onde a lista fica no navegador
//   max        quantos itens cabem na comparação
//   nome       { um: 'veículo', varios: 'veículos' }
//   pagina     endereço da página de comparação
//   lista      endereço da listagem, para escolher mais
//   item(id)   o item, ou null se ele saiu do ar
//   resumo(v)  { titulo, sub, foto, href, preco, selo }
//   botoes     classes dos botões { ir, ver, vazio } (opcional)
//   grupos     [{ titulo, campos: [{ rotulo, texto(v), num(v), melhor: 'maior'|'menor' }] }
//               (porGrupo(v): o melhor só vale entre itens do mesmo grupo, como venda e aluguel)
//               | { titulo, opcoes(v) }]  (lista de opções: uma linha por opção)

const Comparar = (() => {
    const C = COMPARAR_CFG;
    const B = { ir: 'btn btn-accent btn-sm', ver: 'btn btn-outline btn-sm', vazio: 'btn btn-accent', ...(C.botoes ?? {}) };
    const ler = () => { try { return (JSON.parse(localStorage.getItem(C.chave)) ?? []).map(String); } catch { return []; } };
    const salvar = (l) => localStorage.setItem(C.chave, JSON.stringify(l));
    const ids = () => ler().filter((id) => C.item(id));
    const itens = () => ids().map((id) => C.item(id));
    const tem = (id) => ids().includes(String(id));
    const escH = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const aviso = (t) => (typeof toast === 'function' ? toast(t) : alert(t));

    function alternar(id) {
        id = String(id);
        const l = ids();
        if (l.includes(id)) salvar(l.filter((x) => x !== id));
        else if (l.length >= C.max) { aviso(`Dá para comparar até ${C.max} ${C.nome.varios} por vez. Tire um da barra para incluir outro.`); return; }
        else salvar([...l, id]);
        atualizar();
    }
    function remover(id) { salvar(ids().filter((x) => x !== String(id))); atualizar(); }
    function limpar() { salvar([]); atualizar(); }

    // Botão pequeno, sobre a foto do card (o card é um link, por isso não é um <button>).
    function botao(id) {
        const on = tem(id);
        return `<span class="cmp-btn${on ? ' on' : ''}" role="button" tabindex="0" data-cmp="${escH(id)}" aria-pressed="${on}" title="Comparar com outros ${C.nome.varios}"><i class="${on ? 'ri-check-line' : 'ri-add-line'}"></i><span>${on ? 'Comparando' : 'Comparar'}</span></span>`;
    }
    // Botão grande, para a página do item.
    function botaoGrande(id, classe = 'btn btn-outline') {
        const on = tem(id);
        return `<button type="button" class="${classe} cmp-btn-lg${on ? ' on' : ''}" data-cmp="${escH(id)}" aria-pressed="${on}"><i class="${on ? 'ri-check-line' : 'ri-scales-3-line'}"></i> <span>${on ? 'Na comparação' : `Comparar com outros ${C.nome.varios}`}</span></button>`;
    }

    function barra() {
        let el = document.getElementById('cmp-bar');
        if (!el) { el = document.createElement('div'); el.id = 'cmp-bar'; el.className = 'cmp-bar'; el.setAttribute('role', 'region'); el.setAttribute('aria-label', 'Comparação'); document.body.append(el); }
        const l = itens();
        const naPagina = location.pathname.endsWith(C.pagina.split('?')[0]);
        const aberta = l.length > 0 && !naPagina;
        el.classList.toggle('show', aberta);
        document.body.classList.toggle('cmp-aberto', aberta);
        if (!aberta) return;
        const vagas = Array.from({ length: Math.max(0, Math.min(C.max, 4) - l.length) }, () => '<span class="cmp-vaga"><i class="ri-add-line"></i></span>').join('');
        el.innerHTML = `<div class="cmp-thumbs">${l.map((v, i) => { const r = C.resumo(v); return `<span class="cmp-thumb" title="${escH(r.titulo)}"><img src="${escH(r.foto)}" alt=""><button type="button" data-cmp-sai="${escH(ids()[i])}" aria-label="Tirar ${escH(r.titulo)} da comparação">×</button></span>`; }).join('')}${vagas}</div>
            <div class="cmp-txt"><b>${l.length} de ${C.max} ${C.nome.varios}</b><span>${l.length < 2 ? `Escolha mais um ${C.nome.um} para comparar` : 'Prontos para comparar lado a lado'}</span></div>
            <button type="button" class="cmp-limpar" data-cmp-limpar>Limpar</button>
            <a class="${B.ir} cmp-ir${l.length < 2 ? ' off' : ''}" href="${C.pagina}">Comparar agora <i class="ri-arrow-right-line"></i></a>`;
    }

    function atualizar() {
        document.querySelectorAll('[data-cmp]').forEach((b) => {
            const on = tem(b.dataset.cmp);
            b.classList.toggle('on', on);
            b.setAttribute('aria-pressed', on);
            const i = b.querySelector('i');
            const t = b.querySelector('span');
            if (b.classList.contains('cmp-btn-lg')) { i.className = on ? 'ri-check-line' : 'ri-scales-3-line'; t.textContent = on ? 'Na comparação' : `Comparar com outros ${C.nome.varios}`; }
            else { i.className = on ? 'ri-check-line' : 'ri-add-line'; t.textContent = on ? 'Comparando' : 'Comparar'; }
        });
        barra();
        document.dispatchEvent(new CustomEvent('comparar'));
    }

    document.addEventListener('click', (e) => {
        const b = e.target.closest('[data-cmp]');
        if (b) { e.preventDefault(); e.stopPropagation(); alternar(b.dataset.cmp); return; }
        const s = e.target.closest('[data-cmp-sai]');
        if (s) { e.preventDefault(); remover(s.dataset.cmpSai); return; }
        if (e.target.closest('[data-cmp-limpar]')) { e.preventDefault(); limpar(); }
        if (e.target.closest('.cmp-ir.off')) { e.preventDefault(); aviso(`Escolha pelo menos 2 ${C.nome.varios} para comparar.`); }
    }, true);
    document.addEventListener('keydown', (e) => {
        const b = e.target.closest?.('span[data-cmp]');
        if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); alternar(b.dataset.cmp); }
    });
    window.addEventListener('storage', (e) => { if (e.key === C.chave) atualizar(); });

    // A tabela da página de comparação.
    function tabela(el, opcoes = {}) {
        const so = !!opcoes.soDiferencas;
        const l = itens();
        const lid = ids();
        if (!l.length) {
            el.innerHTML = `<div class="cmp-vazio"><i class="ri-scales-3-line"></i><h2>Nenhum ${C.nome.um} na comparação</h2><p>Toque em <b>Comparar</b> nos ${C.nome.varios} que você gostou. Eles aparecem aqui lado a lado.</p><a class="${B.vazio}" href="${C.lista}">Escolher ${C.nome.varios}</a></div>`;
            return;
        }
        const col = (conteudo, cls = '') => `<td class="${cls}">${conteudo}</td>`;
        let linhas = '';
        for (const g of C.grupos) {
            let corpo = '';
            if (g.opcoes) {
                const todas = [...new Set(l.flatMap((v) => g.opcoes(v)))];
                const total = l.map((v) => g.opcoes(v).length);
                const max = Math.max(...total);
                corpo += `<tr class="cmp-conta"><th>Total</th>${total.map((n) => col(`${n}`, n === max && new Set(total).size > 1 ? 'best' : '')).join('')}</tr>`;
                for (const o of todas) {
                    const marcas = l.map((v) => g.opcoes(v).includes(o));
                    if (so && marcas.every((m) => m === marcas[0])) continue;
                    corpo += `<tr><th>${escH(o)}</th>${marcas.map((m) => col(m ? '<i class="ri-check-line cmp-sim"></i>' : '<span class="cmp-nao">—</span>')).join('')}</tr>`;
                }
            } else {
                for (const c of g.campos) {
                    const textos = l.map((v) => c.texto(v) ?? '—');
                    if (textos.every((t) => t === '—')) continue;
                    if (so && textos.every((t) => t === textos[0])) continue;
                    // O melhor de cada grupo (todos no mesmo grupo quando o campo não separa).
                    const grupo = (v) => (c.porGrupo ? c.porGrupo(v) : '');
                    const melhor = {};
                    if (c.melhor && c.num && new Set(textos).size > 1) {
                        for (const k of new Set(l.map(grupo))) {
                            const nums = l.filter((v) => grupo(v) === k).map((v) => c.num(v)).filter((n) => n != null && !Number.isNaN(n));
                            if (new Set(nums).size > 1) melhor[k] = c.melhor === 'maior' ? Math.max(...nums) : Math.min(...nums);
                        }
                    }
                    const eMelhor = (v) => melhor[grupo(v)] != null && c.num(v) === melhor[grupo(v)];
                    corpo += `<tr><th>${escH(c.rotulo)}</th>${l.map((v, i) => col(escH(textos[i]) + (eMelhor(v) ? ' <i class="ri-medal-line" title="Melhor valor"></i>' : ''), eMelhor(v) ? 'best' : '')).join('')}</tr>`;
                }
            }
            if (corpo) linhas += `<tr class="cmp-grupo"><th colspan="${l.length + 1}">${escH(g.titulo)}</th></tr>${corpo}`;
        }
        const topo = l.map((v, i) => {
            const r = C.resumo(v);
            return `<th class="cmp-item"><button type="button" class="cmp-x" data-cmp-sai="${escH(lid[i])}" aria-label="Tirar da comparação">×</button>
                <a href="${escH(r.href)}"><img src="${escH(r.foto)}" alt="${escH(r.titulo)}"></a>
                ${r.selo ? `<span class="cmp-selo">${escH(r.selo)}</span>` : ''}
                <a class="cmp-tit" href="${escH(r.href)}">${escH(r.titulo)}</a><small>${escH(r.sub)}</small><b class="cmp-preco">${r.preco}</b>
                <a class="${B.ver}" href="${escH(r.href)}">Ver detalhes</a></th>`;
        }).join('');
        const mais = l.length < C.max ? `<a class="cmp-mais" href="${C.lista}"><i class="ri-add-line"></i>Adicionar ${C.nome.um}</a>` : '';
        el.innerHTML = `<div class="cmp-scroll"><table class="cmp-tabela" style="--n:${l.length}"><thead><tr><th class="cmp-canto">${mais}</th>${topo}</tr></thead><tbody>${linhas}</tbody></table></div>`;
    }

    document.addEventListener('DOMContentLoaded', barra);
    if (document.readyState !== 'loading') barra();
    return { botao, botaoGrande, alternar, remover, limpar, itens, ids, tem, tabela, atualizar, max: C.max };
})();
