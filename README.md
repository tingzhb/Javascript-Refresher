# JavaScript Refresher & Fundamental Mathematics

**Duration:** 60 minutes · **Level:** Beginner / Refresher · **Scope:** JavaScript 1 & 2 (P1–P10)

This lesson revisits the mathematical foundations of programming and how to translate calculations, comparisons and logical decisions into JavaScript. Arrays, loops, DOM manipulation and GitHub setup are outside the scope.

## Lesson schedule

| Time | Duration | Topic |
| --- | ---: | --- |
| 00–05 | 5 min | Warm-up: predict the output |
| 05–30 | 25 min | Fundamental mathematics |
| 30–40 | 10 min | JavaScript fundamentals |
| 40–52 | 12 min | Comparisons, Boolean logic and conditional branching |
| 52–60 | 8 min | Functions, input and output |

## Learning objectives

- Perform basic arithmetic and understand operator precedence.
- Work with negative numbers, fractions, percentages, powers and remainders.
- Understand greater than, less than, equality, inequalities and inclusive boundaries.
- Translate mathematical formulas into JavaScript.
- Declare, assign and manipulate variables and distinguish common data types.
- Combine comparisons using Boolean logic and write conditional statements.
- Write reusable functions with parameters and return values.

---

## Part 1 — Warm-up (5 minutes)

Predict the output before running each line in `app.js` or a JavaScript console.

```js
console.log(5 + 2 * 3);
console.log((5 + 2) * 3);
console.log(10 % 4);
console.log("5" + 2);
console.log(8 > 3);
console.log(5 < 5);
console.log(5 >= 5);
console.log(8 > 3 && 2 > 5);
```

**Answers:**

```text
11
21
2
52
true
false
true
false
```

The fourth result is a string, not a number. The last four expressions produce Booleans.


**Discuss:** Why do some expressions return numbers, some text and others true or false?

---

## Part 2 — Fundamental mathematics (25 minutes)

### 2.1 Arithmetic (3 minutes)

| Operation | Mathematics | JavaScript | Result |
| --- | --- | --- | ---: |
| Addition | 5 + 3 | `5 + 3` | 8 |
| Subtraction | 5 − 3 | `5 - 3` | 2 |
| Multiplication | 5 × 3 | `5 * 3` | 15 |
| Division | 15 ÷ 3 | `15 / 3` | 5 |
| Power | 5² | `5 ** 2` | 25 |
| Square root | √25 | `Math.sqrt(25)` | 5 |
| Remainder | 15 mod 4 | `15 % 4` | 3 |

JavaScript uses `*` for multiplication, `/` for division and `**` for powers. `^` is not exponentiation. `%` is the remainder operator, not a percentage operator.

### 2.2 Positive and negative numbers (3 minutes)

Numbers increase toward the right on a number line.

```text
Smaller                                     Greater
  ←  -5  -4  -3  -2  -1   0   1   2   3   4   5  →
```

| Expression | Result |
| --- | ---: |
| 5 − 8 | −3 |
| −5 + 3 | −2 |
| −5 − 3 | −8 |
| −5 − (−3) | −2 |
| −5 × −3 | 15 |
| −5 × 3 | −15 |
| −10 ÷ −2 | 5 |

For multiplication and division of non-zero numbers, equal signs produce a positive result and different signs produce a negative result.

```js
let balance = -500;
const salary = 600;
balance = balance + salary;
console.log(balance); // 100
```

### 2.3 Greater than, less than and equality (6 minutes)

The open side of an inequality symbol faces the greater number; the pointed side faces the smaller number. Read the expression from left to right.

| Mathematics | Meaning | Example | Read as |
| --- | --- | --- | --- |
| `>` | Greater than | `10 > 5` | 10 is greater than 5 |
| `<` | Less than | `5 < 10` | 5 is less than 10 |
| `≥` | Greater than or equal to | `10 ≥ 10` | 10 is at least 10 |
| `≤` | Less than or equal to | `5 ≤ 10` | 5 is no more than 10 |
| `=` | Equal to | `5 = 5` | 5 equals 5 |
| `≠` | Not equal to | `5 ≠ 10` | 5 does not equal 10 |

