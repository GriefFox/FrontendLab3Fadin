const display = document.getElementById("display");

const calc = {
  expr: "",

  input(value) {
    if (["0", "Error"].includes(this.expr)) this.expr = "";
    display.value = this.expr += value;
  },

  clear() {
    display.value = this.expr = "0";
  },

  evaluate() {
    try {
      display.value = this.expr = String(this.evalRPN(this.toRPN(this.tokenize(this.expr))));
    } catch {
      display.value = this.expr = "Error";
    }
  },

  tokenize(expr) {
    const tokens = [];
    let number = "";

    for (const char of expr) {
      if ("0123456789.".includes(char)) {
        number += char;
        continue;
      }
      if (number) tokens.push(number);
      number = "";
      if ("+-*/()".includes(char)) tokens.push(char);
    }

    if (number) tokens.push(number);
    return tokens;
  },

  precedence(op) {
    return { "+": 1, "-": 1, "*": 2, "/": 2 }[op] || 0;
  },

  toRPN(tokens) {
    const out = [];
    const ops = [];

    for (const token of tokens) {
      if (!isNaN(token)) out.push(token);
      else if (token === "(") ops.push(token);
      else if (token === ")") {
        while (ops.length && ops[ops.length - 1] !== "(") out.push(ops.pop());
        ops.pop();
      } else {
        while (ops.length && this.precedence(ops[ops.length - 1]) >= this.precedence(token)) out.push(ops.pop());
        ops.push(token);
      }
    }

    return out.concat(ops.reverse());
  },

  evalRPN(tokens) {
    const ops = {
      "+": (a, b) => a + b,
      "-": (a, b) => a - b,
      "*": (a, b) => a * b,
      "/": (a, b) => {
        if (b === 0) throw Error();
        return a / b;
      }
    };
    const stack = [];

    for (const token of tokens) {
      if (!isNaN(token)) stack.push(parseFloat(token));
      else {
        const b = stack.pop();
        const a = stack.pop();
        stack.push(ops[token](a, b));
      }
    }

    return stack[0];
  }
};
