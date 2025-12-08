const AuthToggle = ({ activeMethod, onToggle }) => { 
  return (
    <div className="auth-toggle">
      <button
        type="button" 
        id="email-tab"
        className={`toggle-btn ${activeMethod === 'email' ? 'active' : ''}`}
        onClick={() => onToggle('email')}
      >
        <i className="fa-solid fa-envelope"></i> Email
      </button>
      <button
        type="button"
        id="phone-tab"
        className={`toggle-btn ${activeMethod === 'phone' ? 'active' : ''}`}
        onClick={() => onToggle('phone')}
      >
        <i className="fa-solid fa-phone"></i> Phone
      </button>
    </div>
  );
};

export default AuthToggle;