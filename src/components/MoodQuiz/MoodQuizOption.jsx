const QuizOption = ({
  name,
  id,
  value,
  dataMoods,
  icon,
  title,
  description,
  onChange
}) => {
  return (
    <div>
      <input
        type="radio"
        name={name}
        id={id}
        value={value}
        className="quiz-option-input"
        data-moods={dataMoods}
        onChange={onChange}
      />
      <label htmlFor={id} className="quiz-option-label">
        {icon}
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </label>
    </div>
  );
};

export default QuizOption;
