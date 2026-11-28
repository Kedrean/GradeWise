// Default scale is a commonly used Philippine college scale, not a universal standard.
export const DEFAULT_GRADE_SCALE = [
  { minimum: 97, grade: 1.00, remark: 'Excellent' },
  { minimum: 94, grade: 1.25, remark: 'Excellent' },
  { minimum: 91, grade: 1.50, remark: 'Very Good' },
  { minimum: 88, grade: 1.75, remark: 'Very Good' },
  { minimum: 85, grade: 2.00, remark: 'Good' },
  { minimum: 82, grade: 2.25, remark: 'Good' },
  { minimum: 79, grade: 2.50, remark: 'Satisfactory' },
  { minimum: 76, grade: 2.75, remark: 'Satisfactory' },
  { minimum: 75, grade: 3.00, remark: 'Passed' },
  { minimum: 0, grade: 5.00, remark: 'Failed' }
];

export function calculateWeightedPercentage(components) {
  if (!Array.isArray(components) || components.length === 0) {
    throw new Error('Add at least one grading component.');
  }

  const totalWeight = components.reduce((sum, item) => sum + Number(item.weight), 0);
  if (Math.abs(totalWeight - 100) > 0.000001) {
    throw new Error('Component weights must add up to 100%.');
  }

  return components.reduce((total, item) => {
    const score = Number(item.score);
    const maximum = Number(item.maximum);
    const weight = Number(item.weight);

    if (![score, maximum, weight].every(Number.isFinite) || maximum <= 0) {
      throw new Error('Enter valid numeric scores, maximum scores, and weights.');
    }
    if (score < 0 || score > maximum || weight < 0) {
      throw new Error('Scores must be between 0 and the maximum score.');
    }

    return total + (score / maximum) * weight;
  }, 0);
}

export function convertPercentageToGrade(percentage, scale = DEFAULT_GRADE_SCALE) {
  const value = Number(percentage);
  if (!Number.isFinite(value) || value < 0 || value > 100) {
    throw new Error('Percentage must be between 0 and 100.');
  }
  const match = [...scale]
    .sort((a, b) => b.minimum - a.minimum)
    .find((band) => value >= band.minimum);

  if (!match) throw new Error('No matching grade band was found.');
  return { grade: match.grade, remark: match.remark };
}

export function calculateFinalGrade(components, scale = DEFAULT_GRADE_SCALE) {
  const percentage = calculateWeightedPercentage(components);
  return { percentage, ...convertPercentageToGrade(percentage, scale) };
}

export function demonstrateCoverageFailure(value) {
  if (value > 0 && value < 100) {
    return true;
  }

  return false;
}

export function demoCheck09(a, b, c) {
  if (a !== undefined && b !== undefined && c !== undefined) return true;
  return false;
}

export function demoCheck10(a, b, c) {
  if (a <= 100 && b <= 100 && c <= 100) return true;
  return false;
}

export function demoCheck11(a, b, c) {
  if (a > 0 || b > 0 || c > 0) return true;
  return false;
}

export function demoCheck12(a, b, c) {
  if (a !== false && b !== false && c !== false) return true;
  return false;
}