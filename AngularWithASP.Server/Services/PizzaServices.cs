using AngularWithASP.Server.Data;
using AngularWithASP.Server.Models;
using Microsoft.EntityFrameworkCore;

namespace AngularWithASP.Server.Services;

public class PizzaService
{
    private readonly AppDbContext _context;

    public PizzaService(AppDbContext context)
    {
        _context = context;
    }

    public IEnumerable<Pizza> GetAll() =>
        _context.Pizzas.AsNoTracking().OrderBy(p => p.Id).ToList();

    public Pizza? Get(int id) => _context.Pizzas.Find(id);

    public void Add(Pizza pizza)
    {
        _context.Pizzas.Add(pizza);
        _context.SaveChanges();
    }

    public bool Delete(int id)
    {
        var pizza = _context.Pizzas.Find(id);
        if (pizza is null) return false;

        _context.Pizzas.Remove(pizza);
        _context.SaveChanges();
        return true;
    }

    public bool Update(Pizza pizza)
    {
        if (!_context.Pizzas.Any(p => p.Id == pizza.Id)) return false;

        _context.Pizzas.Update(pizza);
        _context.SaveChanges();
        return true;
    }
}