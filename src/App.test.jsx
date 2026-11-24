import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App.jsx';

describe('GradeWise App', () => {
  it('renders the initial calculator interface', () => {
    render(<App />);

    expect(screen.getByText('Know where your grades stand.')).toBeTruthy();
    expect(screen.getByDisplayValue('General Subject')).toBeTruthy();
    expect(screen.getByDisplayValue('45')).toBeTruthy();
    expect(screen.getByDisplayValue('90')).toBeTruthy();
    expect(screen.getByDisplayValue('85')).toBeTruthy();
  });

  it('calculates and displays the final grade', () => {
    render(<App />);

    const form = screen.getByRole('button', {
        name: /calculate final grade/i
    }).closest('form');

    fireEvent.submit(form);

    expect(screen.getByRole('heading', { level: 3 }).textContent)
        .toContain('88.00');

    expect(document.querySelector('.grade-number').textContent).toBe('1.75');
    expect(screen.getByText('Very Good')).toBeTruthy();
   });

  it('updates the subject name', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Subject name'), {
      target: { value: 'Software Quality Engineering' }
    });

    expect(screen.getByDisplayValue('Software Quality Engineering')).toBeTruthy();
  });

  it('updates a grading component name', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Quizzes component name'), {
      target: { value: 'Activities' }
    });

    expect(screen.getByLabelText('Activities component name')).toBeTruthy();
  });

  it('updates a component score', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Quizzes obtained score'), {
      target: { value: '40' }
    });

    expect(screen.getByLabelText('Quizzes obtained score').value).toBe('40');
  });

  it('updates a component maximum score', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Quizzes maximum score'), {
      target: { value: '60' }
    });

    expect(screen.getByDisplayValue('60')).toBeTruthy();
  });

  it('updates a component weight', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Quizzes weight'), {
      target: { value: '20' }
    });

    expect(screen.getByDisplayValue('20')).toBeTruthy();
  });

  it('adds a new grading component', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', {
      name: /add component/i
    }));

    expect(screen.getByDisplayValue('New component')).toBeTruthy();
  });

  it('removes a grading component', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', {
      name: 'Remove Quizzes'
    }));

    expect(screen.queryByLabelText('Quizzes component name')).toBeNull();
  });

  it('displays an error when component weights are invalid', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Quizzes weight'), {
        target: { value: '20' }
    });

    const form = screen.getByRole('button', {
        name: /calculate final grade/i
    }).closest('form');

    fireEvent.submit(form);

    expect(screen.getByRole('alert').textContent)
        .toContain('Component weights must add up to 100%.');
  });

  it('clears the error when a component is updated', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Quizzes weight'), {
        target: { value: '20' }
    });

    const form = screen.getByRole('button', {
        name: /calculate final grade/i
    }).closest('form');

    fireEvent.submit(form);

    expect(screen.getByRole('alert')).toBeTruthy();

    fireEvent.change(screen.getByLabelText('Quizzes weight'), {
        target: { value: '30' }
    });

    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('clears the previous result when a component is edited', () => {
    render(<App />);

    const form = screen.getByRole('button', {
        name: /calculate final grade/i
    }).closest('form');

    fireEvent.submit(form);

    expect(screen.getByRole('heading', { level: 3 }).textContent)
        .toContain('88.00');

    fireEvent.change(screen.getByLabelText('Quizzes obtained score'), {
        target: { value: '40' }
    });

    expect(screen.queryByRole('heading', { level: 3 })).toBeNull();
  });

  it('renders the grade equivalency reference', () => {
    render(<App />);

    expect(screen.getByText('Grade equivalency')).toBeTruthy();
    expect(screen.getByText(/Actual grade equivalents and passing requirements vary/i)).toBeTruthy();
  });
});
