
const QuizQuestion = ({ legend, children }) => {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="question-options-grid">{children}</div>
    </fieldset>
  );
};

export default QuizQuestion;