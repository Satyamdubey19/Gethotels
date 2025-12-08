const InputField = ({ id, label, type, placeholder, register, validationRules, error }) => {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <input
        type={type}
        id={id}
        placeholder={placeholder}
        {...register(id, validationRules)}
      />
      {error && <p className="error-message">{error.message}</p>}
    </div>
  );
};

export default InputField;