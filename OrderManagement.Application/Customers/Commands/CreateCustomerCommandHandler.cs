using MediatR;
using OrderManagement.Application.Common.Interfaces;
using OrderManagement.Application.Customers.Queries;
using OrderManagement.Domain.Entities;

namespace OrderManagement.Application.Customers.Commands;

public class CreateCustomerCommandHandler
    : IRequestHandler<CreateCustomerCommand, CustomerDto>
{
    private readonly IApplicationDbContext _db;

    public CreateCustomerCommandHandler(IApplicationDbContext db)
    {
        _db = db;
    }

    public async Task<CustomerDto> Handle(
        CreateCustomerCommand request,
        CancellationToken cancellationToken)
    {
        var customer = new Customer(request.Name, request.Email);

        _db.Customers.Add(customer);
        await _db.SaveChangesAsync(cancellationToken);

        return new CustomerDto(
            customer.Id,
            customer.Name,
            customer.Email);
    }
}
