# Memória do projeto

## Objetivo
Landing page profissional para a Fazenda Gonçalves — fazenda angolana moderna com
forte presença na agricultura e na criação de animais.

Mensagem central: **"Da nossa terra para a sua mesa."**

## Stack e decisões técnicas
- HTML/CSS/JS puro (vanilla), sem frameworks
- **GSAP 3.12.5 + ScrollTrigger** (local em vendor/) para motion
- Tipografia: DM Serif Display (títulos) + Manrope (texto)
- lazy loading + imagens responsivas + prefers-reduced-motion
- Arquitetura de animações modular em `animations/`:
  - hero.js (timeline cinematográfica de entrada + parallax da foto)
  - scroll.js (ScrollTrigger: reveals, split de títulos, parallax, processo, count-up, desenho dos SVGs)
  - products.js (microinterações de hover nos cards)
  - cursor.js (ponto discreto + follow subtil das decorações)
- `script.js` = só lógica funcional (nav, menu, navegação ativa, ano)

### Nota técnica (encoding)
- Os arquivos devem ser guardados em UTF-8 sem BOM. NÃO usar `Get-Content`/`Set-Content`
  do PowerShell sem `-Encoding UTF8` — corrompe os acentos (mojibake).

## Estilo / Identidade visual (NOVA PALETA INSTITUCIONAL)
Institucional verde + dourado como destaque + creme orgânico:
- Verde Floresta #173F2A — principal, header, logo, sobre, footer
- Verde Fazenda #2F6B3F — botões, destaques, elementos agrícolas
- Dourado Trigo #C99A3D — detalhes premium, ícones, chamadas (só destaque)
- Terra #795548 — solo/madeira
- Areia Natural #E8D8B5 — fundos secundários
- Creme #F7F4EA — fundo principal
- Carvão #1E2721 — textos e títulos
- Verde Suave #A8C3A0 — backgrounds, cards suaves

Aplicação por seção:
- Header: fundo #173F2A, logo #F7F4EA, links #E8D8B5, CTA #C99A3D
- Hero: fundo #F7F4EA, título #173F2A, texto #647067, CTA primário #173F2A,
  CTA secundário transparente + borda #C99A3D
- Produtos: cards #FFFFFF, títulos #173F2A, detalhes #2F6B3F, destaques #C99A3D
- Sobre (A nossa terra): fundo #173F2A, texto #F7F4EA, destaques #C99A3D
- Footer: fundo #1E2721, texto #E8D8B5, links #A8C3A0

IMPORTANTE para o design:
- NÃO parecer template de IA: sem gradientes exagerados, sem glassmorphism,
  sem elementos flutuantes aleatórios, sem neon, sem partículas giratórias
- Estética editorial premium de branding agrícola real
- Cantos moderados (não radius:30px), bordas discretas, espaços vazios,
  assimetria controlada, narrativa TERRA→FAZENDA→PRODUÇÃO→PRODUTOS
- Microinterações discretas (scroll reveal, contadores, hover sutil, zoom leve)

## Estrutura da página (ordem narrativa)
1. Navbar (transparente → sólida no scroll): Início, A Fazenda, Produtos,
   Produção, Sobre nós, Contacto + CTA "Falar connosco"
2. Hero cinematográfico — foto realista fazenda angolana, headline
   "Da nossa terra para a sua mesa."
