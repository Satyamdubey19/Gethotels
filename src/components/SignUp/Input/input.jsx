const InputField = ({ id, label, type = "text", placeholder, iconClass, register, validationRules, error }) => {
  return (
    <div className="form-group">
      <label htmlFor={id}>
        {iconClass && <i className={iconClass}></i>} {label}
      </label>
      <input
        type={type}
        id={id}
        placeholder={placeholder}
        {...register(id, validationRules)}
      />
      <div className="error-message">{error && <p>{error.message}</p>}</div>
    </div>
  );
};

export default InputField;