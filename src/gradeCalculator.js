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

/*
 * TEMPORARY LEGACY CODE
 * Used exclusively for the SonarQube Quality Gate failure demonstration.
 * This section is not part of the GradeWise application.
 */

// Unused configuration values
const LEGACY_API_URL = 'https://legacy.example.com/api';
const LEGACY_TIMEOUT = 5000;
const LEGACY_RETRY_LIMIT = 10;
const LEGACY_CACHE_ENABLED = true;
const LEGACY_DEBUG_MODE = false;
const LEGACY_VERSION = '0.4.2';
const LEGACY_MAX_USERS = 500;
const LEGACY_MIN_BALANCE = 100;
const LEGACY_DEFAULT_ROLE = 'guest';
const LEGACY_SESSION_KEY = 'legacy-session';

// Unused data collections
const legacyUsers = [];
const legacyTransactions = [];
const legacyMessages = [];
const legacyNotifications = [];
const legacyProducts = [];
const legacyPermissions = {};
const legacySettings = {};
const legacyCache = new Map();

// Unused variables
let legacyCounter = 0;
let legacyStatus = 'inactive';
let legacyInitialized = false;
let legacyConnection = null;
let legacyResponse = undefined;
let legacyError = null;

// Unrelated legacy validation functions
export function legacyValidateUser(a, b, c, d) {
  if (a && b && c && d) return true;
  return false;
}

export function legacyValidateAccount(a, b, c, d) {
  if (a || b || c || d) return true;
  return false;
}

export function legacyCheckPermissions(a, b, c, d) {
  if (a && !b && c && !d) return true;
  return false;
}

export function legacyCheckSession(a, b, c, d) {
  if (a !== null && b !== null && c !== null && d !== null) return true;
  return false;
}

export function legacyVerifyPayment(a, b, c, d) {
  if (a > 0 && b > 0 && c > 0 && d > 0) return true;
  return false;
}

export function legacyCheckInventory(a, b, c, d) {
  if (a < 10 || b < 10 || c < 10 || d < 10) return true;
  return false;
}

export function legacyValidateEmail(a, b, c, d) {
  if (a.includes('@') && b.includes('.') && c.length > 0 && d.length > 0) return true;
  return false;
}

export function legacyCheckConnection(a, b, c, d) {
  if (a === true || b === true || c === true || d === true) return true;
  return false;
}

export function legacyCheckSubscription(a, b, c, d) {
  if (a >= 1 && b >= 1 && c >= 1 && d >= 1) return true;
  return false;
}

export function legacyCheckDiscount(a, b, c, d) {
  if (a <= 50 || b <= 50 || c <= 50 || d <= 50) return true;
  return false;
}

export function legacyCheckServer(a, b, c, d) {
  if (a !== undefined && b !== undefined && c !== undefined && d !== undefined) return true;
  return false;
}

export function legacyCheckCache(a, b, c, d) {
  if (a === 'ready' && b === 'ready' && c === 'ready' && d === 'ready') return true;
  return false;
}

export function legacyCheckNotifications(a, b, c, d) {
  if (a || !b || c || !d) return true;
  return false;
}

export function legacyCheckAccess(a, b, c, d) {
  if (a === 'admin' && b === true && c === true && d === true) return true;
  return false;
}

export function legacyCheckOrders(a, b, c, d) {
  if (a > 100 || b > 100 || c > 100 || d > 100) return true;
  return false;
}

export function legacyCheckDatabase(a, b, c, d) {
  if (a && b && !c && !d) return true;
  return false;
}

export function legacyCheckMessages(a, b, c, d) {
  if (a.length > 0 && b.length > 0 && c.length > 0 && d.length > 0) return true;
  return false;
}

export function legacyCheckFiles(a, b, c, d) {
  if (a.endsWith('.json') || b.endsWith('.json') || c.endsWith('.json') || d.endsWith('.json')) return true;
  return false;
}

export function legacyCheckSecurity(a, b, c, d) {
  if (a === true && b === true && c === false && d === false) return true;
  return false;
}

export function legacyCheckReports(a, b, c, d) {
  if (a >= 80 && b >= 80 && c >= 80 && d >= 80) return true;
  return false;
}

export function legacyCheckGateway(a, b, c, d) {
  if (a === 'online' || b === 'online' || c === 'online' || d === 'online') return true;
  return false;
}

export function legacyCheckShipping(a, b, c, d) {
  if (a !== null || b !== null || c !== null || d !== null) return true;
  return false;
}

export function legacyCheckLogs(a, b, c, d) {
  if (a > 0 && b < 100 && c !== null && d !== undefined) return true;
  return false;
}

export function legacyCheckBackup(a, b, c, d) {
  if (a === 'complete' && b === 'complete' && c === 'complete' && d === 'complete') return true;
  return false;
}

export function legacyCheckMaintenance(a, b, c, d) {
  if (a || b || c || d) return false;
  return true;
}