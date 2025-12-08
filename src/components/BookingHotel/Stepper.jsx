const Stepper = ({ currentStep }) => {
  return (
    <div className="stepper-container">
      <div className="stepper">
        <div
          id="step-nav-1"
          className={`step ${currentStep === 1 ? "step-active" : ""} ${
            currentStep > 1 ? "step-completed" : ""
          }`}
        >
          <div className="step-circle">{currentStep > 1 ? "✓" : "1"}</div>
          <span className="step-label">Review Details</span>
        </div>
        <div
          id="step-line-1"
          className={`step-line ${
            currentStep > 1 ? "step-line-completed" : ""
          }`}
        ></div>

        <div
          id="step-nav-2"
          className={`step ${currentStep === 2 ? "step-active" : ""} ${
            currentStep > 2 ? "step-completed" : ""
          }`}
        >
          <div className="step-circle">{currentStep > 2 ? "✓" : "2"}</div>
          <span className="step-label">Contact Info</span>
        </div>
        <div
          id="step-line-2"
          className={`step-line ${
            currentStep > 2 ? "step-line-completed" : ""
          }`}
        ></div>

        <div
          id="step-nav-3"
          className={`step ${currentStep === 3 ? "step-active" : ""}`}
        >
          <div className="step-circle">3</div>
          <span className="step-label">Payment</span>
        </div>
      </div>
    </div>
  );
};

export default Stepper;
