namespace BarbeariaAPI.Models
{
    public class Agendamento
    {
        public int Id { get; set; }
        public string NomeCliente { get; set; } = string.Empty;
        public DateTime Data { get; set; }
        public string Horario { get; set; } = string.Empty;
        public string Servico { get; set; } = string.Empty;
        public DateTime CriadoEm { get; set; }
    }
}