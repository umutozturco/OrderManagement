using MediatR;

namespace OrderManagement.Application.Customers.Queries;

public record GetCustomersQuery : IRequest<List<CustomerDto>>;

public record CustomerDto(Guid Id, string Name, string Email);
