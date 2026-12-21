using CatalogoApi.Models;
using CatalogoApi.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddScoped<IProdutoService, ProdutoService>();

var app = builder.Build();

app.MapGet("/", () => "Hello World!");

app.MapGet("/produtos", (IProdutoService service) => service.Listar());

app.MapGet("/produtos/{id}", (int id, IProdutoService service) =>
    service.BuscaPorId(id) is { } produto ? Results.Ok(produto) : Results.NotFound());

app.MapGet("/produtos/estoque-baixo", (IProdutoService service) => service.ListarEstoqueBaixo());

app.Run();