#### Negative numbers and decimals

- −2 > −10 because −2 is farther right on the number line.
- −5 < 0 because negative numbers are smaller than zero.
- 0.5 > 0.25 because 0.50 is greater than 0.25.

#### Strict and inclusive boundaries

```text
x > 18     17     18     19     20
                   ○━━━━━━●━━━━━━●━━→

x ≥ 18     17     18     19     20
                   ●━━━━━━●━━━━━━●━━→

○ excluded   ● included
```

| Requirement | Mathematics | JavaScript |
| --- | --- | --- |
| Older than 18 | age > 18 | `age > 18` |
| At least 18 | age ≥ 18 | `age >= 18` |
| Younger than 18 | age < 18 | `age < 18` |
| No older than 18 | age ≤ 18 | `age <= 18` |
| Exactly 18 | age = 18 | `age === 18` |
| Anything except 18 | age ≠ 18 | `age !== 18` |
| Minimum 500 kr | money ≥ 500 | `money >= 500` |
| Maximum 500 kr | money ≤ 500 | `money <= 500` |
| More than zero | number > 0 | `number > 0` |

#### Practice

Fill in each blank using `>`, `<` or `=`.

```text
10     ?   5
-5     ?   0
-10    ?  -20
0      ?   0
0.5    ?   0.25
0.10   ?   0.1
```

**Answers:** `>`, `<`, `>`, `=`, `>`, `=`.

For a minimum age of 18, discuss whether ages 17, 18 and 19 satisfy `age > 18` and `age >= 18`.

### 2.4 Order of operations — PEMDAS / BODMAS (3 minutes)

| Priority | Operation |
| ---: | --- |
| 1 | Parentheses / Brackets |
| 2 | Exponents / Powers |
| 3 | Multiplication, division and remainder (left to right) |
| 4 | Addition and subtraction (left to right) |

Multiplication does not automatically come before division; they have equal precedence. The same applies to addition and subtraction.

```js
console.log(2 + 3 * 4);      // 14
console.log((2 + 3) * 4);    // 20
console.log(20 / 4 * 2);     // 10
console.log(2 + 3 ** 2 * 2); // 20
```

Practice: `5 + 5 * 2`, `(5 + 5) * 2`, `100 - 20 / 2`, `10 - 5 + 2`.

Answers: 15, 20, 90, 7.

### 2.5 Fractions, decimals and percentages (4 minutes)

A fraction represents part of a whole. A percentage expresses a proportion out of 100.

| Fraction | Decimal | Percentage |
| --- | ---: | ---: |
| 1/4 | 0.25 | 25% |
| 1/2 | 0.50 | 50% |
| 3/4 | 0.75 | 75% |
| 4/4 | 1.00 | 100% |

**Percentage of a value:**

$$\text{Amount}=\text{Value}\times\frac{\text{Percentage}}{100}$$

```js
const price = 500;
const discount = 20;
const discountAmount = price * (discount / 100);
console.log(discountAmount); // 100
console.log(price - discountAmount); // 400
```

**Percentage of a whole:**

$$\text{Percentage}=\frac{\text{Part}}{\text{Whole}}\times100$$

```js
const current = 30;
const maximum = 120;
console.log(current / maximum * 100); // 25
```

| Change | Multiplier |
| --- | ---: |
| Decrease by 50% | 0.5 |
| Decrease by 25% | 0.75 |
| Decrease by 10% | 0.9 |
| No change | 1.0 |
| Increase by 10% | 1.1 |
| Increase by 25% | 1.25 |
| Increase by 50% | 1.5 |
| Increase by 100% | 2.0 |

### 2.6 Algebra and formulas (3 minutes)

Algebra uses letters to represent known or unknown values.

Given $y=2x+5$ and $x=3$, then $y=11$.

```js
const x = 3;
const y = 2 * x + 5;
console.log(y); // 11
```

Solving for an unknown: $x+5=12$ implies $x=7$. Likewise, $2x=10$ implies $x=5$.

For constant speed, distance, speed and time are related:

