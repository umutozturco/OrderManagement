using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using OrderManagement.Application.Common.Interfaces;
using OrderManagement.Infrastructure.Persistence;

namespace OrderManagement.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        // Provider seçimi (default: Sqlite)
        var provider = (configuration["DatabaseProvider"] ?? "Sqlite").Trim();

        if (provider.Equals("SqlServer", StringComparison.OrdinalIgnoreCase))
        {
            var connStr = configuration.GetConnectionString("SqlServerConnection");
            if (string.IsNullOrWhiteSpace(connStr))
                throw new InvalidOperationException("SqlServerConnection connection string is missing.");

            services.AddDbContext<AppDbContext>(options => options.UseSqlServer(connStr));
        }
        else
        {
            var connStr = configuration.GetConnectionString("SqliteConnection");
            if (string.IsNullOrWhiteSpace(connStr))
                throw new InvalidOperationException("SqliteConnection connection string is missing.");

            services.AddDbContext<AppDbContext>(options => options.UseSqlite(connStr));
        }

        // ✅ Mapping (asıl kritik)
        services.AddScoped<IApplicationDbContext>(sp =>
            sp.GetRequiredService<AppDbContext>());

        return services;
    }
}
