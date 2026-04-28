using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BarbeariaAPI.Data;
using BarbeariaAPI.Models;

namespace BarbeariaAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AgendamentosController : ControllerBase
    {
        private readonly AppDbContext _context;
        
        public AgendamentosController(AppDbContext context)
        {
            _context = context;
        }
        
        // GET: api/agendamentos
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Agendamento>>> GetAgendamentos()
        {
            var agendamentos = await _context.Agendamentos
                .OrderBy(a => a.Data)
                .ThenBy(a => a.Horario)
                .ToListAsync();
                
            return Ok(agendamentos);
        }
        
        // POST: api/agendamentos
        [HttpPost]
        public async Task<ActionResult<Agendamento>> PostAgendamento(AgendamentoRequest request)
        {
            var agendamento = new Agendamento
            {
                NomeCliente = request.NomeCliente,
                Data = DateTime.Parse(request.Data),
                Horario = request.Horario,
                Servico = request.Servico,
                CriadoEm = DateTime.Now
            };
            
            _context.Agendamentos.Add(agendamento);
            await _context.SaveChangesAsync();
            
            return CreatedAtAction(nameof(GetAgendamentos), new { id = agendamento.Id }, agendamento);
        }
    }
}