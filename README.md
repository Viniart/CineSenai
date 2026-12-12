# 🎬 CineSenai

**CineSenai** é uma aplicação web de uma plataforma de cinema, desenvolvida com React. O projeto simula a experiência de navegação em um serviço de exibição e reserva de ingressos, permitindo que os usuários explorem filmes, consultem sessões disponíveis e realizem reservas.

A aplicação foi desenvolvida com foco na construção de interfaces dinâmicas, componentização, gerenciamento de estados, navegação entre páginas e integração com uma API para consumo de dados.

## 📸 Demonstração

### Login
<img width="439" height="507" alt="image" src="https://github.com/user-attachments/assets/e4adf9c8-95d7-48e2-8d12-892012a2696c" />

### Página inicial
<img width="1180" height="914" alt="image" src="https://github.com/user-attachments/assets/6b85d4be-ef1e-4213-9b35-b268b07a9dfa" />

### Sessões
<img width="1181" height="473" alt="image" src="https://github.com/user-attachments/assets/29d013ab-dd7b-499b-9abd-fe3624df8735" />

### Reservas
<img width="1129" height="678" alt="image" src="https://github.com/user-attachments/assets/88446c75-6a65-4222-915a-99af74e4eba4" />


## 🚀 Funcionalidades

- **Catálogo de filmes:** visualização dos filmes disponíveis na plataforma.
- **Filtros por gênero:** possibilidade de filtrar os filmes de acordo com suas categorias.
- **Autenticação de usuários:** interface de login e gerenciamento do estado de autenticação.
- **Navegação entre páginas:** navegação dinâmica utilizando React Router.
- **Consulta de sessões:** visualização das sessões disponíveis para os filmes.
- **Reserva de ingressos:** fluxo de seleção e realização de reservas.
- **Controle de acesso:** proteção de rotas e restrição de funcionalidades administrativas.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| JavaScript | Linguagem de programação |
| React | Construção da interface e componentes |
| Vite | Ferramenta de desenvolvimento e build |
| React Router DOM | Gerenciamento de rotas e navegação |
| CSS3 | Estilização e layout |
| API REST | Comunicação e consumo de dados do backend |

## 🧩 Conceitos aplicados

Durante o desenvolvimento, foram trabalhados conceitos importantes do ecossistema React:

- **Componentização:** criação de componentes reutilizáveis para organizar a interface.
- **Hooks:** utilização de `useState` e `useEffect` para gerenciamento de estados e efeitos colaterais.
- **Context API:** compartilhamento de informações de autenticação entre diferentes componentes.
- **React Router:** gerenciamento de rotas, navegação e parâmetros de URL.
- **Consumo de APIs:** comunicação com o backend para autenticação, consulta de filmes, sessões e reservas.
- **Rotas protegidas:** controle de acesso a páginas conforme o estado de autenticação e o perfil do usuário.

## 📂 Organização do repositório

O repositório contém duas versões do projeto:

```text
CineSenai/
├── Versao_Aula/
│   └── CineSenai/
│
├── Versao_Teste/
│   └── CineSenai/
│
└── README.md
```

- **Versao_Aula:** versão utilizada como referência para o desenvolvimento e acompanhamento do projeto.
- **Versao_Teste:** versão destinada à implementação e validação das funcionalidades.

## ⚙️ Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- npm instalado.
- Backend da aplicação disponível e configurado para atender às requisições do frontend.

### 1. Clone o repositório

```bash
git clone https://github.com/Viniart/CineSenai.git
```

### 2. Acesse a pasta do projeto

Escolha uma das versões disponíveis:

```bash
cd CineSenai/Versao_Teste/CineSenai
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Inicie a aplicação

```bash
npm run dev
```

### 5. Acesse no navegador

O Vite disponibilizará o endereço local da aplicação no terminal, geralmente:

```text
http://localhost:5173
```

> **Observação:** para utilizar todas as funcionalidades, é necessário que o backend esteja em execução e que o endereço da API esteja configurado corretamente no frontend.

## 🎯 Objetivo do projeto

O CineSenai tem como objetivo aplicar conhecimentos de desenvolvimento frontend com React na construção de uma aplicação que simula um cenário real de utilização.

O projeto permite explorar desde a organização de componentes e construção de interfaces até a integração com serviços externos, autenticação, controle de acesso e implementação de fluxos de navegação e reserva.

---

**Desenvolvido por [Viniart](https://github.com/Viniart)**

