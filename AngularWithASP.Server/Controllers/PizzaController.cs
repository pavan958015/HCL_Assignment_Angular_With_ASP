using AngularWithASP.Server.Models;
using AngularWithASP.Server.Services;
using Microsoft.AspNetCore.Mvc;

namespace AngularWithASP.Server.Controllers;

[ApiController]
[Route("[controller]")]
public class PizzaController : ControllerBase
{
    private readonly PizzaService _pizzaService;

    public PizzaController(PizzaService pizzaService)
    {
        _pizzaService = pizzaService;
    }

    // GET: /Pizza
    [HttpGet]
    public ActionResult<IEnumerable<Pizza>> GetAll()
    {
        return Ok(_pizzaService.GetAll());
    }

    // GET: /Pizza/1
    [HttpGet("{id}")]
    public ActionResult<Pizza> Get(int id)
    {
        var pizza = _pizzaService.Get(id);

        if (pizza == null)
            return NotFound();

        return Ok(pizza);
    }

    // POST: /Pizza
    [HttpPost]
    public ActionResult<Pizza> Create(Pizza pizza)
    {
        _pizzaService.Add(pizza);

        return CreatedAtAction(
            nameof(Get),
            new { id = pizza.Id },
            pizza);
    }

    // PUT: /Pizza/1
    [HttpPut("{id}")]
    public IActionResult Update(int id, Pizza pizza)
    {
        if (id != pizza.Id)
            return BadRequest();

        if (!_pizzaService.Update(pizza))
            return NotFound();

        return NoContent();
    }

    // DELETE: /Pizza/1
    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        if (!_pizzaService.Delete(id))
            return NotFound();

        return NoContent();
    }
}
