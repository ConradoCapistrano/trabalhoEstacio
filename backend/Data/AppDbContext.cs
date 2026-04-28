using Microsoft.EntityFrameworkCore;
using BarbeariaAPI.Models;

namespace BarbeariaAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
        
        public DbSet<Agendamento> Agendamentos { get; set; }
        
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Agendamento>()
                .ToTable("agendamentos");
                
            modelBuilder.Entity<Agendamento>()
                .Property(a => a.Id)
                .HasColumnName("id");
                
            modelBuilder.Entity<Agendamento>()
                .Property(a => a.NomeCliente)
                .HasColumnName("nome_cliente");
                
            modelBuilder.Entity<Agendamento>()
                .Property(a => a.Horario)
                .HasColumnName("horario");
                
            modelBuilder.Entity<Agendamento>()
                .Property(a => a.Servico)
                .HasColumnName("servico");
                
            modelBuilder.Entity<Agendamento>()
                .Property(a => a.CriadoEm)
                .HasColumnName("criado_em");
        }
    }
}