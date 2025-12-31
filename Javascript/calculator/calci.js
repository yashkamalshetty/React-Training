let curr = '';
let op = '';
let prev = '';

function num(n) {
    curr += n;
    document.getElementById('res').value = prev + " " + op + " " + curr;
}

function opn(x) {
    op = x;
    prev = curr;
    curr = '';
    document.getElementById('res').value = prev + " " + op;
}

function Result() {
    let result;
    let a = parseFloat(prev);
    let b = parseFloat(curr);

    switch (op) {
        case '+':
            result = a + b;
            break;
        case '-':
            result = a - b;
            break;
        case '*':
            result = a * b;
            break;
        case '/':
            if (b === 0) {
                document.getElementById('res').value = "Error";
                return;
            }
            result = a / b;
            break;
        default:
            return;
    }

    curr = result.toString();
    op = '';
    prev = '';
    document.getElementById('res').value = curr;
}

function Clear() {
    curr = '';
    prev = '';
    op = '';
    document.getElementById('res').value = '';
}
