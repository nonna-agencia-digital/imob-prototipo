// Os estilos do site da imobiliária: a mesma imobiliária, os mesmos imóveis e o
// mesmo painel, com quatro layouts para o cliente escolher. No Arkanno CMS, cada
// estilo é uma variação de layout do Kit Imóveis: o logo e as cores são os da imobiliária.
// Escolha pelo seletor da barra do protótipo ou por ?estilo= no endereço.

const ESTILOS = {
    classico: { nome: 'Clássico', resumo: 'Foto grande com a busca por finalidade, tipos de imóvel e destaques. Serve à maioria das imobiliárias.', fontes: 'Outfit:wght@400;500;600;700;800' },
    alto: { nome: 'Alto padrão', resumo: 'Claro, elegante e com fotos amplas. Para imobiliárias de imóveis de alto valor, condomínios e lançamentos.', fontes: 'Cormorant+Garamond:wght@500;600;700&family=Jost:wght@300;400;500;600' },
    busca: { nome: 'Busca primeiro', resumo: 'A busca no topo e os imóveis logo na abertura, com valor do m². Para imobiliárias com carteira grande de venda e aluguel.', fontes: 'Inter:wght@400;500;600;700;800' },
    moderno: { nome: 'Moderno', resumo: 'Leve, arredondado e colorido, com simulador de financiamento e carrossel. Para imobiliárias com público jovem e aluguel.', fontes: 'Plus+Jakarta+Sans:wght@400;500;600;700;800' },
};

const ESTILO = (() => {
    const pedido = new URLSearchParams(location.search).get('estilo');
    if (pedido && ESTILOS[pedido]) {
        localStorage.setItem('imob-estilo', pedido);
        return pedido;
    }
    const salvo = localStorage.getItem('imob-estilo');
    return ESTILOS[salvo] ? salvo : 'classico';
})();

document.documentElement.dataset.estilo = ESTILO;
document.write(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${ESTILOS[ESTILO].fontes}&display=swap">`);
if (ESTILO !== 'classico') document.write(`<link rel="stylesheet" href="estilo-${ESTILO}.css">`);
