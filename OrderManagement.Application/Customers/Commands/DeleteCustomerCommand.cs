using MediatR;

namespace OrderManagement.Application.Customers.Commands;

public record DeleteCustomerCommand(Guid Id) : IRequest;
