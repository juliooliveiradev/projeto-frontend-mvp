# BookVerse — Biblioteca Digital

MVP de front-end avançado desenvolvido com **React**, explorando **componentização**, **roteamento de páginas** e **simulação de requisições** via JSON local.

BookVerse é uma biblioteca digital interativa onde o usuário pode explorar um catálogo de livros, fazer login, alugar títulos por um período definido, devolver livros e receber avisos de atraso com multa — tudo com feedback visual e layout responsivo.

## Funcionalidades

- **Página Inicial** — hero section com destaques da coleção
- **Catálogo** — busca por título/autor e filtro por categoria (com parâmetros na URL)
- **Detalhes do Livro** — rota dinâmica `/livro/:id` com aluguel por período escolhido pelo usuário
- **Login / Cadastro** — autenticação simulada via `localStorage` (conta demo: `maria@bookverse.com` / `123456`)
- **Minha Conta** — aluguéis ativos, devolução, histórico e avisos de atraso (multa de R$ 2,00/dia)
- **Favoritos** — lista persistente no `localStorage`
- **Capas locais** — imagens em `public/images/`
- **Página 404** — rota de erro para URLs inexistentes

## Componentes reutilizáveis

| Componente       | Descrição                                              |
| ---------------- | ------------------------------------------------------ |
| `Header`         | Logo e navegação com links ativos                      |
| `SearchField`    | Campo de busca com input, botão e limpar               |
| `BookCard`       | Card com imagem, título, descrição e ações              |
| `Button`         | Botão estilizado com variantes e animações             |
| `Alert`          | Feedback de sucesso, erro, aviso e info                 |
| `Tooltip`        | Dicas explicativas em botões e ícones                  |
| `Modal`          | Confirmação para ações críticas (reserva, limpar)      |
| `LoadingSpinner` | Indicador de carregamento                              |

## Hooks de navegação (React Router)

- **`useNavigate`** — redirecionamento após reserva e navegação entre páginas
- **`useParams`** — captura do ID do livro na URL (`/livro/:id`)
- **`useLocation`** — leitura da URL atual e query params no catálogo

## Pré-requisitos

- [Node.js](https://nodejs.org/) versão 18 ou superior
- npm (incluso com o Node.js)

## Instalação

1. Clone o repositório:

```bash
git clone https://github.com/SEU_USUARIO/projeto-frontend-mvp.git
cd projeto-frontend-mvp
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

4. Acesse no navegador: `http://localhost:5173`

## Scripts disponíveis

| Comando           | Descrição                            |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Inicia o servidor de desenvolvimento |
| `npm run build`   | Gera a build de produção             |
| `npm run preview` | Visualiza a build de produção        |

## Estrutura de pastas

```
src/
├── components/       # Componentes reutilizáveis
│   ├── Alert/
│   ├── BookCard/
│   ├── Button/
│   ├── Header/
│   ├── Layout/
│   ├── LoadingSpinner/
│   ├── Modal/
│   ├── SearchField/
│   └── Tooltip/
├── data/             # JSON com dados simulados
│   └── books.json
├── hooks/            # Hooks customizados
│   ├── useAlert.jsx
│   └── useFavorites.jsx
├── pages/            # Páginas da aplicação
│   ├── BookDetail/
│   ├── Catalog/
│   ├── Favorites/
│   ├── Home/
│   └── NotFound/
├── services/         # Simulação de API
│   └── bookService.js
├── App.jsx           # Rotas da aplicação
├── main.jsx          # Ponto de entrada
└── index.css         # Estilos globais
```

## Tecnologias

- React 19
- React Router DOM 7
- Vite 8

## Autor

Desenvolvido como MVP para a disciplina de **Desenvolvimento Front-end Avançado**.
