// Simple, safe calculator handler for server-side calculations

function factorial(n) {
  if (n < 0) return NaN;
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function performCalculation(a, b, operator) {
  switch (operator) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b !== 0 ? a / b : 0;
    case '^': return Math.pow(a, b);
    default: return b;
  }
}

function scientific(func, value, extra) {
  switch (func) {
    case 'sin': return Math.sin(value * Math.PI / 180);
    case 'cos': return Math.cos(value * Math.PI / 180);
    case 'tan': return Math.tan(value * Math.PI / 180);
    case 'asin': return Math.asin(value) * 180 / Math.PI;
    case 'acos': return Math.acos(value) * 180 / Math.PI;
    case 'atan': return Math.atan(value) * 180 / Math.PI;
    case 'log': return Math.log10(value);
    case 'ln': return Math.log(value);
    case 'sqrt': return Math.sqrt(value);
    case 'cbrt': return Math.cbrt(value);
    case 'exp': return Math.exp(value);
    case 'factorial': return factorial(Math.floor(value));
    default: throw new Error('Unsupported scientific function');
  }
}

function financial(func, value) {
  switch (func) {
    case 'pmt': return value * 0.05;
    case 'pv': return value * 0.95;
    case 'fv': return value * 1.05;
    case 'tax': return value * 0.15;
    case 'tip': return value * 0.18;
    case 'discount': return value * 0.10;
    default: throw new Error('Unsupported financial function');
  }
}

function handleCalc(body) {
  // Body can be { first: number, second: number, operator: string }
  // or { func: string, value: number }
  if (!body || typeof body !== 'object') throw new Error('Invalid request body');

  if (body.func) {
    const val = Number(body.value);
    if (Number.isNaN(val)) throw new Error('Invalid value');
    if (['sin','cos','tan','asin','acos','atan','log','ln','sqrt','cbrt','exp','factorial'].includes(body.func)) {
      return { result: scientific(body.func, val) };
    }
    if (['pmt','pv','fv','tax','tip','discount'].includes(body.func)) {
      return { result: financial(body.func, val) };
    }
    throw new Error('Unsupported function');
  }

  const a = Number(body.first);
  const b = Number(body.second);
  const op = body.operator;
  if (Number.isNaN(a) || Number.isNaN(b)) throw new Error('Invalid operands');
  if (!op) throw new Error('Operator required');

  return { result: performCalculation(a, b, op) };
}

module.exports = { handleCalc };