3. Produtos da terra (seção principal, catálogo premium, editável)
4. A nossa terra (editorial, #173F2A)
5. Processo de produção (01 Preparação → 06 Distribuição)
6. Nossa produção (números EDITÁVEIS, placeholders, nunca inventar)
7. Agricultura angolana (mapa de Angola subtil, "Produção local. Impacto local.")
8. Contacto (WhatsApp, Ligar, Email, Telefone, Localização)
9. Footer (#1E2721)

## Progresso atual
- [x] MEMORY.md inicial
- [x] 1ª versão da landing (substituída por nova identidade)
- [x] Nova identidade visual aplicada (paleta institucional + editorial)
- [x] Obter imagens reais de agricultura africana (Unsplash, 8 fotos em uso)
- [x] Reescrever index.html (nova estrutura completa)
- [x] Reescrever style.css (nova paleta, tipografia DM Serif + Manrope)
- [x] Reescrever script.js (lógica funcional)
- [x] **Etapa 2 — Motion design premium (GSAP)**
  - [x] Hero cinematográfico (timeline: imagem, overlay, headline stagger, sub, CTAs, folha)
  - [x] ScrollTrigger por secção (variedade: produtos stagger, terra oposto, processo progressivo, stats count-up)
  - [x] Split de títulos por palavra (data-split) com respeito a <em> dourado
  - [x] Parallax de profundidade nas fotos (hero + a nossa terra)
  - [x] SVGs decorativos editoriais (folha, raízes, linha processo, topográficas, ramo) com desenho de stroke
  - [x] Microinterações nos cards de produto (linha, elevação, zoom)
  - [x] Cursor discreto + follow subtil das decorações (desktop, 5–12px)
  - [x] suporte prefers-reduced-motion
- [x] Corrigir corrupção de encoding (UTF-8 sem BOM)
- [x] **Etapa 3 — Responsividade premium (mobile-first)**
  - [x] Container fluido (`--container-pad`) com `overflow-x: clip` global
  - [x] Tipografia e espaçamento fluidos (clamp) — nunca corta em 320px
  - [x] Navbar/menu mobile premium com GSAP (clip-path + stagger + backdrop), focus trap, ESC, clique-fora, scroll lock, safe-area
  - [x] Safe areas para notch/iPhone (navbar, menu, footer, hero)
  - [x] Breakpoints progressivos (1024) tablet / (640) mobile / (400) pequenos / (min 1440) largos + scroll-padding das âncoras
  - [x] Hero: 100svh, CTAs empilhados, título fluido, sem elementos sobrepostos
  - [x] Parallax/GSAP responsivos via `gsap.matchMedia()` (desktop forte / tablet reduzido / mobile sem)
  - [x] Touch: alvos confortáveis, active states, `@media (hover:none)` — hover só com ponteiro real
  - [x] SVGs decorativos escondidos ≤1024 (s/ sobreposição em coluna única); hero-leaf/topo ajustados
  - [x] Imagens: `loading="lazy"` + `decoding="async"` + preload/fetchpriority da hero + aspect-ratio (sem CLS)
  - [x] Corrigido bug latente do cursor (d.strength = NaN)

## Pendência (Etapa 3)
- WebP/AVIF + `srcset`/`sizes`: NÃO implementado — nenhuma ferramenta de conversão
  de imagem (ImageMagick/cwebp/ffmpeg/Pillow) disponível no ambiente. As JPGs
  optimizadas + lazy/async/preload + aspect-ratio já cobrem CLS e LCP.
  Rever a implementação quando houver tooling (ex.: gerar WebP e adicionar
  <picture><source> com fallback JPG).

## Etapa 2 — refinamento (detalhes)
- GSAP local em vendor/ (independente de CDN)
- Títulos com `data-split` são divididos em `.tw` (manter itálico/emo dourado via `.tw-em`)
- Decorações: desenho de stroke via stroke-dashoffset no scroll (hero animada na timeline)
- Reveal substituído de IntersectionObserver → ScrollTrigger.batch (com `.js .reveal` como gate)
- Contadores: rAF substituído por GSAP count-up

## Imagens (assets/)
Em uso: hero.jpg (hero), prod-milho.jpg (milho), prod-campo.jpg (mandioca),
prod-tomate.jpg (tomate), prod-hortala.jpg (hortaliças), prod-milho2.jpg (feijão),
colheita.jpg (frutas), maos.jpg (a nossa terra).
Não usadas (disponíveis para futuro): campo.jpg, worker.jpg, feira.jpg,
terra-verde.jpg, verde.jpg, prod-tomate.jpg extra. Todas são fotos reais de
agricultura africana baixadas do Unsplash (IDs verificados por pesquisa).
ATENÇÃO: substituir pelas fotos reais da fazenda quando disponíveis.

## Pendências / placeholders a preencher pelo usuário
- Números da produção: editar data-count em index.html (seção stats)
- Telefone / WhatsApp / Email: +244 000 000 000 e email placeholder no contacto
- Localização: [inserir província]
- Redes sociais: links vazios (#) no footer

## Preferências do usuário
- Comunicação em português
- Animações modernas porém discretas/profissionais (sem excesso)
- Design de agência premium, que NÃO pareça gerado por IA
- Paleta e aplicação conforme especificação acima
- Imagens que identifiquem a cultura/natureza angolana
- Reportagem/documental, sem stock photos óbvias
- Não inventar dados/produtos; usar placeholders editáveis onde falta informação
- Manter estrutura técnica existente onde estiver bem implementada

## Próximos passos
- Abrir index.html no navegador e validar visualmente as animações (etapa 2) e responsividade (etapa 3)
- Testar em dispositivos reais (Android/iPhone) e DevTools (320→1920, landscape, notch)
- Substituir placeholders (números, contactos, localização) pelos dados reais
- Substituir fotos Unsplash pelas fotos reais da fazenda, se desejado
- Implementar WebP/AVIF+srcset quando houver tooling de imagem disponível
- Opcional: refinar easing/durações de alguma secção específica após ver no browser
