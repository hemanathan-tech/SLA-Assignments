// Task 1: Print Values with console.log

console.log("=== Task 1: console.log ===");
console.log("Hello, World!");
console.log(42);
console.log("The value is:", 42);


// Task 2: Declare Variables with let and const

console.log("\n=== Task 2: let and const ===");
{
  let age = 25;
  console.log(age);

  age = 30;
  console.log(age);

  const pi = 3.14159;
  console.log(pi);

  try {
    pi = 3; // Attempting to reassign a const variable
  } catch (error) {
    console.log("Expected error ->", error.name + ":", error.message);
  }
}


// Task 3: Observe Re-declaration Rules for var, let, and const

console.log("\n=== Task 3: Re-declaration Rules ===");

// 1. var allows re-declaration
var x = 10;
var x = 20;
console.log("var x after re-declaration:", x);

// 2. let does not allow re-declaration
// Uncommenting these two lines directly stops the whole file at parse time:
// let y = 10;
let y = 20;
try {
  eval("let y = 10; let y = 20;");
} catch (error) {
  console.log("Expected let error ->", error.name + ":", error.message);
}

// 3. const does not allow re-declaration

// const z = 10;
 const z = 20;
try {
  eval("const z = 10; const z = 20;");
} catch (error) {
  console.log("Expected const error ->", error.name + ":", error.message);
}


// Task 4: Identify Data Types Using typeof

console.log("\n=== Task 4: typeof ===");
{
  let userName = "Kumar";
  let age = 25;
  let isActive = true;
  let score;
  let empty = null;

  console.log("userName:", typeof userName);
  console.log("age:", typeof age);
  console.log("isActive:", typeof isActive);
  console.log("score:", typeof score);
  console.log("empty:", typeof empty); // "object" (long-standing JS quirk)
}


// Task 5: 10 Simple Variables Each (var, let, const)

console.log("\n=== Task 5: 30 Simple Variables ===");

// 10 simple variables using var
var fruit = "Apple";
var marks = 85;
var pass = true;
var bag = null;
var pen;
var bad = NaN;
var sky = Infinity;
var blank = "";
var zero = 0;
var big = 100n;

console.log("--- var ---");
console.log("fruit:", fruit, "|", typeof fruit);
console.log("marks:", marks, "|", typeof marks);
console.log("pass:", pass, "|", typeof pass);
console.log("bag:", bag, "|", typeof bag);
console.log("pen:", pen, "|", typeof pen);
console.log("bad:", bad, "|", typeof bad);
console.log("sky:", sky, "|", typeof sky);
console.log("blank:", blank, "|", typeof blank);
console.log("zero:", zero, "|", typeof zero);
console.log("big:", big, "|", typeof big);

// 10 simple variables using let
let book = "Math";
let price = 50;
let rain = false;
let box = null;
let cup;
let sum = NaN;
let low = -Infinity;
let note = "Hello";
let count = 10;
let tag = Symbol("a");

console.log("--- let ---");
console.log("book:", book, "|", typeof book);
console.log("price:", price, "|", typeof price);
console.log("rain:", rain, "|", typeof rain);
console.log("box:", box, "|", typeof box);
console.log("cup:", cup, "|", typeof cup);
console.log("sum:", sum, "|", typeof sum);
console.log("low:", low, "|", typeof low);
console.log("note:", note, "|", typeof note);
console.log("count:", count, "|", typeof count);
console.log("tag:", tag, "|", typeof tag);

// 10 simple variables using const
const food = "Rice";
const day = 7;
const ok = true;
const jar = null;
const air = undefined;
const wrong = NaN;
const max = Infinity;
const min = -Infinity;
const text = "";
const huge = 999n;

console.log("--- const ---");
console.log("food:", food, "|", typeof food);
console.log("day:", day, "|", typeof day);
console.log("ok:", ok, "|", typeof ok);
console.log("jar:", jar, "|", typeof jar);
console.log("air:", air, "|", typeof air);
console.log("wrong:", wrong, "|", typeof wrong);
console.log("max:", max, "|", typeof max);
console.log("min:", min, "|", typeof min);
console.log("text:", text, "|", typeof text);
console.log("huge:", huge, "|", typeof huge);