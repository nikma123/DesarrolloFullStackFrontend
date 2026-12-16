export default function InputField({id, label, type = 'text', value, onValueChange, required = false, ...props}) {
    return (
        <div className="mb-3">
            <label htmlFor={id} className="form-label">
                {label}
            </label>

            <input
                {...props}
                type={type}
                id={id}
                name={id}
                className="form-control"
                value={value}
                onChange={(event) => onValueChange(event.target.value)}
                required={required}
            />
        </div>
    );
}