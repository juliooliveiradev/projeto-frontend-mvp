import { useState } from 'react';
import './Tooltip.css';

export default function Tooltip({ text, children, position = 'top' }) {
  const [visible, setVisible] = useState(false);

  return (
    <span
      className="tooltip-wrapper"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      {visible && text && (
        <span className={`tooltip tooltip--${position}`} role="tooltip">
          {text}
        </span>
      )}
    </span>
  );
}
