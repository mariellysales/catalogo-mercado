using CatalogoApi.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddScoped<IProdutoService, ProdutoService>();

builder.Services.AddCors(options =>
    options.AddDefaultPolicy(policy => policy.WithOrigins("http://localhost:4200")));

var app = builder.Build();

app.UseCors();

app.MapGet("/", () => "Hello World!");

app.MapGet("/produtos", (IProdutoService service) => service.Listar());

app.MapGet("/produtos/{id}", (int id, IProdutoService service) =>
    service.BuscaPorId(id) is { } produto ? Results.Ok(produto) : Results.NotFound());

app.MapGet("/produtos/estoque-baixo", (IProdutoService service) => service.ListarEstoqueBaixo());

app.MapGet("v2/produtos", (IProdutoService service, string? nome, int page = 1, int pageSize = 10) =>
{
    if (page < 1 || pageSize < 1 || pageSize > 50)
        return Results.BadRequest(new { erro = "page deve ser 1 ou mais, pagesize entre 1 e 50" });

    return Results.Ok(service.ListarPaginado(nome, page, pageSize));
});

app.Run();
