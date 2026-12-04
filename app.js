// JavaScript refresher — independent runnable examples.
// Run: node examples.js

// Example 1
console.log("\nExample 1");
{
    console.log(5 + 2 * 3);
    console.log((5 + 2) * 3);
    console.log(10 % 4);
    console.log("5" + 2);
    console.log(8 > 3);
    console.log(5 < 5);
    console.log(5 >= 5);
    console.log(8 > 3 && 2 > 5);
}

// Example 2
console.log("\nExample 2");
{
    let balance = -500;
    const salary = 600;
    balance = balance + salary;
    console.log(balance); // 100
}

// Example 3
console.log("\nExample 3");
{
    console.log(2 + 3 * 4);      // 14
    console.log((2 + 3) * 4);    // 20
    console.log(20 / 4 * 2);     // 10
    console.log(2 + 3 ** 2 * 2); // 20
}

// Example 4
console.log("\nExample 4");
{
    const price = 500;
    const discount = 20;
    const discountAmount = price * (discount / 100);
    console.log(discountAmount); // 100
    console.log(price - discountAmount); // 400
}

// Example 5
console.log("\nExample 5");
{
    const current = 30;
    const maximum = 120;
    console.log(current / maximum * 100); // 25
}

// Example 6
console.log("\nExample 6");
{
    const x = 3;
    const y = 2 * x + 5;
    console.log(y); // 11
}

// Example 7
console.log("\nExample 7");
{
    const a = 3;
    const b = 4;
    const c = Math.sqrt(a ** 2 + b ** 2);
    console.log(c); // 5
}

// Example 8
console.log("\nExample 8");
{
    console.log(11 / 4); // 2.75
    console.log(11 % 4); // 3
    console.log(10 % 2); // 0 (even)
    console.log(11 % 2); // 1 (odd)
}

// Example 9
console.log("\nExample 9");
{
    const totalSeconds = 111;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    console.log(minutes); // 1
    console.log(seconds); // 51
}

// Example 10
console.log("\nExample 10");
{
    // Single-line comment
    /* Multi-line comment */
    console.log("First");
    console.log("Second");
    console.log("Third");
}

// Example 11
console.log("\nExample 11");
{
    let score;          // Declaration
    score = 10;         // Assignment
    let health = 100;   // Declaration and initialization
    health = 80;        // Reassignment
    const maxHP = 100;
}

// Example 12
console.log("\nExample 12");
{
    console.log(5 + 5);     // 10
    console.log("5" + "5"); // "55"
    console.log("5" + 5);   // "55"
    const input = "25";
    console.log(typeof input);    // string
    console.log(Number(input)+5); // 30
}

// Example 13
console.log("\nExample 13");
{
    let score = 10;
    score = score + 5;
    console.log(score); // 15
}

// Example 14
console.log("\nExample 14");
{
    let gold = 50;
    gold + 10;
    console.log(gold); // 50
    gold += 10;
    console.log(gold); // 60
}

// Example 15
console.log("\nExample 15");
{
    let a = 5;
    console.log(a++); // 5 (old value)
    console.log(a);   // 6

    let b = 5;
    console.log(++b); // 6 (updated value)
    console.log(b);   // 6
}

// Example 16
console.log("\nExample 16");
{
    console.log(10 > 5);   // true
    console.log(10 < 5);   // false
    console.log(10 >= 10); // true
    console.log(10 > 10);  // false
    console.log(5 <= 5);   // true
    console.log(5 < 5);    // false
    console.log(5 === 5);  // true
    console.log(5 !== 5);  // false
}

// Example 17
console.log("\nExample 17");
{
    let lightOn = false;
    lightOn = !lightOn; // true
    lightOn = !lightOn; // false

    const age = 20;
    const money = 150;
    const canBuyTicket = age >= 18 && money >= 100;
    console.log(canBuyTicket); // true
}

// Example 18
console.log("\nExample 18");
{
    const x = 50;
    const isInside = x >= 0 && x <= 100;
    const isOutside = x < 0 || x > 100;
    console.log(isInside);  // true
    console.log(isOutside); // false
}

// Example 19
console.log("\nExample 19");
{
    const age = 20;
    if (age >= 18) {
        console.log("You are an adult.");
    }
}

// Example 20
console.log("\nExample 20");
{
    const age = 16;
    if (age >= 18) {
        console.log("You are an adult.");
    } else {
        console.log("You are not an adult.");
    }
}

// Example 21
console.log("\nExample 21");
{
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
}

// Example 22
console.log("\nExample 22");
{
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
}

// Example 23
console.log("\nExample 23");
{
    const age = 18;
    let message;
    if (age >= 18) {
        message = "Adult";
    } else {
        message = "Not an adult";
    }
}

// Example 24
console.log("\nExample 24");
{
    const age = 18;
    const message = age >= 18 ? "Adult" : "Not an adult";
    console.log(message);
}

// Example 25
console.log("\nExample 25");
{
    function sayHello() {
        console.log("Hello!");
    }
    sayHello();
    sayHello();
}

// Example 26
console.log("\nExample 26");
{
    function doubleNumber(number) {
        return number * 2;
    }
    const result = doubleNumber(5);
    console.log(result); // 10
}

// Example 27
console.log("\nExample 27");
{
    function printSum(a, b) {
        console.log(a + b);
    }
    const printed = printSum(5, 3); // Prints 8
    console.log(printed);          // undefined
}

// Example 28
console.log("\nExample 28");
{
    function add(a, b) {
        return a + b;
    }
    const result = add(5, 3);
    console.log(result);     // 8
    console.log(result * 2); // 16
}

// Example 29
console.log("\nExample 29");
{
    function square(x) {
        return x ** 2;
    }
    function average(a, b) {
        return (a + b) / 2;
    }
    console.log(square(5));       // 25
    console.log(average(10, 20)); // 15
}

// Example 30
console.log("\nExample 30");
{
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
}

// Example 31
console.log("\nExample 31");
{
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
}
