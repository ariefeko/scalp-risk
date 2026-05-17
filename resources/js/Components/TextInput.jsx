import { forwardRef } from 'react';

export default forwardRef(function TextInput(
    { type = 'text', className = '', ...props },
    ref,
) {
    return (
        <input
            {...props}
            type={type}
            ref={ref}
            className={`rounded-md border-slate-300 shadow-sm focus:border-teal-600 focus:ring-teal-600 ${className}`}
        />
    );
});