| Desired value | Formula | JavaScript |
| --- | --- | --- |
| Distance | Speed × Time | `speed * time` |
| Speed | Distance ÷ Time | `distance / time` |
| Time | Distance ÷ Speed | `distance / speed` |

Use consistent units and non-zero denominators.

Other formulas from the original exercises:

| Calculation | Formula | JavaScript |
| --- | --- | --- |
| Rectangle area | $w h$ | `width * height` |
| Circle area | $\pi r^2$ | `Math.PI * radius ** 2` |
| Average | $(a+b)/2$ | `(a + b) / 2` |
| Hypotenuse | $\sqrt{a^2+b^2}$ | `Math.sqrt(a ** 2 + b ** 2)` |
| km/h to m/s | $v/3.6$ | `speed / 3.6` |
| Minutes to seconds | $m\times60$ | `minutes * 60` |

```js
const a = 3;
const b = 4;
const c = Math.sqrt(a ** 2 + b ** 2);
console.log(c); // 5
```

### 2.7 Remainder (3 minutes)

Dividing 11 objects into groups of 4 leaves 3 objects.

```text
[● ● ● ●] [● ● ● ●] [● ● ●]
  Group 1   Group 2   Remainder
```

```js
console.log(11 / 4); // 2.75
console.log(11 % 4); // 3
console.log(10 % 2); // 0 (even)
console.log(11 % 2); // 1 (odd)
```

JavaScript `%` is technically remainder; for negative dividends its result may be negative. For checking even integers, use `number % 2 === 0`.

Convert seconds into minutes and remaining seconds:

```js
const totalSeconds = 111;
const minutes = Math.floor(totalSeconds / 60);
const seconds = totalSeconds % 60;
console.log(minutes); // 1
console.log(seconds); // 51
```

Practice: `10 % 3`, `20 % 5`, `17 % 4`, `3 % 5`, `100 % 60`.

Answers: 1, 0, 1, 3, 40.

---

## Part 3 — JavaScript fundamentals (10 minutes)

### 3.1 Execution, output and comments

Simple sequential statements execute from top to bottom unless control flow changes the order.

```js
// Single-line comment
/* Multi-line comment */
console.log("First");
console.log("Second");
console.log("Third");
```

### 3.2 Variables

| Keyword | Purpose | Can be reassigned? |
| --- | --- | --- |
| `let` | Variable binding | Yes |
| `const` | Constant binding | No |
| `var` | Older variable declaration | Yes |

Prefer `let` and `const` in this course.

```js
let score;          // Declaration
score = 10;         // Assignment
let health = 100;   // Declaration and initialization
health = 80;        // Reassignment
const maxHP = 100;
```

### 3.3 Data types

JavaScript is dynamically typed. A variable declared with `let` can hold values of different types over time.

| Type | Example | Meaning |
| --- | --- | --- |
| Number | `42`, `3.14` | Numeric values |
| String | `"Hello"` | Text |
| Boolean | `true`, `false` | Logical values |
| Undefined | `undefined` | Unassigned or missing value |
| Null | `null` | Intentional absence |
| BigInt | `12345678901234567890n` | Large integers |
| Object | `{name: "Alex"}` | Structured information |
| Symbol | `Symbol("id")` | Unique primitive value |

Focus on Number, String and Boolean. The other types are reference material.

```js
console.log(5 + 5);     // 10
console.log("5" + "5"); // "55"
console.log("5" + 5);   // "55"
const input = "25";
console.log(typeof input);    // string
console.log(Number(input)+5); // 30
```

`undefined`, `null` and `0` are distinct values. Zero is a number, not an absence of data.

### 3.4 Assignment operators

In mathematics `=` denotes equality; in JavaScript it assigns a value.

```js
let score = 10;
score = score + 5;
console.log(score); // 15
```

| Long form | Short form |
| --- | --- |
| `x = x + 5` | `x += 5` |
| `x = x - 5` | `x -= 5` |
| `x = x * 5` | `x *= 5` |
| `x = x / 5` | `x /= 5` |
| `x = x % 5` | `x %= 5` |
| `x = x + 1` | `x++` |
| `x = x - 1` | `x--` |

For numeric variables, these forms update the stored value. A calculation alone does not update it.

