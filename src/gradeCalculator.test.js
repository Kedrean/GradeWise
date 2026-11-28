
import { describe, expect, it } from 'vitest';
import {
  calculateFinalGrade,
  calculateWeightedPercentage,
  convertPercentageToGrade,
  DEFAULT_GRADE_SCALE
} from './gradeCalculator.js';

const validComponents = [
  { name: 'Quizzes', score: 45, maximum: 50, weight: 30 },
  { name: 'Projects', score: 90, maximum: 100, weight: 30 },
  { name: 'Examinations', score: 85, maximum: 100, weight: 40 }
];

describe('grade calculator', () => {
  it('calculates a weighted percentage from valid component scores', () => {
    expect(calculateWeightedPercentage(validComponents)).toBeCloseTo(88);
  });

  it('converts a passing percentage to the correct college grade', () => {
    expect(convertPercentageToGrade(88)).toEqual({
      grade: 1.75,
      remark: 'Very Good'
    });
  });

  it('converts a percentage below 75 to a failing grade', () => {
    expect(convertPercentageToGrade(74.99)).toEqual({
      grade: 5,
      remark: 'Failed'
    });
  });

  it('rejects components whose weights do not total 100 percent', () => {
    expect(() => calculateWeightedPercentage([
      { score: 10, maximum: 10, weight: 50 },
      { score: 10, maximum: 10, weight: 40 }
    ])).toThrow('Component weights must add up to 100%.');
  });

  it('rejects a score greater than its maximum score', () => {
    expect(() => calculateWeightedPercentage([
      { score: 11, maximum: 10, weight: 100 }
    ])).toThrow('Scores must be between 0 and the maximum score.');
  });

  it('returns the complete final-grade result', () => {
    expect(calculateFinalGrade(validComponents)).toEqual({
      percentage: 88,
      grade: 1.75,
      remark: 'Very Good'
    });
  });

  // Additional validation tests

  it('rejects an empty component list', () => {
    expect(() => calculateWeightedPercentage([]))
      .toThrow('Add at least one grading component.');
  });

  it('rejects a non-array component input', () => {
    expect(() => calculateWeightedPercentage(null))
      .toThrow('Add at least one grading component.');
  });

  it('rejects non-numeric scores', () => {
    expect(() => calculateWeightedPercentage([
      { score: 'invalid', maximum: 100, weight: 100 }
    ])).toThrow('Enter valid numeric scores, maximum scores, and weights.');
  });

  it('rejects a zero maximum score', () => {
    expect(() => calculateWeightedPercentage([
      { score: 10, maximum: 0, weight: 100 }
    ])).toThrow('Enter valid numeric scores, maximum scores, and weights.');
  });

  it('rejects negative scores', () => {
    expect(() => calculateWeightedPercentage([
      { score: -5, maximum: 100, weight: 100 }
    ])).toThrow('Scores must be between 0 and the maximum score.');
  });

  it('rejects negative weights', () => {
    expect(() => calculateWeightedPercentage([
      { score: 50, maximum: 100, weight: -10 },
      { score: 50, maximum: 100, weight: 110 }
    ])).toThrow('Scores must be between 0 and the maximum score.');
  });

  it('accepts a zero score when the other inputs are valid', () => {
    expect(calculateWeightedPercentage([
      { score: 0, maximum: 100, weight: 100 }
    ])).toBe(0);
  });

  // Percentage validation tests

  it('rejects percentages below zero', () => {
    expect(() => convertPercentageToGrade(-1))
      .toThrow('Percentage must be between 0 and 100.');
  });

  it('rejects percentages above 100', () => {
    expect(() => convertPercentageToGrade(101))
      .toThrow('Percentage must be between 0 and 100.');
  });

  it('rejects non-numeric percentages', () => {
    expect(() => convertPercentageToGrade('invalid'))
      .toThrow('Percentage must be between 0 and 100.');
  });

  it('rejects a custom grade scale with no matching band', () => {
    expect(() => convertPercentageToGrade(90, []))
      .toThrow('No matching grade band was found.');
  });

  it('uses a custom grade scale', () => {
    const customScale = [
      { minimum: 80, grade: 2, remark: 'Passed' },
      { minimum: 0, grade: 5, remark: 'Failed' }
    ];

    expect(convertPercentageToGrade(90, customScale)).toEqual({
      grade: 2,
      remark: 'Passed'
    });
  });

  // Default scale tests

  it('contains ten default grade bands', () => {
    expect(DEFAULT_GRADE_SCALE).toHaveLength(10);
  });

  it('assigns 75 percent the passing grade', () => {
    expect(convertPercentageToGrade(75)).toEqual({
      grade: 3,
      remark: 'Passed'
    });
  });

  // Intentional fail test
  describe('CI Failure Demonstration', () => {
    it('should intentionally fail for the recovery demonstration', () => {
        expect(true).toBe(false);
    });
  });
});
