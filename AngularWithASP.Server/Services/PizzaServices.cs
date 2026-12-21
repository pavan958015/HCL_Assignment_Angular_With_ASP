using System.Collections.Concurrent;
using AngularWithASP.Server.Models;

namespace AngularWithASP.Server.Services;

public class PizzaService
{
    private readonly ConcurrentDictionary<int, Pizza> _pizzas = new(new[]
    {
        new KeyValuePair<int, Pizza>(1, new Pizza { Id = 1, Name = "Classic Italian", IsGlutenFree = false }),
        new KeyValuePair<int, Pizza>(2, new Pizza { Id = 2, Name = "Veggie", IsGlutenFree = true })
    });
    private int _nextId = 2;

    public IEnumerable<Pizza> GetAll() => _pizzas.Values.OrderBy(pizza => pizza.Id).ToArray();

    public Pizza? Get(int id) => _pizzas.GetValueOrDefault(id);

    public void Add(Pizza pizza)
    {
        pizza.Id = Interlocked.Increment(ref _nextId);
        _pizzas[pizza.Id] = pizza;
    }

    public bool Delete(int id) => _pizzas.TryRemove(id, out _);

    public bool Update(Pizza pizza)
    {
        while (_pizzas.TryGetValue(pizza.Id, out var existingPizza))
        {
            if (_pizzas.TryUpdate(pizza.Id, pizza, existingPizza))
                return true;
        }

        return false;
    }
}