```js
let gold = 50;
gold + 10;
console.log(gold); // 50
gold += 10;
console.log(gold); // 60
```

### 3.5 Increment and decrement

```js
let a = 5;
console.log(a++); // 5 (old value)
console.log(a);   // 6

let b = 5;
console.log(++b); // 6 (updated value)
console.log(b);   // 6
```

Postfix produces the old value; prefix produces the updated value. Both update the variable. The same distinction applies to decrement (`--`).

---

## Part 4 — Comparisons, Boolean logic and conditional branching (12 minutes)

### 4.1 Comparison operators (4 minutes)

Comparisons return a Boolean (`true` or `false`).

| Mathematics | JavaScript | Meaning |
| --- | --- | --- |
| `>` | `>` | Greater than |
| `<` | `<` | Less than |
| `≥` | `>=` | Greater than or equal to |
| `≤` | `<=` | Less than or equal to |
| `=` | `===` | Strict equality |
| `≠` | `!==` | Strict inequality |

```js
console.log(10 > 5);   // true
console.log(10 < 5);   // false
console.log(10 >= 10); // true
console.log(10 > 10);  // false
console.log(5 <= 5);   // true
console.log(5 < 5);    // false
console.log(5 === 5);  // true
console.log(5 !== 5);  // false
```

| Operator | Purpose | Example |
| --- | --- | --- |
| `=` | Assignment | `x = 5` |
| `==` | Loose equality (may coerce types) | `5 == "5"` → true |
| `===` | Strict equality | `5 === "5"` → false |
| `!==` | Strict inequality | `5 !== "5"` → true |

Prefer `===` and `!==`.

#### Boundary values

A student needs at least 50 points to pass.

| Score | `score > 50` | `score >= 50` |
| ---: | --- | --- |
| 49 | false | false |
| 50 | false | true |
| 51 | true | true |

Always test immediately below, at and above a threshold (for integer inputs).

### 4.2 Boolean logic (3 minutes)

| Operator | Name | Meaning for Boolean operands |
| --- | --- | --- |
| `&&` | AND | Both conditions must be true |
| `\|\|` | OR | At least one condition must be true |
| `!` | NOT | Inverts the Boolean |

| A | B | AND | OR |
| --- | --- | --- | --- |
| false | false | false | false |
| false | true | false | true |
| true | false | false | true |
| true | true | true | true |

```js
let lightOn = false;
lightOn = !lightOn; // true
lightOn = !lightOn; // false

const age = 20;
const money = 150;
const canBuyTicket = age >= 18 && money >= 100;
console.log(canBuyTicket); // true
```

#### Checking a range

Mathematics: $0\leq x\leq100$.

```js
const x = 50;
const isInside = x >= 0 && x <= 100;
const isOutside = x < 0 || x > 100;
console.log(isInside);  // true
console.log(isOutside); // false
```

Do **not** write `0 <= x <= 100` in JavaScript. The first comparison becomes a Boolean, which is then coerced into a number for the second comparison. For example, `0 <= 150 <= 100` incorrectly evaluates to `true` for the intended range check.

### 4.3 Conditional branching (4 minutes)

An `if` statement executes its body only when the condition is truthy. Here we use Boolean conditions.

```js
const age = 20;
if (age >= 18) {
    console.log("You are an adult.");
}
```

With `else`, a second branch handles the alternative.

```js
const age = 16;
if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are not an adult.");
}
```

With `else if`, multiple alternatives can be checked in order. Only the first matching branch executes.

```js
const age = 15; // Assume an integer age
if (age < 0) {
    console.log("Invalid age.");
} else if (age <= 10) {
    console.log("Child");
} else if (age <= 17) {
    console.log("Teenager");
} else {
    console.log("Adult");
}
```

Grade calculator (illustrative grading rules):

```js
const score = 85;
if (score < 0 || score > 100) {
    console.log("Invalid score");
} else if (score >= 90) {
    console.log("A");
} else if (score >= 80) {
    console.log("B");
} else if (score >= 70) {
    console.log("C");
} else if (score >= 60) {
    console.log("D");
} else if (score >= 50) {
    console.log("E");
} else {
    console.log("F");
}
```

