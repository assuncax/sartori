# Site — Dra. Brenda Sartori

Site institucional (estático) para **Dra. Brenda Sartori — Nanoblading & Estética Avançada**.
Feito em HTML, CSS e JavaScript puros: leve, rápido e sem dependências. Pode ser
hospedado de graça em qualquer lugar.

## Como ver o site
Basta abrir o arquivo `index.html` no navegador (duplo clique).

## Estrutura
```
sartori/
├── index.html          → conteúdo do site
├── css/style.css       → visual / estilo
├── js/main.js          → interações (menu, animações, formulário)
└── imagens/            → coloque as fotos aqui (veja imagens/LEIA-ME.txt)
```

## ✅ O que você PRECISA personalizar antes de publicar

1. **Fotos** — leia `imagens/LEIA-ME.txt` e coloque as fotos do Instagram na pasta `imagens/`.

2. **WhatsApp** — substitua o número de exemplo `5500000000000` pelo número real
   (formato: 55 + DDD + número, só dígitos — ex: `5544999998888`) em **2 lugares**:
   - `js/main.js` → linha `const WHATSAPP = '...'` (usado pelo formulário)
   - `index.html` → busque por `wa.me/5500000000000` (botão flutuante e seção de contato)

3. **Telefone** — em `index.html`, busque por `tel:+5500000000000` e por `(00) 00000-0000`.

4. **Endereço / cidade** — em `index.html`, busque por `Sua cidade — Endereço do estúdio`.

5. **Textos** — onde houver o comentário `TROCAR:` no `index.html`, ajuste o texto
   (bio, depoimentos reais, anos de experiência no selo "+5").

> Dica: abra o `index.html` em um editor de texto e use Ctrl+F para achar cada item.

## Como publicar (grátis)
- **Netlify**: arraste a pasta `sartori` em https://app.netlify.com/drop
- **Vercel** ou **GitHub Pages** também funcionam.
- Ou hospedagem própria: suba os arquivos via FTP.

Para um domínio próprio (ex: `brendasartori.com.br`), registre o domínio
(ex: registro.br) e aponte para o serviço de hospedagem escolhido.
