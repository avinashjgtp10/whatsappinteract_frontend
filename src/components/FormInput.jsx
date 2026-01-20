export default function FormInput({
  label,
  type,
  value,
  onChange,
  placeholder,
  error,
}) {
  return (
    <div className="form-group">
      <label>{label}</label>

      <input
        type={type}
        value={value}        // ⬅ parent → child
        onChange={onChange}  // ⬅ child → parent
        placeholder={placeholder}
      />

      {error && <div className="error">{error}</div>}
    </div>
  )
}
