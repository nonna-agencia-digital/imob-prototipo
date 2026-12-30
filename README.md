# Protótipo para imobiliárias · navegável

Protótipo estático do produto para imobiliárias: site da imobiliária, painel com as centrais, portal agregador (VitrineMob Imóveis) e app do corretor. A imobiliária, as pessoas e os números são fictícios. Os dados ficam no `localStorage` do navegador e podem ser restaurados pelo botão "Restaurar dados".

Abra `index.html` para começar. As fotos dos imóveis vêm do Wikimedia Commons e do rawpixel; os créditos estão em `loja/creditos.html`.

## Estilos do site da imobiliária

O site da imobiliária tem quatro estilos de layout para o cliente escolher: Clássico, Alto padrão, Busca primeiro e Moderno.
A imobiliária, os imóveis e o painel são os mesmos; mudam a página inicial, o cabeçalho, os cards, as letras e as cores.

- Troque pelo seletor da barra do protótipo ou por `?estilo=classico|alto|busca|moderno` no endereço. A escolha fica salva no navegador.
- `loja/estilos.html` compara os quatro, com uma prévia de cada um (capturas em `loja/estilos/`).
- `loja/estilos.js` define os estilos, `loja/estilo-<nome>.css` traz o visual de cada um e `loja/home.js` monta a página inicial de cada estilo.

## Comparador

O site e o portal têm o comparador de imóveis, como os widgets "Botão comparar" e "Comparar" do Arkanno CMS: o botão
Comparar nos cards e na página do imóvel, uma barra com os escolhidos e a página `comparar.html`, com até 4 imóveis lado a lado
e o melhor valor de cada linha em verde. Valor e IPTU só competem entre imóveis da mesma finalidade.
O código fica em `comparar.js` e `comparar.css`, um par em `loja/` e outro em `portal/`.
