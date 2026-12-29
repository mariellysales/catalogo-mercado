# Catálogo do Mercado

Catálogo de produtos de mercado com front em **Angular** e API em **C# (ASP.NET Core)**, usando a biblioteca de componentes **PO UI**. Projeto de estudo: venho do back-end com PHP/Laravel e construí este projeto para aprender o ecossistema Angular + .NET na prática, um conceito por commit.

## O que o projeto faz

- Lista os produtos numa tabela com preço formatado em reais e etiqueta de situação do estoque
- Filtra só os produtos com estoque baixo (5 unidades ou menos)
- Abre o detalhe de cada produto, com preço, estoque e alerta de reposição

## Tecnologias e conceitos praticados

**Front-end (Angular 22)**
- Componentes standalone, templates com `@for` e `@if`
- Signals e `computed` para o estado da tela (filtro de estoque)
- Service com injeção de dependência
- `HttpClient` com Observables, convertidos em signal com `toSignal`
- Rotas com parâmetro (`produtos/:id`) e lazy loading com `loadComponent`
- PO UI: `po-page-list`, `po-table`, `po-page-default`, `po-widget`, `po-info`, `po-tag`, toolbar e menu

**Back-end (.NET 10, Minimal API)**
- Modelo `Produto` com propriedades
- Interface `IProdutoService` como contrato e `ProdutoService` com a implementação
- Injeção de dependência (`AddScoped`)
- LINQ para filtrar e ordenar (rota de estoque baixo)
- Respostas `200 OK` e `404 Not Found`
- CORS liberado só para o front em `http://localhost:4200`

## Estrutura

```
catalogo-mercado/
├── api/                    # API em C# (ASP.NET Core)
│   ├── Models/Produto.cs
│   ├── Services/           # IProdutoService + ProdutoService
│   └── Program.cs          # rotas, DI e CORS
└── src/app/                # front em Angular
    ├── produto-service.ts
    ├── produto-lista/      # tabela de produtos
    ├── produto-detalhe/    # detalhe do produto (carregado sob demanda)
    └── app.routes.ts
```

## Endpoints da API

| Método | Rota | Retorno |
| --- | --- | --- |
| GET | `/produtos` | Todos os produtos |
| GET | `/produtos/{id}` | Um produto, ou 404 |
| GET | `/produtos/estoque-baixo` | Produtos com estoque baixo, do menor para o maior |

## Como rodar

Pré-requisitos: Node.js 22, Angular CLI e .NET SDK 10.

**1. API** (em um terminal)

```bash
cd api
dotnet watch
```

A API sobe em `http://localhost:5065`.

**2. Front-end** (em outro terminal, na raiz do projeto)

```bash
npm install
ng serve
```

Abra `http://localhost:4200`.

## Próximos passos

- Cadastro, edição e exclusão de produtos (CRUD completo)
- Persistência em banco com Entity Framework no lugar da lista em memória
