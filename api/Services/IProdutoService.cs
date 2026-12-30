using CatalogoApi.Models;

namespace CatalogoApi.Services;

public interface IProdutoService
{
    List<Produto> Listar();
    Produto? BuscaPorId(int id);

    List<Produto> ListarEstoqueBaixo(int limite = 5);
    PaginaDeProdutos ListarPaginado(string? nome, int page, int pageSize);
}