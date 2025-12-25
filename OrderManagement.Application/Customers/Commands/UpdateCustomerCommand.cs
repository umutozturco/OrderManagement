using MediatR;

namespace OrderManagement.Application.Customers.Commands;

public record UpdateCustomerCommand(Guid Id, string Name, string Email) : IRequest;
