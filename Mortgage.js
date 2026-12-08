/**
 * Calculates the fixed monthly payment for a mortgage, plus the total
 * amount paid and the total interest over the life of the loan.
 *
 * @param {Object} loan
 * @param {number} loan.principal  - Amount borrowed, in dollars
 * @param {number} loan.annualRate - Yearly interest rate as a percent (6.5 means 6.5%)
 * @param {number} loan.years      - Length of the loan in years
 * @returns {{monthlyPayment: number, totalPayment: number, totalInterest: number} | null}
 *          The results, or null if the inputs are invalid
 */
function calculateMortgage({ principal, annualRate, years }) {
  // Payments are monthly, so convert years to months and the yearly
  // percentage rate to a monthly decimal rate (6.5% -> 0.065 / 12)
  const n = years * 12;
  const r = annualRate / 100 / 12;

  // Reject loans with no amount, no term, or a rate that isn't a number
  if (principal <= 0 || n <= 0 || Number.isNaN(r)) {
    return null;
  }

  // At 0% interest the standard formula would divide by zero,
  // so just split the loan evenly across the months
  if (r === 0) {
    const monthlyPayment = principal / n;
    return {
      monthlyPayment,
      totalPayment: monthlyPayment * n,
      totalInterest: 0,
    };
  }

  // Standard amortization formula: M = P * r(1 + r)^n / ((1 + r)^n - 1)
  const factor = Math.pow(1 + r, n);
  const monthlyPayment = (principal * (r * factor)) / (factor - 1);
  const totalPayment = monthlyPayment * n;
  const totalInterest = totalPayment - principal;

  return { monthlyPayment, totalPayment, totalInterest };
}
