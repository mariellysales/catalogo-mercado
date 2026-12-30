using CatalogoApi.Models;

namespace CatalogoApi.Services;

public class ProdutoService : IProdutoService
{
    private readonly List<Produto> _produtos = new()
    {
        new() { Id = 1, Nome = "Arroz 5kg", Preco = 27.90m, Estoque = 40 },
        new() { Id = 2, Nome = "Feijão carioca 1kg", Preco = 8.49m, Estoque = 3 },
        new() { Id = 3, Nome = "Leite integral 1L", Preco = 5.29m, Estoque = 120 },
        new() { Id = 4, Nome = "Café 500g", Preco = 18.90m, Estoque = 5 },
        new() { Id = 5, Nome = "Óleo de soja 900ml", Preco = 7.99m, Estoque = 60 },
    };

    public List<Produto> Listar() => _produtos;

    public Produto? BuscaPorId(int id) => _produtos.FirstOrDefault(p => p.Id == id);
    public List<Produto> ListarEstoqueBaixo(int limite = 5) =>
        _produtos
            .Where(p => p.Estoque <= limite)
            .OrderBy(p => p.Estoque)
            .ToList();

    public PaginaDeProdutos ListarPaginado(string? nome, int page, int pageSize)
    {
        var filtrados = string.IsNullOrWhiteSpace(nome)
            ? _produtos
            : _produtos.Where(p => p.Nome.Contains(nome, StringComparison.OrdinalIgnoreCase)).ToList();

        return new PaginaDeProdutos
        {
            Page = page,
            PageSize = pageSize,
            Total = filtrados.Count,
            Items = filtrados.Skip((page - 1) * pageSize).Take(pageSize).ToList(),
        };
    }
}