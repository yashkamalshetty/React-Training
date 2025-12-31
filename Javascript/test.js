function evaluate(expr,variables,val) {
    for (let i = 0; i < variables.length; i++) {
        let variable = variables[i];
        let index = variables.indexOf(variable);
        eval(`var ${variable} = ${val[index]}`);
    }
    let v = expr.trim();
    console.log(v);
}


console.log(evaluate("sqrt(m) + sqrt(n)",["m","n"],[16,9]));



