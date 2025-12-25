using MediatR;
using OrderManagement.Application.Customers.Queries;

namespace OrderManagement.Application.Customers.Commands;

public record CreateCustomerCommand(
    string Name,
    string Email
) : IRequest<CustomerDto>;
