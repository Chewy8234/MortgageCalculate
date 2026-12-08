# Mortgage Calculator

A simple web page that calculates the monthly payment on a fixed-rate mortgage. Enter the loan amount, the yearly interest rate and the loan length, and it shows the monthly payment, the total amount paid and the total interest.

Built with plain HTML, CSS and JavaScript. It needs no libraries and no install.

## How to use it

1. Download or clone this repo.
2. Open `mortgage.html` in any web browser.
3. Fill in the three fields and click **Calculate Payment**.

Example: a $300,000 loan at 6.5% for 30 years comes to a **$1,896.20** monthly payment, with **$382,633.47** in total interest.

## Files

| File | What it does |
|------|--------------|
| `mortgage.html` | The page itself: the form, the button and the result box. It loads the other two files. |
| `Mortgage.css` | Styling: the centered card layout, the input and button styles, and the result box. |
| `Mortgage.js` | The math. Its `calculateMortgage()` function takes the loan details and returns the results. |

All three files need to stay in the same folder.

## How it works

1. **You click the button.** It calls `handleCalculate()`, a short function inside `mortgage.html`.
2. **The inputs are read and checked.** `handleCalculate()` turns the text in each box into a number. If a field is empty or the rate is negative, it shows an error message instead of calculating.
3. **The math runs.** `handleCalculate()` passes the numbers to `calculateMortgage()` in `Mortgage.js`, which does the following:
   - It converts years to months and the yearly percent rate to a monthly decimal rate. For example, 6.5% becomes 0.065 / 12.
   - It applies the standard amortization formula:

     ```
     M = P × r(1 + r)^n / ((1 + r)^n − 1)
     ```

     Here **M** is the monthly payment, **P** is the loan amount, **r** is the monthly rate and **n** is the number of months.
   - It works out the total paid (M × n) and the total interest (total paid − P).
   - If the rate is 0%, the formula would divide by zero, so it simply splits the loan evenly across the months instead.
   - If the amount or the term is zero or negative, it returns `null`.
4. **The result is shown.** `handleCalculate()` rounds each value to cents and writes it into the result box. The result box stays hidden until it has text in it.

The math lives in its own file, separate from the page code, so `calculateMortgage()` can be reused or tested without the web page. For example, you can run it in Node.js:

```js
console.log(calculateMortgage({ principal: 300000, annualRate: 6.5, years: 30 }));
```

## Notes

- The payment covers principal and interest only. It doesn't include property tax, insurance or PMI.
- It assumes a fixed rate and equal monthly payments for the whole loan.
