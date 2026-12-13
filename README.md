# Zênite

Site do banco de questões da UFRGS e da PUCRS. HTML, CSS e JavaScript puros, sem etapa de build.

## Abrir

Precisa de um servidor local, porque o navegador bloqueia as texturas do efeito de rasgo quando o arquivo é aberto direto:

```bash
python3 -m http.server 8765
```

Depois abre `http://localhost:8765`. A página inicial lista as versões.

## Pastas

- `versoes/v1/`: primeira versão (8 telas, rasgo, transições, modo escuro). `base-anterior.html` é a página única que veio antes.
- `versoes/v2/`: versão atual (claro e escuro, gamificada, XP e nível, desempenho por matéria e tópico, transição própria pra cada aba).
- `referencias/`: as telas dos PDFs usadas como referência de cada versão.

Cada versão é independente: tem o próprio `index.html`, `css/`, `js/`, `assets/` e `vendor/` (GSAP, ScrollTrigger, SplitText e Lenis).
