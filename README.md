# Blog Next.js

Projeto desenvolvido com **Next.js 15**, utilizando **App Router**, **rotas dinâmicas**, **Server Components**, **SEO dinâmico** e **geração estática de páginas (SSG)**.

## Sobre o Projeto

Este projeto consiste em um blog onde os artigos são carregados dinamicamente a partir de um arquivo JSON local. Cada artigo possui sua própria rota dinâmica e metadados específicos para SEO.

O objetivo foi praticar conceitos fundamentais do Next.js 15, incluindo:

* App Router
* Rotas Dinâmicas
* Server Components
* SEO com generateMetadata
* Static Site Generation (SSG)
* CSS Modules
* Organização de projeto com TypeScript

## Tecnologias Utilizadas

* Next.js 15
* React
* TypeScript
* CSS Modules
* App Router

## Estrutura do Projeto

```bash
src/
│
├── app/
│   ├── artigos/
│   │   └── [slug]/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── not-found.tsx
│   └── globals.css
│
├── data/
│   └── artigos.json
│
├── lib/
│   └── artigos.ts
│
└── types/
    └── artigo.ts
```

## Funcionalidades

* Listagem de artigos na página inicial
* Rotas dinâmicas para cada artigo
* SEO dinâmico com generateMetadata
* Geração estática utilizando generateStaticParams
* Página personalizada para conteúdo não encontrado (404)
* Interface responsiva utilizando CSS Modules

## Como Executar o Projeto

Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

Acesse a pasta do projeto:

```bash
cd blog-nextjs
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

Abra no navegador:

```bash
http://localhost:3000
```

## Build de Produção

```bash
npm run build
```

## Deploy

O projeto foi publicado utilizando a plataforma Vercel.

## Arquitetura

Este projeto utiliza o App Router do Next.js 15,
localizado em `src/app`, onde as rotas são
definidas através da estrutura de pastas.

## Autor

Diego Velausen

Projeto desenvolvido como atividade prática do curso de Next.js da EBAC.
