using FluentValidation;
using MediatR;

namespace OrderManagement.Application.Common.Behaviors;

public class ValidationBehavior<TRequest, TResponse> : IPipelineBehavior<TRequest, TResponse>
    where TRequest : notnull
{
    private readonly IEnumerable<IValidator<TRequest>> _validators;

    public ValidationBehavior(IEnumerable<IValidator<TRequest>> validators)
    {
        _validators = validators;
    }

    public async Task<TResponse> Handle(
        TRequest request,
        RequestHandlerDelegate<TResponse> next,
        CancellationToken cancellationToken)
    {
       
        var count = _validators.Count();
        Console.WriteLine($"VALIDATORS for {typeof(TRequest).FullName}: {count}");

        if (count == 0)
            return await next();

        var context = new ValidationContext<TRequest>(request);
        var results = await Task.WhenAll(_validators.Select(v => v.ValidateAsync(context, cancellationToken)));
        var failures = results.SelectMany(r => r.Errors).Where(f => f != null).ToList();

        if (failures.Count > 0)
        {
            var ex = new FluentValidation.ValidationException(failures);

            Console.WriteLine("THROWING: " + ex.GetType().FullName);

            throw ex;
        }

        return await next();
    }
}
