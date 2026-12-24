# Portfólio · Matheus Neves

Site pessoal de Matheus Neves, engenheiro de software em transição para SOC.

👉 **[www.matheusnsp.com.br](https://www.matheusnsp.com.br)**

![Página inicial do portfólio](./public/img/portfolio.webp)

---

## O que tem no site

* **Uma cena contínua em WebGL:** o retrato se desfaz em tráfego de rede, passa por controles de segurança e vira um globo que gira de Canberra ao Rio
* **Demonstração de segurança:** cinco requisições e o controle do sistema da Cruz Vermelha que barra cada ataque
* **8 projetos com estudo de caso:** contexto, o que foi feito, resultado, tecnologias e links
* **PT / EN:** conteúdo, título da aba e currículo trocam de idioma
* **Pensado para qualquer tela:** a cena se reorganiza no celular e reduz pontos e resolução em aparelhos lentos
* **Instalável como app**, com ícones e `site.webmanifest`

## Tecnologias

* **WebGL e GLSL** para a cena, sem biblioteca 3D
* **Lenis** para a rolagem suave
* **Vite** para desenvolvimento e build
* HTML, CSS e JavaScript, sem framework
* Hospedagem na **Vercel**

## Rodar localmente

```bash
git clone https://github.com/matheusnsp/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Abra `http://localhost:5173`.

Para gerar a versão de produção: `npm run build` (a saída fica em `dist/`).

## Publicação

A Vercel publica sozinha a cada push na branch `main`. Não é preciso rodar nenhum comando de deploy.

## Onde editar

| O quê | Onde |
| --- | --- |
| Textos em PT/EN | objeto `S` em `src/site/main.js` |
| Trajetória, projetos e competências | `CHAPTERS`, `PROJECTS` e `KIT` em `src/site/data.js` |
| Cena em WebGL | `src/site/scene.js` |
| Estrutura da página e metatags | `index.html` |
| Estilos | `src/site/style.css` |
| Imagens | `public/img/` |
| Currículos e relatório | `public/*.pdf` |
| Logo, favicon e ícones de app | `public/logo.svg`, `public/icons/`, `public/site.webmanifest` |

**Retrato:** `matheus.webp` é a foto nítida; `pontos.webp` é a mesma foto sem fundo, em 240 px, usada para gerar as partículas. As duas precisam ter o mesmo enquadramento.

**Versão anterior:** a versão com o retrato em galáxia está na branch `site-particulas`.

O app React anterior continua em `src/App.jsx` e `src/_novo/` apenas como referência; ele não é mais usado pela página.

## Contato

* E-mail: [matheusn.dev@gmail.com](mailto:matheusn.dev@gmail.com)
* LinkedIn: [linkedin.com/in/matheusnsp](https://www.linkedin.com/in/matheusnsp)
* GitHub: [github.com/matheusnsp](https://github.com/matheusnsp)

## Licença

Projeto de uso pessoal, disponível apenas como referência. Para outros usos, entre em contato.
