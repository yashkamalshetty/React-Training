// 6Q) You are given:
// A mathematical expression containing variables and sqrt().
// A list of variables and their values in order.

// Tasks:
// Substitute values for variables in the expression.
// Evaluate the expression.
// If any sqrt() attempts to compute a negative number, return -1.
// Otherwise return the result (rounded to 2 decimal places if needed).

function evaluateExpression(expr, variables, values) {
  let finalExpr = expr;

  for (let i = 0; i < variables.length; i++) {
    finalExpr = finalExpr.replace(variables[i], values[i]);
  }

  finalExpr = finalExpr.replaceAll("sqrt", "safeSqrt");

  function safeSqrt(x) {
    if (x < 0) throw new Error("Negative sqrt");
    return Math.sqrt(x);
  }

  try {
    const func = new Function("safeSqrt", `return ${finalExpr};`);
    const result = func(safeSqrt);

    return Math.ceil(result);
  } catch {
    return -1;
  }
}

console.log(evaluateExpression("sqrt(a - b) + c", ["a","b","c"], [9,4,3])); // 6.0
console.log(evaluateExpression("sqrt(x * y) - z", ["x","y","z"], [2,-3,1])); // -1
console.log(evaluateExpression("sqrt(m) + sqrt(n)", ["m","n"], [16,9])); // 7.0






// function evaluateExpression(expr, variables, values) {
//   let replacedExpr = expr;

//   variables.forEach((v, i) => {
//     const regex = new RegExp(`\\b${v}\\b`, "g");
//     replacedExpr = replacedExpr.replace(regex, values[i]);
//   });

//   function safeSqrt(x) {
//     if (x < 0) throw new Error("Negative sqrt");
//     return Math.sqrt(x);
//   }

//   replacedExpr = replacedExpr.replace(/sqrt/g, "safeSqrt");

//   try {
//     const func = new Function("safeSqrt", `return ${replacedExpr};`);
//     const result = func(safeSqrt);
//     const scaled = Math.ceil(result)

//     return Number.isInteger(scaled) ? scaled.toFixed(1) : scaled;
//   } catch {
//     return -1; 
//   }
// }

// console.log(evaluateExpression("sqrt(a - b) + c", ["a","b","c"], [9,4,3])); // 6.0
// console.log(evaluateExpression("sqrt(x * y) - z", ["x","y","z"], [2,-3,1])); // -1
// console.log(evaluateExpression("sqrt(m) + sqrt(n)", ["m","n"], [16,9])); // 7.0







// function evaluate(expr, vars, vals) {
//   vars.forEach((v, i) => expr = expr.split(v).join(vals[i]));
//   expr = expr.replace(/sqrt/g, "Math.sqrt");
//   try {
//     let ans = eval(expr);
//     return isNaN(ans) ? -1 : Math.ceil(ans * 100) / 100;
//   } catch {
//     return -1;
//   }
// }


