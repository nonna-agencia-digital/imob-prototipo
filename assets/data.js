// Dados do protótipo para imobiliárias: a imobiliária, os imóveis, os leads, as conversas,
// as campanhas e o mercado. Tudo é fictício e fica no navegador (localStorage):
// o que acontece no site ou no portal aparece no painel. "Restaurar dados" volta ao início.

const BASE = new URL('..', document.currentScript.src).href;
const src = (f) => (f && f.startsWith('assets/') ? BASE + f : f);
const DIA = 86400000;
const HORA = 3600000;

// Números sempre iguais a cada carga: um gerador com semente fixa.
function rng(seed) {
    return () => {
        seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];

// Nome provisório do portal de imóveis: troque aqui e ele muda em todas as telas.
const PORTAL = { nome: 'VitrineMob Imóveis', dominio: 'imoveis.vitrinemob.com.br', marca: ['vitrine', 'mob'], vertical: 'Imóveis' };

const IMOB = {
    nome: 'Habitat Imóveis',
    dominio: 'habitatimoveis.com.br',
    slogan: 'Imóveis em Videira e região',
    creci: 'CRECI 4.812-J',
    cidade: 'Videira - SC',
    endereco: 'Rua XV de Novembro, 420 - Centro, Videira - SC',
    telefone: '(49) 3533-0000',
    whatsapp: '5549999990000',
    email: 'contato@habitatimoveis.com.br',
    horario: 'Seg a sex, 8h às 18h · Sáb, 9h às 12h',
    instagram: 'habitatimoveis',
    pacote: 'Inteligência',
};

const CORRETORES = [
    { id: 1, nome: 'Carlos Menezes', curto: 'Carlos', papel: 'Gerente', creci: 'CRECI 21.430-F', cor: 'primary' },
    { id: 2, nome: 'Bruna Alves', curto: 'Bruna', papel: 'Corretora', creci: 'CRECI 33.918-F', cor: 'success' },
    { id: 3, nome: 'Diego Ramos', curto: 'Diego', papel: 'Corretor', creci: 'CRECI 35.206-F', cor: 'warning' },
    { id: 4, nome: 'Lívia Fontana', curto: 'Lívia', papel: 'Corretora', creci: 'CRECI 38.744-F', cor: 'info' },
];
const corretor = (id) => CORRETORES.find((v) => v.id === Number(id));

const CARACTERISTICAS = [
    'Piscina', 'Churrasqueira', 'Área gourmet', 'Pátio', 'Jardim', 'Suíte master com closet', 'Lareira', 'Ar-condicionado',
    'Aquecimento a gás', 'Móveis planejados', 'Sacada com vista', 'Elevador', 'Portaria 24h', 'Salão de festas', 'Academia',
    'Box de garagem coberto', 'Energia solar', 'Cozinha integrada', 'Lavanderia', 'Aceita pet', 'Escritório', 'Depósito',
];
const TIPOS = ['Casa', 'Apartamento', 'Sobrado', 'Cobertura', 'Chácara', 'Terreno', 'Sala comercial'];
const BAIRROS = ['Centro', 'Matriz', 'Alvorada', 'Panorama', 'Bela Vista', 'Jardim América', 'Linha Cerro Azul'];
const FINALIDADES = { venda: 'Venda', aluguel: 'Aluguel' };

// Imóveis da Habitat. dias = há quantos dias está anunciado; media = valor médio de imóveis
// parecidos na região, calculado pelo portal; giro = dias médios para fechar na rede.
const IMOVEIS_INICIAIS = [
    { tipo: 'Casa', fin: 'venda', bairro: 'Bela Vista', quartos: 4, suites: 3, banheiros: 5, vagas: 4, area: 320, terreno: 600, preco: 1890000, iptu: 4200, car: [0, 1, 2, 4, 5, 6, 7, 8, 15, 16, 17, 18, 20], fotos: 'casa-piscina', destaque: true, dias: 21, media: 1960000, giro: 140, buscas: 640, prop: 'Marcos Dallabrida', exclusivo: true },
    { tipo: 'Casa', fin: 'venda', bairro: 'Jardim América', quartos: 3, suites: 1, banheiros: 2, vagas: 2, area: 180, terreno: 420, preco: 890000, iptu: 1900, car: [1, 3, 4, 9, 17, 18, 19], fotos: 'casa-jardim', destaque: true, dias: 12, media: 905000, giro: 85, buscas: 1180, prop: 'Helena Bortolon', exclusivo: true },
    { tipo: 'Sobrado', fin: 'venda', bairro: 'Panorama', quartos: 3, suites: 2, banheiros: 4, vagas: 2, area: 210, terreno: 360, preco: 1150000, iptu: 2600, car: [1, 2, 5, 7, 9, 16, 17, 18], fotos: 'sobrado', destaque: false, dias: 96, media: 1040000, giro: 110, buscas: 520, prop: 'Ivo Cecconello', exclusivo: false },
    { tipo: 'Casa', fin: 'venda', bairro: 'Alvorada', quartos: 3, suites: 1, banheiros: 3, vagas: 2, area: 240, terreno: 480, preco: 1380000, iptu: 3100, car: [0, 1, 2, 7, 9, 16, 17, 18, 19], fotos: 'casa-moderna', destaque: true, dias: 34, media: 1410000, giro: 120, buscas: 760, prop: 'Rosane Tibola', exclusivo: true },
    { tipo: 'Chácara', fin: 'venda', bairro: 'Linha Cerro Azul', quartos: 3, suites: 1, banheiros: 2, vagas: 4, area: 160, terreno: 20000, preco: 980000, iptu: 900, car: [0, 1, 3, 4, 6, 16, 19], fotos: 'casa-campo', destaque: false, dias: 58, media: 940000, giro: 160, buscas: 410, prop: 'Valdir Basso', exclusivo: false },
    { tipo: 'Apartamento', fin: 'venda', bairro: 'Centro', quartos: 3, suites: 1, banheiros: 2, vagas: 2, area: 112, preco: 690000, condominio: 650, iptu: 1400, car: [7, 8, 9, 10, 11, 12, 13, 15, 17], fotos: 'ap-centro', destaque: true, dias: 9, media: 705000, giro: 62, buscas: 1960, prop: 'Construtora Vale Alto', exclusivo: true },
    { tipo: 'Apartamento', fin: 'venda', bairro: 'Matriz', quartos: 2, suites: 0, banheiros: 1, vagas: 1, area: 68, preco: 385000, condominio: 380, iptu: 780, car: [9, 11, 15, 18, 19], fotos: 'ap-matriz', destaque: false, dias: 71, media: 362000, giro: 48, buscas: 2240, prop: 'Fernanda Grando', exclusivo: false },
    { tipo: 'Cobertura', fin: 'venda', bairro: 'Centro', quartos: 3, suites: 3, banheiros: 4, vagas: 3, area: 230, preco: 1650000, condominio: 1200, iptu: 3800, car: [1, 2, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17], fotos: 'cobertura', destaque: false, dias: 128, media: 1520000, giro: 150, buscas: 380, prop: 'Ademir Lunardi', exclusivo: false },
    { tipo: 'Apartamento', fin: 'aluguel', bairro: 'Centro', quartos: 2, suites: 1, banheiros: 2, vagas: 1, area: 74, preco: 2300, condominio: 420, iptu: 95, car: [7, 9, 10, 11, 12, 15, 17, 19], fotos: 'ap-aluguel', destaque: true, dias: 6, media: 2350, giro: 18, buscas: 2620, prop: 'Juliano Pertile', exclusivo: true },
    { tipo: 'Apartamento', fin: 'aluguel', bairro: 'Alvorada', quartos: 1, suites: 0, banheiros: 1, vagas: 1, area: 45, preco: 1450, condominio: 260, iptu: 40, car: [9, 15, 17, 18, 19], fotos: 'studio', destaque: false, dias: 14, media: 1480, giro: 15, buscas: 1890, prop: 'Mara Zanella', exclusivo: true },
    { tipo: 'Sala comercial', fin: 'aluguel', bairro: 'Centro', quartos: 0, suites: 0, banheiros: 2, vagas: 2, area: 85, preco: 3800, condominio: 540, iptu: 160, car: [7, 11, 12, 21], fotos: 'sala-comercial', destaque: false, dias: 42, media: 3600, giro: 45, buscas: 640, prop: 'Grupo Rech Participações', exclusivo: false },
    { tipo: 'Terreno', fin: 'venda', bairro: 'Panorama', quartos: 0, suites: 0, banheiros: 0, vagas: 0, area: 450, terreno: 450, preco: 260000, iptu: 520, car: [], fotos: 'terreno', nfotos: 1, destaque: false, dias: 33, media: 270000, giro: 90, buscas: 870, prop: 'Espólio Gasparin', exclusivo: false, status: 'reservado' },
];

const slug = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const SIGLA = { Casa: 'CA', Apartamento: 'AP', Sobrado: 'SO', Cobertura: 'CO', Chácara: 'CH', Terreno: 'TE', 'Sala comercial': 'SL' };

function imovelInicial(v, i, cidade = 'Videira') {
    const titulo = `${v.tipo}${v.quartos ? ` com ${v.quartos} ${v.quartos === 1 ? 'quarto' : 'quartos'}` : ''}`;
    const extra = v.fin === 'aluguel' ? 'Disponível para locação com seguro fiança, caução ou fiador.' : 'Aceita financiamento bancário e uso do FGTS. Estuda permuta.';
    return {
        id: i + 1,
        codigo: `${SIGLA[v.tipo]}${String(1040 + i * 37).padStart(4, '0')}`,
        tipo: v.tipo, finalidade: v.fin, bairro: v.bairro, cidade,
        quartos: v.quartos, suites: v.suites, banheiros: v.banheiros, vagas: v.vagas, area: v.area, terreno: v.terreno ?? null,
        preco: v.preco, condominio: v.condominio ?? 0, iptu: v.iptu ?? 0,
        caracteristicas: v.car.map((o) => CARACTERISTICAS[o]),
        descricao: `${titulo} no bairro ${v.bairro}, em ${cidade}, com ${v.area} m²${v.terreno && v.terreno !== v.area ? ` em terreno de ${fmt.num(v.terreno)} m²` : ''}. Documentação em dia e pronta para escritura. ${extra}`,
        fotos: Array.from({ length: v.nfotos ?? 3 }, (_, n) => `assets/img/${v.fotos}-${n + 1}.jpg`),
        destaque: v.destaque, status: v.status ?? 'disponivel', publicado: true,
        visitas: 140 + ((i * 197) % 880),
        criado: new Date(Date.now() - v.dias * DIA).toISOString(),
        captacao: { proprietario: v.prop, exclusivo: v.exclusivo, chaves: v.exclusivo ? 'Na imobiliária' : 'Com o proprietário', comissao: v.fin === 'aluguel' ? 'Taxa de administração de 10%' : '6% sobre a venda' },
        mercado: { media: v.media, giro: v.giro, buscas: v.buscas },
    };
}

// ---- Leads ----------------------------------------------------------------

const ORIGENS = [
    { key: 'portal', nome: `Portal ${PORTAL.nome}`, icon: 'ri-store-2-line', peso: 30 },
    { key: 'meta', nome: 'Meta Ads', icon: 'ri-meta-line', peso: 24 },
    { key: 'google', nome: 'Google Ads', icon: 'ri-google-line', peso: 14 },
    { key: 'site', nome: 'Site (busca orgânica)', icon: 'ri-global-line', peso: 14 },
    { key: 'whatsapp', nome: 'WhatsApp direto', icon: 'ri-whatsapp-line', peso: 8 },
    { key: 'indicacao', nome: 'Indicação', icon: 'ri-user-shared-line', peso: 10 },
];
const origem = (k) => ORIGENS.find((o) => o.key === k) ?? ORIGENS[3];

const CAMPANHAS = [
    { id: 'meta-catalogo', canal: 'meta', nome: 'Catálogo de imóveis · casas e apartamentos', tipo: 'Anúncios de catálogo', status: 'ativa', invest: 2860, impressoes: 162400, cliques: 3940 },
    { id: 'meta-captacao', canal: 'meta', nome: 'Captação · anuncie seu imóvel com a Habitat', tipo: 'Cadastro no Meta', status: 'ativa', invest: 1480, impressoes: 71200, cliques: 1610 },
    { id: 'meta-remarketing', canal: 'meta', nome: 'Remarketing · viu um imóvel', tipo: 'Conversa no WhatsApp', status: 'ativa', invest: 820, impressoes: 28600, cliques: 1290 },
    { id: 'google-pesquisa', canal: 'google', nome: 'Pesquisa · apartamentos em Videira', tipo: 'Rede de pesquisa', status: 'ativa', invest: 1720, impressoes: 16900, cliques: 1180 },
    { id: 'google-pmax', canal: 'google', nome: 'Performance Max · aluguel', tipo: 'Performance Max', status: 'pausada', invest: 960, impressoes: 58100, cliques: 870 },
];
const campanha = (id) => CAMPANHAS.find((c) => c.id === id);

const ETAPAS = [
    { key: 'novo', nome: 'Novo', cor: 'danger' },
    { key: 'atendimento', nome: 'Em atendimento', cor: 'primary' },
    { key: 'visita', nome: 'Visita marcada', cor: 'info' },
    { key: 'proposta', nome: 'Proposta', cor: 'warning' },
    { key: 'vendido', nome: 'Negócio fechado', cor: 'success' },
    { key: 'perdido', nome: 'Perdido', cor: 'secondary' },
];
const etapa = (k) => ETAPAS.find((e) => e.key === k);

const NOMES = ['Mariana Costa', 'Rafael Lima', 'Juliana Martins', 'Pedro Henrique', 'Ana Paula Souza', 'Lucas Ferreira', 'Camila Rocha', 'Thiago Bortolini', 'Fernanda Zanella', 'Gustavo Pereira', 'Patrícia Dalla Costa', 'Rodrigo Tessaro', 'Aline Werner', 'Marcelo Kunz', 'Vanessa Basso', 'Eduardo Pagliosa', 'Larissa Fritzen', 'André Cecchin', 'Bianca Sartori', 'Fábio Grando', 'Renata Lazzari', 'Jonas Becker', 'Tatiane Mognon', 'Vinícius Dal Pra', 'Daniela Zortea', 'Leandro Bassani', 'Priscila Muller', 'Henrique Spagnol', 'Gabriela Andreola', 'Maurício Lunardi', 'Simone Ghisi', 'Alexandre Rech', 'Jéssica Piovesan', 'Roberto Gasparin', 'Carla Fiorentin', 'Felipe Zanatta', 'Natália Bonetti', 'Sérgio Taufer', 'Elaine Pasa', 'Otávio Berti', 'Kelly Cadore', 'Mateus Sbardelotto', 'Luana Pertile', 'Ricardo Zago', 'Débora Biasi', 'César Dallagnol', 'Isabela Tonial', 'Wagner Pozzo', 'Paula Comin', 'Diogo Marcon', 'Letícia Veronese', 'Murilo Bampi', 'Sabrina Lago', 'Jean Fachini', 'Cristiane Ferrari', 'Bruno Tomazi'];

const MOTIVOS_PERDA = ['Fechou com outra imobiliária', 'Financiamento negado', 'Desistiu da mudança', 'Valor acima do orçamento', 'Não respondeu mais', 'Imóvel não agradou na visita'];
const PERMUTAS = ['apartamento menor no Centro', 'terreno no Panorama', 'carro (Hilux 2019)', 'casa em Fraiburgo', 'sala comercial', 'apartamento de 2 quartos na Matriz'];

function leadsIniciais(imoveis) {
    const r = rng(42);
    const pesoTotal = ORIGENS.reduce((s, o) => s + o.peso, 0);
    const sortearOrigem = () => {
        let x = r() * pesoTotal;
        for (const o of ORIGENS) { x -= o.peso; if (x <= 0) return o.key; }
        return 'site';
    };
    return NOMES.map((nome, i) => {
        const horas = Math.round(i < 6 ? [0.3, 1.2, 2.5, 4, 7, 20][i] : 20 + (i - 5) * 12.4 + (r() - 0.5) * 34);
        const o = sortearOrigem();
        const camp = o === 'meta' ? pick(r, ['meta-catalogo', 'meta-catalogo', 'meta-remarketing']) : o === 'google' ? pick(r, ['google-pesquisa', 'google-pmax']) : null;
        const v = imoveis[Math.floor(r() * imoveis.length)];
        const idadeDias = horas / 24;
        let e;
        if (i < 3) e = 'novo';
        else if (idadeDias < 2) e = pick(r, ['atendimento', 'atendimento', 'visita']);
        else if (idadeDias < 8) e = pick(r, ['atendimento', 'visita', 'proposta', 'proposta', 'perdido']);
        else e = pick(r, ['vendido', 'vendido', 'perdido', 'perdido', 'perdido', 'visita', 'proposta', 'atendimento', 'perdido']);
        const vend = e === 'vendido' ? pick(r, [2, 2, 1, 4, 2, 4, 3]) : e === 'perdido' ? pick(r, [3, 3, 4, 1, 3, 2]) : CORRETORES[i % 4].id;
        const resp = e === 'novo' ? null : Math.round([4, 5, 26, 9][vend - 1] * (0.4 + r() * 1.4));
        const temp = e === 'vendido' || e === 'proposta' || e === 'visita' ? 'quente' : pick(r, ['quente', 'morno', 'morno', 'frio']);
        const fone = `(49) 9${9 - (i % 3)}${String(100 + ((i * 37) % 900))}-${String(1000 + ((i * 7919) % 9000))}`;
        return {
            id: i + 1, nome, telefone: fone,
            email: i % 3 === 0 ? `${slug(nome).replace(/-/g, '.')}@email.com` : '',
            origem: o, campanha: camp, imovel: v.id, etapa: e, corretor: vend,
            temperatura: temp,
            permuta: v.finalidade === 'venda' && r() < 0.3 ? pick(r, PERMUTAS) : null,
            financia: v.finalidade === 'venda' && r() < 0.6,
            resposta_min: resp,
            perda: e === 'perdido' ? pick(r, MOTIVOS_PERDA) : null,
            valor: e === 'vendido' ? (v.finalidade === 'aluguel' ? v.preco : v.preco - Math.round(r() * 4) * 10000) : null,
            criado: new Date(Date.now() - horas * HORA).toISOString(),
        };
    });
}

// Proprietários que querem anunciar com a imobiliária (captação).
function captacoesIniciais() {
    return [
        { id: 1, nome: 'Odair Marcon', telefone: '(49) 99914-2203', tipo: 'Casa', bairro: 'Alvorada', finalidade: 'venda', valor: 720000, origem: 'meta', status: 'avaliar', criado: new Date(Date.now() - 3 * HORA).toISOString(), obs: 'Casa de 3 quartos, quer vender para comprar apartamento.' },
        { id: 2, nome: 'Sueli Fachini', telefone: '(49) 99822-7710', tipo: 'Apartamento', bairro: 'Centro', finalidade: 'aluguel', valor: 2100, origem: 'site', status: 'avaliar', criado: new Date(Date.now() - 26 * HORA).toISOString(), obs: 'Apartamento de 2 quartos, desocupado desde outubro.' },
        { id: 3, nome: 'Nelson Pozzo', telefone: '(49) 99107-4432', tipo: 'Terreno', bairro: 'Panorama', finalidade: 'venda', valor: 310000, origem: 'indicacao', status: 'avaliacao', criado: new Date(Date.now() - 4 * DIA).toISOString(), obs: 'Terreno de esquina, 520 m².' },
        { id: 4, nome: 'Cláudia Berti', telefone: '(49) 99935-1186', tipo: 'Sobrado', bairro: 'Bela Vista', finalidade: 'venda', valor: 1250000, origem: 'meta', status: 'contrato', criado: new Date(Date.now() - 9 * DIA).toISOString(), obs: 'Avaliado em R$ 1,18 mi. Aguardando assinatura da exclusividade.' },
    ];
}

// ---- Conversas de WhatsApp --------------------------------------------------

function conversaInicial(l, v) {
    const imovel = fmt.nome(v);
    const primeiro = l.nome.split(' ')[0];
    const t0 = new Date(l.criado).getTime();
    const m = (de, texto, min) => ({ de, texto, quando: new Date(t0 + min * 60000).toISOString() });
    const via = l.origem === 'portal' ? `no ${PORTAL.nome}` : l.origem === 'meta' ? 'no Instagram' : 'no site';
    const r1 = l.resposta_min ?? 5;
    const aluguel = v.finalidade === 'aluguel';
    const roteiros = aluguel ? [
        [m('cliente', `Oi! Vi o ${imovel} ${via}. Ainda está disponível para alugar?`, 0),
            m('loja', `Olá, ${primeiro}! Está sim 😊 O aluguel é ${fmt.preco(v.preco)} mais ${fmt.preco(v.condominio)} de condomínio. Quer agendar uma visita?`, r1),
            m('cliente', 'Quero. Quais garantias vocês aceitam? Não tenho fiador.', r1 + 7)],
        [m('cliente', `Boa tarde. O ${imovel} aceita pet? Tenho um cachorro pequeno.`, 0),
            m('loja', `Boa tarde, ${primeiro}! Aceita sim, o condomínio permite animais de pequeno porte.`, r1),
            m('cliente', 'Ótimo. Dá pra visitar sábado de manhã?', r1 + 5)],
        [m('cliente', `Qual o valor total por mês do ${imovel}, com tudo?`, 0),
            m('loja', `Oi, ${primeiro}! Fica ${fmt.preco(v.preco + v.condominio + v.iptu)}: aluguel, condomínio e IPTU. Você procura para quando?`, r1),
            m('cliente', 'Para janeiro. Consegue um desconto no primeiro mês?', r1 + 12)],
    ] : [
        [m('cliente', `Oi! Vi o ${imovel} ${via}. Ainda está disponível?`, 0),
            m('loja', `Olá, ${primeiro}! Está sim 😊 Quer que eu te mande mais fotos e a planta?`, r1),
            m('cliente', `Quero sim. Vocês aceitam permuta? Tenho um ${l.permuta ?? 'apartamento menor no Centro'}.`, r1 + 6)],
        [m('cliente', `Boa tarde. Dá pra financiar o ${imovel} e usar o FGTS?`, 0),
            m('loja', `Boa tarde, ${primeiro}! Dá sim. O banco financia até 80% do valor, e o FGTS pode entrar na entrada. Você já tem uma ideia da parcela?`, r1),
            m('cliente', 'Queria uma parcela de até 5 mil. Qual seria a entrada?', r1 + 8)],
        [m('cliente', `Aceitam proposta no ${imovel}?`, 0),
            m('loja', `Oi, ${primeiro}! O proprietário analisa propostas, sim. O valor anunciado é ${fmt.preco(v.preco)}. Você já visitou o imóvel?`, r1),
            m('cliente', 'Ainda não, mas se fizerem um valor melhor eu vou ver essa semana.', r1 + 14)],
        [m('cliente', `Oi, tudo bem? Dá pra visitar o ${imovel} no sábado?`, 0),
            m('loja', `Tudo ótimo, ${primeiro}! Dá sim. Sábado às 9h ou às 10h30, qual fica melhor?`, r1),
            m('cliente', 'Às 9h está ótimo.', r1 + 4),
            m('loja', 'Combinado! Te mando a localização e um lembrete na sexta. Até sábado 🏡', r1 + 5)],
        [m('cliente', `Qual o valor do IPTU e do condomínio do ${imovel}?`, 0),
            m('loja', `Oi, ${primeiro}! O IPTU é ${fmt.preco(v.iptu)} por ano${v.condominio ? ` e o condomínio, ${fmt.preco(v.condominio)} por mês` : ', e não tem condomínio'}.`, r1)],
        [m('cliente', `Bom dia! O ${imovel} tem a documentação em dia?`, 0),
            m('loja', `Bom dia, ${primeiro}! Tem sim: matrícula atualizada, sem pendências, pronto para escritura.`, r1),
            m('cliente', 'Show. Vocês atendem sábado à tarde?', r1 + 11)],
    ];
    const roteiro = roteiros[l.id % roteiros.length];
    // Lead que ainda não foi respondido só tem a mensagem do cliente.
    return l.etapa === 'novo' ? roteiro.slice(0, 1) : roteiro;
}

// Resposta sugerida pela IA para a última mensagem do cliente, com dados da carteira.
function sugestaoIA(l, v, msgs) {
    const imovel = fmt.nome(v);
    const primeiro = l.nome.split(' ')[0];
    const ultima = (msgs.filter((x) => x.de === 'cliente').at(-1)?.texto ?? '').toLowerCase();
    const media = v.mercado?.media ?? v.preco;
    const abaixo = media > v.preco ? Math.round((1 - v.preco / media) * 100) : 0;
    const m2 = Math.round(v.preco / v.area);
    if (ultima.includes('permuta')) return { motivo: 'O cliente quer dar um imóvel na permuta: peça os dados para avaliar e já proponha a visita.', texto: `Estudamos sim, ${primeiro}! Para avaliar o seu ${l.permuta ?? 'imóvel'}, me manda o endereço, a metragem e algumas fotos. Enquanto isso, te mando a planta do ${imovel}. Quer visitar no sábado de manhã?` };
    if (ultima.includes('garantia') || ultima.includes('fiador')) return { motivo: 'Dúvida sobre garantia de locação: mostre as opções sem fiador.', texto: `Sem problema, ${primeiro}! Sem fiador, você pode usar o seguro fiança, que sai em torno de um aluguel por ano, ou a caução de 3 aluguéis. A análise do seguro sai em 24 horas. Quer que eu já envie o link do cadastro?` };
    if (ultima.includes('entrada') || ultima.includes('parcela') || ultima.includes('financ') || ultima.includes('fgts')) {
        const entrada = Math.round(v.preco * 0.2 / 1000) * 1000;
        const parcela = Math.round(((v.preco - entrada) * 0.0105) / 10) * 10;
        return { motivo: 'Pergunta sobre financiamento: a IA simulou com 20% de entrada pela tabela SAC.', texto: `Com ${fmt.preco(entrada)} de entrada (o FGTS pode entrar aqui), a primeira parcela fica em torno de ${fmt.preco(parcela)} em 360 meses, pela tabela SAC, sujeita à aprovação do banco. Posso pedir a simulação oficial com seu CPF, sem compromisso?` };
    }
    if (ultima.includes('proposta') || ultima.includes('valor melhor') || ultima.includes('desconto')) return { motivo: `Pedido de desconto. O valor já está ${abaixo > 0 ? `${abaixo}% abaixo` : 'na'} da média de imóveis parecidos: valorize antes de negociar.`, texto: `${primeiro}, esse imóvel já está ${abaixo > 0 ? `${abaixo}% abaixo da média da região` : 'no valor médio da região'}, a ${fmt.preco(m2)} o m². O melhor caminho é você conhecer pessoalmente; se gostar, levo sua proposta por escrito ao proprietário no mesmo dia. Quinta às 18h ou sábado às 9h?` };
    if (ultima.includes('sábado') || ultima.includes('visitar') || ultima.includes('atendem')) return { motivo: 'Pedido de visita: confirme e já proponha o horário.', texto: `Atendemos sábado das 9h às 12h, ${primeiro}. Quer que eu reserve a visita ao ${imovel} às 9h ou às 10h30? Te encontro lá no endereço.` };
    if (ultima.includes('iptu') || ultima.includes('condom')) return { motivo: 'Conversa parada depois da resposta: retome com um convite.', texto: `${primeiro}, conseguiu ver as fotos? Separei o vídeo do ${imovel} e a planta. Quer que eu reserve um horário para você conhecer?` };
    return { motivo: 'Cliente interessado no imóvel: ofereça a visita com horário.', texto: `${primeiro}, posso agendar a visita ao ${imovel} para amanhã? Tenho horário às 10h ou às 17h.` };
}

// ---- Estado salvo -------------------------------------------------------------

const Store = {
    KEY: 'imob-prototipo-v1',
    _cache: null,
    inicial() {
        const imoveis = IMOVEIS_INICIAIS.map((v, i) => imovelInicial(v, i));
        const leads = leadsIniciais(imoveis);
        const conversas = {};
        leads.filter((l) => l.etapa !== 'vendido' && l.etapa !== 'perdido').slice(0, 14).forEach((l) => {
            conversas[l.id] = conversaInicial(l, imoveis.find((v) => v.id === l.imovel));
        });
        const agenda = leads.filter((l) => l.etapa === 'visita').map((l, i) => ({
            id: i + 1, lead: l.id, tipo: 'Visita', corretor: l.corretor,
            quando: new Date(new Date().setHours(9 + (i * 2) % 9, i % 2 ? 30 : 0, 0, 0) + (i % 4) * DIA).toISOString(),
        }));
        agenda.push({ id: agenda.length + 1, captacao: 3, tipo: 'Avaliação', corretor: 1, quando: new Date(new Date().setHours(15, 0, 0, 0) + DIA).toISOString() });
        return { imoveis, leads, conversas, agenda, captacoes: captacoesIniciais(), modulos: null, distribuicao: 'rodizio' };
    },
    load() {
        if (this._cache) return this._cache;
        try {
            const data = JSON.parse(localStorage.getItem(this.KEY));
            if (data?.imoveis && data?.leads) return (this._cache = data);
        } catch { /* dados corrompidos: volta ao início */ }
        return (this._cache = this.inicial());
    },
    save(data) {
        this._cache = data;
        try { localStorage.setItem(this.KEY, JSON.stringify(data)); return true; } catch {
            alert('O navegador não tem mais espaço para guardar fotos neste protótipo. Use fotos menores ou restaure os dados.');
            return false;
        }
    },
    reset() { localStorage.removeItem(this.KEY); this._cache = null; },

    imoveis() { return this.load().imoveis; },
    publicados() { return this.imoveis().filter((v) => v.publicado && !['vendido', 'alugado'].includes(v.status)); },
    imovel(id) { return this.imoveis().find((v) => v.id === Number(id)); },
    salvarImovel(v) {
        const data = this.load();
        if (!v.id) {
            v.id = Math.max(0, ...data.imoveis.map((x) => x.id)) + 1;
            v.codigo = `${SIGLA[v.tipo] ?? 'IM'}${String(1040 + v.id * 37).padStart(4, '0')}`;
            v.criado = new Date().toISOString();
            v.visitas = 0;
            v.mercado = v.mercado ?? { media: Math.round(v.preco * 1.02 / 100) * 100, giro: v.finalidade === 'aluguel' ? 20 : 90, buscas: 600 };
            data.imoveis.unshift(v);
        } else {
            data.imoveis = data.imoveis.map((x) => (x.id === v.id ? { ...x, ...v } : x));
        }
        return this.save(data) ? v : null;
    },
    excluirImovel(id) {
        const data = this.load();
        data.imoveis = data.imoveis.filter((v) => v.id !== Number(id));
        this.save(data);
    },

    leads() { return this.load().leads; },
    lead(id) { return this.leads().find((l) => l.id === Number(id)); },
    // Lead novo vindo do site, do portal ou do WhatsApp: entra no rodízio de corretores.
    novoLead(c) {
        const data = this.load();
        const id = Math.max(0, ...data.leads.map((x) => x.id)) + 1;
        const ativos = [2, 3, 4, 1];
        const vend = ativos[id % ativos.length];
        const lead = { id, email: '', permuta: null, financia: false, campanha: null, temperatura: 'morno', resposta_min: null, perda: null, valor: null, imovel: null, origem: 'site', ...c, etapa: 'novo', corretor: vend, criado: new Date().toISOString() };
        data.leads.unshift(lead);
        if (c.mensagem) data.conversas[id] = [{ de: 'cliente', texto: c.mensagem, quando: lead.criado }];
        this.save(data);
        return lead;
    },
    atualizarLead(id, campos) {
        const data = this.load();
        data.leads = data.leads.map((l) => (l.id === Number(id) ? { ...l, ...campos } : l));
        this.save(data);
    },

    captacoes() { return this.load().captacoes ?? []; },
    novaCaptacao(c) {
        const data = this.load();
        data.captacoes ??= [];
        const item = { id: Math.max(0, ...data.captacoes.map((x) => x.id)) + 1, status: 'avaliar', origem: 'site', criado: new Date().toISOString(), ...c };
        data.captacoes.unshift(item);
        this.save(data);
        return item;
    },
    atualizarCaptacao(id, campos) {
        const data = this.load();
        data.captacoes = data.captacoes.map((x) => (x.id === Number(id) ? { ...x, ...campos } : x));
        this.save(data);
    },

    conversa(id) { return this.load().conversas[id] ?? []; },
    conversas() { return this.load().conversas; },
    enviar(id, de, texto) {
        const data = this.load();
        (data.conversas[id] ??= []).push({ de, texto, quando: new Date().toISOString() });
        const l = data.leads.find((x) => x.id === Number(id));
        if (de === 'loja' && l && l.etapa === 'novo') { l.etapa = 'atendimento'; l.resposta_min = Math.max(1, Math.round((Date.now() - new Date(l.criado)) / 60000)); }
        this.save(data);
    },

    agenda() { return this.load().agenda; },
    agendar(item) {
        const data = this.load();
        item.id = Math.max(0, ...data.agenda.map((x) => x.id)) + 1;
        data.agenda.push(item);
        const l = data.leads.find((x) => x.id === Number(item.lead));
        if (l && ['novo', 'atendimento'].includes(l.etapa)) l.etapa = 'visita';
        this.save(data);
    },

    modulos() { return this.load().modulos ?? Object.fromEntries(MODULOS.map((m) => [m.key, m.pacotes.includes(IMOB.pacote)])); },
    ligarModulo(key, on) {
        const data = this.load();
        data.modulos = { ...this.modulos(), [key]: on };
        this.save(data);
    },
};

// ---- Módulos e pacotes --------------------------------------------------------

const PACOTES = ['Vitrine', 'Vendas', 'Inteligência'];
const MODULOS = [
    { key: 'site', nome: 'Site e carteira de imóveis', icon: 'ri-home-4-line', desc: 'Site com domínio próprio, busca de imóveis com filtros, SEO e blog.', pacotes: ['Vitrine', 'Vendas', 'Inteligência'] },
    { key: 'portal', nome: `Publicação no ${PORTAL.nome}`, icon: 'ri-store-2-line', desc: 'Os imóveis entram sozinhos no portal, e os leads de lá chegam aqui.', pacotes: ['Vitrine', 'Vendas', 'Inteligência'] },
    { key: 'comercio', nome: 'Central de Comércio', icon: 'ri-funds-line', desc: 'Leads e captações num funil, com origem, imóvel de interesse e distribuição para os corretores.', pacotes: ['Vendas', 'Inteligência'] },
    { key: 'whatsapp', nome: 'WhatsApp e atendimento assistido', icon: 'ri-whatsapp-line', desc: 'Caixa de WhatsApp da imobiliária com respostas sugeridas pela IA, que conhece a carteira.', pacotes: ['Vendas', 'Inteligência'] },
    { key: 'app', nome: 'App do corretor', icon: 'ri-smartphone-line', desc: 'Aviso de lead novo no celular, visitas do dia e atendimento na palma da mão.', pacotes: ['Vendas', 'Inteligência'] },
    { key: 'analise', nome: 'Análise de atendimento', icon: 'ri-chat-check-line', desc: 'A IA avalia as conversas, mede o tempo de resposta e mostra os negócios que escaparam.', pacotes: ['Inteligência'] },
    { key: 'rastreamento', nome: 'Rastreamento', icon: 'ri-route-line', desc: 'Links e botões rastreados por campanha, e negócio fechado enviado de volta ao Meta e ao Google.', pacotes: ['Inteligência'] },
    { key: 'campanhas', nome: 'Central de Campanhas', icon: 'ri-megaphone-line', desc: 'Contas do Meta e do Google, custo por lead e por negócio, catálogo da carteira.', pacotes: ['Inteligência'] },
    { key: 'mercado', nome: 'Inteligência de mercado', icon: 'ri-line-chart-line', desc: 'Valor do m² contra a região, imóveis parados e o que os compradores procuram.', pacotes: ['Inteligência'] },
    { key: 'performance', nome: 'Central de Performance', icon: 'ri-dashboard-3-line', desc: 'Painel do dono: negócios, VGV, comissões, funil, retorno por canal e ranking dos corretores.', pacotes: ['Inteligência'] },
];

// ---- Mercado e desempenho ------------------------------------------------------

// O que os clientes buscaram no portal na região nos últimos 30 dias e a imobiliária não tem.
const DEMANDA = [
    { modelo: 'Apartamento 2 quartos no Centro', buscas: 486, ofertas: 3, preco: 'R$ 380 a 460 mil' },
    { modelo: 'Aluguel 2 quartos com garagem', buscas: 432, ofertas: 5, preco: 'R$ 1.800 a 2.400/mês' },
    { modelo: 'Casa térrea 3 quartos com pátio', buscas: 351, ofertas: 4, preco: 'R$ 650 a 850 mil' },
    { modelo: 'Terreno em condomínio fechado', buscas: 268, ofertas: 2, preco: 'R$ 220 a 320 mil' },
    { modelo: 'Sala comercial até 50 m²', buscas: 190, ofertas: 3, preco: 'R$ 1.500 a 2.200/mês' },
    { modelo: 'Apartamento 3 quartos na Matriz', buscas: 176, ofertas: 2, preco: 'R$ 550 a 700 mil' },
];

// Negócios fechados e VGV (valor geral de vendas) dos últimos meses (o mês atual vem dos leads).
const HISTORICO = [
    { mes: 'jul', vendas: 5, faturamento: 3420000 },
    { mes: 'ago', vendas: 6, faturamento: 4180000 },
    { mes: 'set', vendas: 5, faturamento: 3610000 },
    { mes: 'out', vendas: 7, faturamento: 4870000 },
    { mes: 'nov', vendas: 8, faturamento: 5320000 },
];

// Médias anônimas da rede (imobiliárias que aceitaram participar), para comparação.
const REDE = { resposta_min: 22, conversao: 0.05, nota: 6.8, dias_venda: 94 };

// Análise de atendimento feita pela IA, por corretor.
const ANALISE = {
    1: { nota: 8.4, pontos: ['Sempre propõe a visita com dia e hora', 'Explica bem o financiamento'], melhorar: ['Demora para responder fora do horário'] },
    2: { nota: 9.0, pontos: ['Responde em poucos minutos', 'Manda planta e vídeo antes da visita'], melhorar: ['Poderia perguntar sobre permuta mais cedo'] },
    3: { nota: 6.1, pontos: ['Conhece bem os bairros'], melhorar: ['Tempo de resposta alto à tarde', 'Não faz o retorno depois da visita', 'Passa o valor sem falar do m² da região'] },
    4: { nota: 7.7, pontos: ['Tom cordial, clientes elogiam', 'Organiza bem as visitas'], melhorar: ['Esquece de registrar a proposta no funil'] },
};
const OBJECOES = [
    { texto: 'Valor acima do esperado', qtd: 34 },
    { texto: 'Financiamento não cobre o valor', qtd: 22 },
    { texto: 'Condomínio alto', qtd: 17 },
    { texto: 'Quer ver mais opções antes', qtd: 15 },
    { texto: 'Localização ou bairro', qtd: 11 },
];

// Imobiliárias da rede (fictícias) e a carteira delas no portal.
const IMOBS_REDE = [
    { id: 'habitat', nome: 'Habitat Imóveis', cidade: 'Videira', uf: 'SC', nota: 4.9, avaliacoes: 286, verificada: true, desde: 2026 },
    { id: 'vale-imoveis', nome: 'Vale Imóveis', cidade: 'Caçador', uf: 'SC', nota: 4.7, avaliacoes: 174, verificada: true, desde: 2026 },
    { id: 'serra-negocios', nome: 'Serra Negócios Imobiliários', cidade: 'Joaçaba', uf: 'SC', nota: 4.8, avaliacoes: 231, verificada: true, desde: 2026 },
    { id: 'morada-sul', nome: 'Morada Sul', cidade: 'Fraiburgo', uf: 'SC', nota: 4.6, avaliacoes: 98, verificada: false, desde: 2026 },
    { id: 'pinhal-imoveis', nome: 'Pinhal Imóveis', cidade: 'Concórdia', uf: 'SC', nota: 4.8, avaliacoes: 152, verificada: true, desde: 2026 },
];
const imobRede = (id) => IMOBS_REDE.find((l) => l.id === id);

// Anúncios do portal: a carteira da Habitat (vinda do site) e a das outras imobiliárias.
function anunciosPortal() {
    const r = rng(7);
    const habitat = Store.publicados().map((v) => ({ ...v, loja: 'habitat', uid: `hb-${v.id}` }));
    const outros = [];
    const bases = IMOVEIS_INICIAIS;
    IMOBS_REDE.slice(1).forEach((imob, li) => {
        for (let k = 0; k < 6; k++) {
            const b = bases[(li * 5 + k * 3) % bases.length];
            const fator = 0.85 + r() * 0.25;
            const preco = b.fin === 'aluguel' ? Math.round((b.preco * fator) / 50) * 50 : Math.round((b.preco * fator) / 5000) * 5000;
            const v = imovelInicial({ ...b, bairro: pick(r, ['Centro', 'São Cristóvão', 'Bela Vista', 'Jardim', 'Santa Rosa', 'Universitário']), area: Math.round(b.area * (0.9 + r() * 0.2)), preco, media: Math.round(preco * (0.96 + r() * 0.09)), destaque: k === 0, status: 'disponivel' }, 100 + li * 10 + k, imob.cidade);
            outros.push({ ...v, loja: imob.id, uid: `${imob.id}-${k}` });
        }
    });
    return [...habitat, ...outros];
}

// ---- Formatação -------------------------------------------------------------------

const fmt = {
    preco: (n) => Number(n).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }),
    mil: (n) => (n >= 1e6 ? `R$ ${(n / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 2 })} mi` : `R$ ${Math.round(n / 1000).toLocaleString('pt-BR')} mil`),
    num: (n) => Number(n).toLocaleString('pt-BR'),
    pct: (n, d = 0) => `${(n * 100).toLocaleString('pt-BR', { maximumFractionDigits: d, minimumFractionDigits: d })}%`,
    m2: (n) => `${Number(n).toLocaleString('pt-BR')} m²`,
    data: (iso) => new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
    dia: (iso) => new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
    hora: (iso) => new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    // "Apartamento 3 quartos", "Terreno 450 m²".
    titulo: (v) => `${v.tipo} ${v.quartos ? `${v.quartos} ${v.quartos === 1 ? 'quarto' : 'quartos'}` : fmt.m2(v.area)}`,
    // Para frases: "apartamento de 3 quartos no Centro".
    nome: (v) => `${v.tipo.toLowerCase()}${v.quartos ? ` de ${v.quartos} ${v.quartos === 1 ? 'quarto' : 'quartos'}` : ` de ${fmt.m2(v.area)}`} ${v.bairro === 'Centro' ? 'no' : 'no bairro'} ${v.bairro}`,
    local: (v) => `${v.bairro}, ${v.cidade}`,
    // "112 m² · 3 quartos · 2 vagas".
    resumo: (v) => [fmt.m2(v.area), v.quartos ? `${v.quartos} ${v.quartos === 1 ? 'quarto' : 'quartos'}` : null, v.vagas ? `${v.vagas} ${v.vagas === 1 ? 'vaga' : 'vagas'}` : null].filter(Boolean).join(' · '),
    // Valor com "/mês" quando é aluguel.
    valor: (v) => `${fmt.preco(v.preco)}${v.finalidade === 'aluguel' ? '/mês' : ''}`,
    min: (m) => (m == null ? '—' : m < 60 ? `${m} min` : `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}`),
    ha: (iso) => {
        const m = Math.round((Date.now() - new Date(iso)) / 60000);
        if (m < 1) return 'agora';
        if (m < 60) return `há ${m} min`;
        if (m < 1440) return `há ${Math.floor(m / 60)} h`;
        const d = Math.floor(m / 1440);
        return d === 1 ? 'ontem' : `há ${d} dias`;
    },
};

const STATUS = { disponivel: 'Disponível', reservado: 'Com proposta', vendido: 'Vendido', alugado: 'Alugado' };

// Imagem que não carrega vira um desenho neutro, para o layout não quebrar.
const FOTO_VAZIA = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 640"><rect width="960" height="640" fill="#e8ebf0"/><path d="M300 330 480 200l180 130v170H300z" fill="#c5ccd6"/><rect x="440" y="400" width="80" height="100" fill="#9aa4b2"/></svg>');
document.addEventListener('error', (e) => {
    if (e.target.tagName === 'IMG' && !e.target.dataset.fallback) {
        e.target.dataset.fallback = '1';
        e.target.src = FOTO_VAZIA;
    }
}, true);

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const params = () => Object.fromEntries(new URLSearchParams(location.search));
const iniciais = (nome) => nome.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
