using MediatR;
using Microsoft.EntityFrameworkCore;
using OrderManagement.Application.Common.Interfaces;

namespace OrderManagement.Application.Customers.Queries;

public class GetCustomersQueryHandler
    : IRequestHandler<GetCustomersQuery, List<CustomerDto>>
{
    private readonly IApplicationDbContext _db;

    public GetCustomersQueryHandler(IApplicationDbContext db)
    {
        _db = db;
    }

    public async Task<List<CustomerDto>> Handle(
        GetCustomersQuery request,
        CancellationToken cancellationToken)
    {
        return await _db.Customers
            .AsNoTracking()
            .Select(c => new CustomerDto(
                c.Id,
                c.Name,
                c.Email))
            .ToListAsync(cancellationToken);
    }
}
