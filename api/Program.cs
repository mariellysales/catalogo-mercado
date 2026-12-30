using System.Text;
using CatalogoApi.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Security.Claims;
using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.AspNetCore.Identity.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddScoped<IProdutoService, ProdutoService>();

builder.Services.AddCors(options =>
    options.AddDefaultPolicy(policy => policy.WithOrigins("http://localhost:4200")));

var jwtKey = builder.Configuration["Jwt:Key"]!;
var jwtIssuer = builder.Configuration["Jwt:Issuer"];
var jwtAudience = builder.Configuration["Jwt:Audience"];

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = jwtIssuer,
            ValidateAudience = true,
            ValidAudience = jwtAudience,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey)),
        };
    });

builder.Services.AddAuthorization();


var app = builder.Build();

app.UseCors();
app.UseAuthentication();
app.UseAuthorization();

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
}).RequireAuthorization();

app.MapPost("/login", (LoginRequest login) =>
{
    if (login.Usuario != "admin" || login.Senha != "123456")
        return Results.Unauthorized();

    var descriptor = new SecurityTokenDescriptor
    {
        Subject = new ClaimsIdentity(new[]
        {
            new Claim(ClaimTypes.Name, login.Usuario),
            new Claim(ClaimTypes.Role, "admin"),
        }),
        Expires = DateTime.UtcNow.AddHours(1),
        Issuer = jwtIssuer,
        Audience = jwtAudience,
        SigningCredentials = new SigningCredentials(
            new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey)),
            SecurityAlgorithms.HmacSha256),
    };

    var token = new JsonWebTokenHandler().CreateToken(descriptor);

    return Results.Ok(new { token });
});

app.Run();
record LoginRequest(string Usuario, string Senha);
