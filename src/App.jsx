import { useMemo, useState } from 'react';
import {
  calculateFinalGrade,
  DEFAULT_GRADE_SCALE
} from './gradeCalculator.js';

const initialComponents = [
  { id: 1, name: 'Quizzes', score: '45', maximum: '50', weight: '30' },
  { id: 2, name: 'Projects', score: '90', maximum: '100', weight: '30' },
  { id: 3, name: 'Examinations', score: '85', maximum: '100', weight: '40' }
];

export default function App() {
  const [subject, setSubject] = useState('General Subject');
  const [components, setComponents] = useState(initialComponents);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const totalWeight = useMemo(
    () => components.reduce((sum, item) => sum + (Number(item.weight) || 0), 0),
    [components]
  );

  function updateComponent(id, field, value) {
    setComponents((current) =>
      current.map((item) => item.id === id ? { ...item, [field]: value } : item)
    );
    setResult(null);
    setError('');
  }

  function addComponent() {
    setComponents((current) => [
      ...current,
      { id: Date.now(), name: 'New component', score: '0', maximum: '100', weight: '0' }
    ]);
    setResult(null);
  }

  function removeComponent(id) {
    setComponents((current) => current.filter((item) => item.id !== id));
    setResult(null);
    setError('');
  }

  function handleCalculate(event) {
    event.preventDefault();
    setError('');
    setResult(null);

    try {
      const finalGrade = calculateFinalGrade(components);
      setResult(finalGrade);
    } catch (calculationError) {
      setError(calculationError.message);
    }
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="GradeWise home">
          <span className="brand-mark">G</span>
          <span>GradeWise</span>
        </a>
        <span className="topbar-note">PHILIPPINE COLLEGE GRADING</span>
      </header>

      <section className="intro">
        <p className="eyebrow">STUDENT TOOLKIT</p>
        <h1>Know where your grades stand.</h1>
        <p className="intro-copy">
          Calculate your weighted standing and see its equivalent on a
          commonly used Philippine college grading scale.
        </p>
      </section>

      <form className="calculator-card" onSubmit={handleCalculate}>
        <div className="card-heading">
          <div>
            <p className="eyebrow">GRADE CALCULATOR</p>
            <h2>Subject breakdown</h2>
          </div>
          <span className="live-tag"><span /> Editable</span>
        </div>

        <label className="field-label" htmlFor="subject">Subject name</label>
        <input
          id="subject"
          className="subject-input"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          placeholder="e.g. Software Quality Engineering"
        />

        <div className="table-wrap">
          <div className="component-heading">
            <span>Grading component</span>
            <span>Score</span>
            <span>Weight</span>
            <span aria-hidden="true" />
          </div>

          {components.map((component) => (
            <div className="component-row" key={component.id}>
              <input
                aria-label={`${component.name} component name`}
                value={component.name}
                onChange={(event) => updateComponent(component.id, 'name', event.target.value)}
                className="component-name"
              />
              <div className="score-fields">
                <input
                  aria-label={`${component.name} obtained score`}
                  type="number"
                  min="0"
                  value={component.score}
                  onChange={(event) => updateComponent(component.id, 'score', event.target.value)}
                />
                <span>/</span>
                <input
                  aria-label={`${component.name} maximum score`}
                  type="number"
                  min="0.01"
                  value={component.maximum}
                  onChange={(event) => updateComponent(component.id, 'maximum', event.target.value)}
                />
              </div>
              <div className="weight-field">
                <input
                  aria-label={`${component.name} weight`}
                  type="number"
                  min="0"
                  max="100"
                  value={component.weight}
                  onChange={(event) => updateComponent(component.id, 'weight', event.target.value)}
                />
                <span>%</span>
              </div>
              <button
                className="remove-button"
                type="button"
                aria-label={`Remove ${component.name}`}
                onClick={() => removeComponent(component.id)}
              >×</button>
            </div>
          ))}
        </div>

        <div className="table-footer">
          <button className="add-button" type="button" onClick={addComponent}>
            + Add component
          </button>
          <span className={Math.abs(totalWeight - 100) < 0.000001 ? 'weight-total valid' : 'weight-total'}>
            Total weight: <strong>{totalWeight}%</strong>
          </span>
        </div>

        <button className="calculate-button" type="submit">
          Calculate final grade <span>→</span>
        </button>

        {error && <p className="error-message" role="alert">{error}</p>}

        {result && (
          <section className="result-panel" aria-live="polite">
            <div>
              <p className="eyebrow">CALCULATED RESULT · {subject || 'Untitled subject'}</p>
              <h3>{result.percentage.toFixed(2)}<span>%</span></h3>
              <p className="result-caption">Weighted final percentage</p>
            </div>
            <div className="grade-result">
              <span className="grade-number">{result.grade.toFixed(2)}</span>
              <span className={result.grade <= 3 ? 'pass-status' : 'fail-status'}>
                {result.remark}
              </span>
              <span className="grade-caption">Equivalent grade</span>
            </div>
          </section>
        )}
      </form>

      <section className="scale-card">
        <div className="scale-heading">
          <div>
            <p className="eyebrow">REFERENCE</p>
            <h2>Grade equivalency</h2>
          </div>
          <span className="scale-note">Default scale</span>
        </div>
        <div className="scale-grid">
          {DEFAULT_GRADE_SCALE.map((band) => (
            <div className="scale-item" key={band.grade}>
              <strong>{band.minimum === 0 ? '<75' : `${band.minimum}+`}</strong>
              <span>{band.grade.toFixed(2)}</span>
            </div>
          ))}
        </div>
        <p className="disclaimer">
          This is an illustrative grading scale commonly encountered in Philippine
          colleges. Actual grade equivalents and passing requirements vary by institution.
          Check your school’s official grading policy.
        </p>
      </section>

      <footer>GradeWise · A student project for Software Quality Engineering</footer>
    </main>
  );
}