namespace BarbeariaAPI.Models
{
    public class AgendamentoRequest
    {
        public string NomeCliente { get; set; } = string.Empty;
        public string Data { get; set; } = string.Empty;  // Formato: "YYYY-MM-DD"
        public string Horario { get; set; } = string.Empty;
        public string Servico { get; set; } = string.Empty;
    }
}