using CatalogoApi.Models;

namespace CatalogoApi.Services;

public interface IProdutoService
{
    List<Produto> Listar();
    Produto? BuscaPorId(int id);
}