Discuss why checking `score >= 50` first would incorrectly classify higher scores.

### 4.4 Ternary operator (1 minute)

A shorter way to select between two values.

```js
const age = 18;
let message;
if (age >= 18) {
    message = "Adult";
} else {
    message = "Not an adult";
}
```

Equivalent:

```js
const age = 18;
const message = age >= 18 ? "Adult" : "Not an adult";
console.log(message);
```

---

## Part 5 — Functions, input and output (8 minutes)

### 5.1 Reusable blocks of code

Defining a function does not execute its body. Calling it does.

```js
function sayHello() {
    console.log("Hello!");
}
sayHello();
sayHello();
```

### 5.2 Input, processing and output

```text
Input: 5  -->  Processing: x × 2  -->  Output: 10
```

```js
function doubleNumber(number) {
    return number * 2;
}
const result = doubleNumber(5);
console.log(result); // 10
```

| Term | Example |
| --- | --- |
| Function name | `doubleNumber` |
| Parameter | `number` |
| Argument | `5` |
| Processing | `number * 2` |
| Return value | `10` |
| Function call | `doubleNumber(5)` |

### 5.3 Return vs console.log

`console.log()` displays information. `return` ends execution of the function and optionally supplies a value to the caller.

```js
function printSum(a, b) {
    console.log(a + b);
}
const printed = printSum(5, 3); // Prints 8
console.log(printed);          // undefined
```

```js
function add(a, b) {
    return a + b;
}
const result = add(5, 3);
console.log(result);     // 8
console.log(result * 2); // 16
```

### 5.4 Translating mathematics into functions

```js
function square(x) {
    return x ** 2;
}
function average(a, b) {
    return (a + b) / 2;
}
console.log(square(5));       // 25
console.log(average(10, 20)); // 15
```

### 5.5 Comparing two numbers using a function

```js
function compare(a, b) {
    if (a > b) {
        return "First number is greater";
    } else if (a < b) {
        return "Second number is greater";
    } else {
        return "Both numbers are equal";
    }
}
console.log(compare(10, 5));
console.log(compare(5, 10));
console.log(compare(5, 5));
console.log(compare(-2, -10));
```

Assume valid numeric inputs.

### 5.6 Returning a Boolean

```js
function isAdult(age) {
    return age >= 18;
}
console.log(isAdult(17)); // false
console.log(isAdult(18)); // true
console.log(isAdult(19)); // true

function isEven(number) {
    return number % 2 === 0;
}
console.log(isEven(10)); // true
console.log(isEven(11)); // false
```

---

## Reference — JavaScript cheat sheet

| Concept | Syntax |
| --- | --- |
| Variable / constant | `let x = 10;` / `const x = 10;` |
| Output | `console.log(x)` |
| Arithmetic | `+`, `-`, `*`, `/` |
| Power / square root | `a ** 2`, `Math.sqrt(a)` |
| Remainder | `a % b` |
| Rounding | `Math.floor(a)`, `Math.ceil(a)`, `Math.round(a)` |
| Comparisons | `>`, `<`, `>=`, `<=`, `===`, `!==` |
| Logical operators | `&&`, `\|\|`, `!` |
| Assignment | `=`, `+=`, `-=`, `*=`, `/=` |
| Increment / decrement | `x++`, `x--` |
| Branching | `if`, `else if`, `else` |
| Ternary | `condition ? a : b` |
| Function | `function name(a) { return a; }` |
| Function call | `name(5)` |
| Type conversion | `Number(value)` |
| Check type | `typeof value` |

## Teacher notes

Use the examples as independent snippets; redeclaring the same `const` or `let` in the same scope causes an error. The companion `examples.js` can be run with `node examples.js` and isolates examples in separate blocks.

Prioritize greater/less than, inclusive boundaries, negative numbers, operator precedence, percentages, range checks and functions. The timing assumes selective live demonstrations, not typing every snippet. The reference table is not a separate timed lesson segment.

Teaching progression: understand the problem → identify inputs → formulate the mathematics → translate into JavaScript → test normal values and boundaries.
