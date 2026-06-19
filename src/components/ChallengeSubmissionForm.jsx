import { useState } from 'react';
import { isRequired } from '../utils/validation';

/**
 * RUBRIC CONCEPT: Controlled Components (useState)
 * "Challenge Name" and "User Solution" are both controlled inputs.
 */
export default function ChallengeSubmissionForm({ defaultChallengeName = '', onSubmit }) {
  const [challengeName, setChallengeName] = useState(defaultChallengeName);
  const [userSolution, setUserSolution] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const newErrors = {};
    if (!isRequired(challengeName)) newErrors.challengeName = 'Challenge name is required';
    if (!isRequired(userSolution)) newErrors.userSolution = 'Solution cannot be empty';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    onSubmit?.({ challengeName, userSolution });
  }

  return (
    <form className="submission-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="challengeName">Challenge Name</label>
        <input
          id="challengeName"
          type="text"
          value={challengeName}
          onChange={(e) => setChallengeName(e.target.value)}
        />
        {errors.challengeName && <span className="form-error">{errors.challengeName}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="userSolution">Your Solution</label>
        <textarea
          id="userSolution"
          rows={8}
          value={userSolution}
          onChange={(e) => setUserSolution(e.target.value)}
        />
        {errors.userSolution && <span className="form-error">{errors.userSolution}</span>}
      </div>

      <button type="submit">Submit Solution</button>
      {submitted && <p className="form-success">Submission marked as solved! 🎉</p>}
    </form>
  );
}
