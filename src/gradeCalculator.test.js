import { describe, expect, it } from 'vitest';
import {
  calculateFinalGrade,
  calculateWeightedPercentage,
  convertPercentageToGrade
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
    expect(convertPercentageToGrade(88)).toEqual({ grade: 1.75, remark: 'Very Good' });
  });

  it('converts a percentage below 75 to a failing grade', () => {
    expect(convertPercentageToGrade(74.99)).toEqual({ grade: 5, remark: 'Failed' });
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
});