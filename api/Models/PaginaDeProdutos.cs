namespace CatalogoApi.Models;

public class PaginaDeProdutos
{
    public int Page { get; set; }
    public int PageSize { get; set; }
    public int Total { get; set; }
    public List<Produto> Items { get; set; } = new();
}