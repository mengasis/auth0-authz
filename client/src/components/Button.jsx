import React from 'react';
import './Button.css';

function Button({ onClick, children, disabled = false, variant = 'primary' }) {
  return (
    <button
      className={`button button-${variant}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
