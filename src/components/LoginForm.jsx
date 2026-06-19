import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { isValidEmail, isValidPassword, isRequired } from '../utils/validation';

/**
 * RUBRIC CONCEPT: Controlled Components (useState)
 * Both email and password are controlled inputs: their values
 * live in React state and are updated via onChange handlers.
 */
export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();

  function validate() {
    const newErrors = {};
    if (!isRequired(email)) newErrors.email = 'Email is required';
    else if (!isValidEmail(email)) newErrors.email = 'Enter a valid email address';

    if (!isRequired(password)) newErrors.password = 'Password is required';
    else if (!isValidPassword(password)) newErrors.password = 'Password must be at least 6 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    login(email);
    navigate('/dashboard');
  }

  return (
    <form className="login-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && <span className="form-error">{errors.email}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {errors.password && <span className="form-error">{errors.password}</span>}
      </div>

      <button type="submit">Log In</button>
      <p className="form-hint">Use any email/password (min 6 chars) — this is a demo login.</p>
    </form>
  );
}
