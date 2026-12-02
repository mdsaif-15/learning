# Day 20 — JavaScript Concept Practice: 20 Challenges

**Purpose:** Reinforce every important JavaScript concept covered across Days 1–19 — from core fundamentals to advanced async patterns — before moving deeper into the full-stack roadmap.

Every question below is built on something you have already studied. No OOP, no classes, no design patterns — pure JavaScript.

## Practice Rules

For every question:

1. **Read first.** Understand inputs, outputs, and edge cases before writing any code.
2. **Plan before coding.** Write your approach as comments first.
3. **Solve independently.** No copy-pasting from examples or docs.
4. **Test thoroughly.** Normal cases + edge cases + invalid inputs.
5. **Revisit.** After finishing, delete your solution and rewrite it from scratch an hour later.

---

# 🟡 Intermediate

---

## Q1. Implement Your Own `forEach`, `map`, and `filter`

**Concept:** Higher-order functions, callbacks (Day 3)

Add three methods to `Array.prototype`:

```javascript
Array.prototype.myForEach(callback)
Array.prototype.myMap(callback)
Array.prototype.myFilter(callback)
```

**Example:**

```javascript
const nums = [1, 2, 3, 4, 5];

nums.myForEach(n => console.log(n));
// 1 2 3 4 5

console.log(nums.myMap(n => n * 2));
// [2, 4, 6, 8, 10]

console.log(nums.myFilter(n => n % 2 === 0));
// [2, 4]
```

**Requirements:**
- Each callback receives `(element, index, array)` — just like the native versions.
- `myMap` and `myFilter` must return a **new** array — do not mutate the original.
- `myForEach` must return `undefined`.
- Handle empty arrays without throwing.
- Do **not** call the native `forEach`, `map`, or `filter` internally.

---

## Q2. GroupBy Using `reduce`

**Concept:** `reduce`, higher-order functions, objects (Days 1–3)

Write a function `groupBy(array, key)` that groups an array of objects by a given property.

**Input:**

```javascript
const products = [
  { name: "iPhone",  category: "Mobile",  price: 70000 },
  { name: "Samsung", category: "Mobile",  price: 55000 },
  { name: "MacBook", category: "Laptop",  price: 120000 },
  { name: "Dell",    category: "Laptop",  price: 80000 },
  { name: "AirPods", category: "Audio",   price: 15000 },
];

groupBy(products, "category");
```

**Expected output:**

```javascript
{
  Mobile: [{ name: "iPhone", ... }, { name: "Samsung", ... }],
  Laptop: [{ name: "MacBook", ... }, { name: "Dell", ... }],
  Audio:  [{ name: "AirPods", ... }]
}
```

**Requirements:**
- Implement using `reduce` — do not use a plain `for` loop.
- Handle items where the grouping key is missing (group them under `"unknown"`).
- Do not mutate the original array.

---

## Q3. Flatten an Array to Any Depth

**Concept:** Recursion, spread operator, arrays (Days 1–3)

Write `deepFlatten(arr)` that flattens a nested array of any depth.

**Input:**

```javascript
const arr = [1, [2, [3, [4, [5]]]], [6, 7]];
deepFlatten(arr); // [1, 2, 3, 4, 5, 6, 7]
```

**Also implement** `flattenByDepth(arr, depth)` that flattens only up to `depth` levels:

```javascript
flattenByDepth([1, [2, [3, [4]]]], 1); // [1, 2, [3, [4]]]
flattenByDepth([1, [2, [3, [4]]]], 2); // [1, 2, 3, [4]]
```

**Requirements:**
- `deepFlatten` must handle unlimited depth — do not use `Array.flat(Infinity)`.
- `flattenByDepth` must stop at the given depth exactly.
- Do not mutate the original array.
- Handle empty arrays and mixed types (numbers, strings, booleans) without throwing.

---

## Q4. Implement a Currying Function

**Concept:** Closures, function factories, lexical scope (Day 2–3)

Write a `curry(fn)` function that transforms a function so that it can be called with one argument at a time.

**Example:**

```javascript
function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(add);

console.log(curriedAdd(1)(2)(3));   // 6
console.log(curriedAdd(1, 2)(3));   // 6
console.log(curriedAdd(1)(2, 3));   // 6
console.log(curriedAdd(1, 2, 3));   // 6
```

**Requirements:**
- Once enough arguments have been collected (equal to `fn.length`), call and return the result.
- Support passing multiple arguments at once — not forced to call one-by-one.
- Each partial call must return a new function (not mutate previous state).
- Must work for any function with a fixed number of parameters.

---

## Q5. Deep Search Inside a Nested Object

**Concept:** Recursion, objects, arrays (Days 1–3)

Write `deepSearch(data, target)` that searches for a **value** anywhere inside a deeply nested object or array structure.

**Input:**

```javascript
const data = {
  user: {
    profile: {
      name: "Dibyo",
      skills: ["JavaScript", "React", "Node.js"]
    }
  },
  projects: [
    { name: "Clicksy", tech: ["React", "MongoDB"] },
    { name: "NexGear", tech: ["Node.js", "Redis"]  }
  ]
};

deepSearch(data, "Redis");   // true
deepSearch(data, "Python");  // false
```

**Requirements:**
- Search recursively through nested objects and arrays.
- Return `true` as soon as the value is found — do not keep searching.
- Return `false` only if the value is nowhere in the structure.
- Handle circular references without infinite recursion.
- Treat the search as strict equality (`===`).

---

## Q6. Implement a Multiplier Function Factory

**Concept:** Closures, function factories, returning functions (Day 2)

Write a function `multiplier(n)` that returns a **new function** which multiplies any number by `n`.

Also write `adder(n)` that returns a function which adds `n` to any number.

**Example:**

```javascript
const double  = multiplier(2);
const triple  = multiplier(3);
const tenX    = multiplier(10);

console.log(double(5));   // 10
console.log(triple(5));   // 15
console.log(tenX(5));     // 50

const add5  = adder(5);
const add10 = adder(10);

console.log(add5(3));     // 8
console.log(add10(3));    // 13
```

Then use `multiplier` and `adder` together:

```javascript
const prices = [100, 200, 300, 400];

// Apply 18% GST
const withGST = prices.map(multiplier(1.18));
console.log(withGST); // [118, 236, 354, 472]

// Add shipping cost of ₹50
const withShipping = withGST.map(adder(50));
console.log(withShipping); // [168, 286, 404, 522]
```

**Requirements:**
- `multiplier` and `adder` must each be a single function that returns another function.
- The returned function must only accept one argument.
- The inner variable (`n`) must remain private — accessible only via closure.

---

---

# 🟠 Intermediate → Advanced

---

## Q7. Implement Function Composition and Pipe

**Concept:** Higher-order functions, spread/rest, functional programming (Days 2–3)

Create two utility functions:

```javascript
function compose(...fns) { /* executes right-to-left */ }
function pipe(...fns)    { /* executes left-to-right  */ }
```

**Example:**

```javascript
const add5     = x => x + 5;
const double   = x => x * 2;
const subtract3 = x => x - 3;

// compose: subtract3(double(add5(10)))  → 10+5=15 → 15*2=30 → 30-3=27
const transform = compose(subtract3, double, add5);
console.log(transform(10)); // 27

// pipe: same logic, left-to-right
const transform2 = pipe(add5, double, subtract3);
console.log(transform2(10)); // 27
```

**Requirements:**
- `compose` executes functions **right to left**.
- `pipe` executes functions **left to right**.
- Handle zero functions — return an identity function `x => x`.
- Handle a single function — return a wrapper that calls it.
- Support multiple arguments only for the **first** function called.

---

## Q8. Build a Custom Template Engine

**Concept:** String methods, regex, objects, nested property access (Days 1–3)

Create `renderTemplate(template, data)` that replaces `{{key}}` placeholders with values from a data object using dot notation.

**Input:**

```javascript
const template = "Hello {{user.name}}, your order #{{order.id}} worth ₹{{order.total}} is confirmed.";

const data = {
  user:  { name: "Dibyo" },
  order: { id: 1025, total: 4999 }
};

renderTemplate(template, data);
// "Hello Dibyo, your order #1025 worth ₹4999 is confirmed."
```

**Requirements:**
- Support dot-notation paths of any depth (e.g., `{{a.b.c}}`).
- If a path does not exist, replace the placeholder with `""` (empty string).
- Support multiple placeholders of the same path repeated in a single template.
- Do not replace unrelated text or leave partial `{{` / `}}` artifacts.
- Do not use `eval`.

---

## Q9. Parse a URL Query String

**Concept:** String methods, `split`, objects, URL structure (Days 1–3)

Create `parseQueryString(url)` that extracts query parameters from a URL.

**Input:**

```javascript
const url = "https://example.com/shop?category=mobile&price=50000&sort=asc&tag=new&tag=sale";

parseQueryString(url);
```

**Expected output:**

```javascript
{
  category: "mobile",
  price:    "50000",
  sort:     "asc",
  tag:      ["new", "sale"]   // duplicate keys → collected into an array
}
```

**Requirements:**
- Extract only the query string portion (everything after `?`).
- Decode URL-encoded characters (`%20` → space, `+` → space).
- When a key appears more than once, collect all values into an array.
- When a value is missing (`?flag=`), store it as an empty string `""`.
- When there is no query string, return an empty object `{}`.
- Do **not** use `URLSearchParams`.

---

## Q10. Implement `reduce` from Scratch

**Concept:** Higher-order functions, callbacks, accumulators (Day 3)

Add `myReduce` to `Array.prototype`:

```javascript
Array.prototype.myReduce(callback, initialValue)
```

**Example:**

```javascript
const nums = [1, 2, 3, 4, 5];

console.log(nums.myReduce((acc, n) => acc + n, 0));        // 15
console.log(nums.myReduce((acc, n) => acc * n, 1));        // 120
console.log(nums.myReduce((acc, n) => Math.max(acc, n)));  // 5 (no initial value)
```

**Use `myReduce` to solve:**

```javascript
// 1. Sum of all numbers
// 2. Count how many numbers are even
// 3. Find the maximum value without Math.max
// 4. Build a frequency map: { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1 }
// 5. Flatten one level: [[1,2],[3,4],[5]] → [1,2,3,4,5]
```

**Requirements:**
- Callback receives `(accumulator, currentValue, index, array)`.
- If `initialValue` is **not** provided, use the first element as the initial accumulator and start iterating from index 1 — match native behaviour exactly.
- Throw a `TypeError` on an empty array with no initial value.
- Do not call native `reduce` internally.

---

## Q11. Chunk an Array

**Concept:** Arrays, loops, slice, Math (Day 1–3)

Write a function `chunk(arr, size)` that splits an array into groups of `size`.

**Input:**

```javascript
chunk([1, 2, 3, 4, 5, 6, 7], 2);
chunk([1, 2, 3, 4, 5], 3);
chunk([1, 2, 3], 5);
```

**Expected output:**

```javascript
[[1, 2], [3, 4], [5, 6], [7]]
[[1, 2, 3], [4, 5]]
[[1, 2, 3]]
```

**Requirements:**
- If the array doesn't divide evenly, the last chunk holds the remaining elements.
- Do not mutate the original array.
- If `size` is less than 1, throw an error.
- Handle empty arrays — return `[]`.

---

## Q12. Remove Duplicates from an Array

**Concept:** Arrays, objects, `filter`, `indexOf` (Days 1–3)

Write a function `removeDuplicates(arr)` that returns a new array with all duplicate values removed, keeping only the first occurrence.

**Input:**

```javascript
removeDuplicates([1, 2, 3, 2, 4, 1, 5]);
removeDuplicates(["apple", "banana", "apple", "mango", "banana"]);
removeDuplicates([]);
```

**Expected output:**

```javascript
[1, 2, 3, 4, 5]
["apple", "banana", "mango"]
[]
```

**Requirements:**
- Do **not** use `new Set()` — solve it using `filter` and `indexOf`.
- Do not mutate the original array.
- Preserve the original order of first occurrences.

**Then answer:** After solving it with `filter + indexOf`, rewrite it using `Set`. Which one is simpler? Which is faster?

---

## Q13. Title Case a String

**Concept:** String methods, `split`, `map`, `join` (Days 1–3)

Write a function `titleCase(str)` that capitalises the first letter of every word.

**Input:**

```javascript
titleCase("hello world");
titleCase("the quick brown fox");
titleCase("javascript is awesome");
titleCase("  multiple   spaces  ");
```

**Expected output:**

```javascript
"Hello World"
"The Quick Brown Fox"
"Javascript Is Awesome"
"Multiple   Spaces"       // extra spaces between words preserved
```

**Requirements:**
- Capitalise the first letter of each word, lowercase the rest.
- Handle multiple spaces between words without crashing.
- Handle an empty string — return `""`.
- Do not use any regex.

---

## Q14. Count Character Frequency

**Concept:** Strings, loops, objects (Days 1–3)

Write a function `charFrequency(str)` that counts how many times each character appears in a string.

**Input:**

```javascript
charFrequency("hello");
charFrequency("javascript");
charFrequency("aabbcc");
```

**Expected output:**

```javascript
{ h: 1, e: 1, l: 2, o: 1 }
{ j: 1, a: 2, v: 1, s: 1, c: 1, r: 1, i: 1, p: 1, t: 1 }
{ a: 2, b: 2, c: 2 }
```

**Then use the result to:**
1. Find the most frequent character.
2. Find all characters that appear more than once.
3. Check if two strings are anagrams of each other — same characters, same counts.

```javascript
isAnagram("listen", "silent"); // true
isAnagram("hello", "world");   // false
```

---

## Q15. Find Duplicates in an Array

**Concept:** Arrays, objects, `filter` (Days 1–3)

Write a function `findDuplicates(arr)` that returns only the values that appear more than once.

**Input:**

```javascript
findDuplicates([1, 2, 3, 2, 4, 3, 5]);
findDuplicates(["a", "b", "a", "c", "b", "b"]);
findDuplicates([1, 2, 3]);
```

**Expected output:**

```javascript
[2, 3]
["a", "b"]
[]
```

**Requirements:**
- Each duplicate value appears only **once** in the result — even if it repeats 3+ times.
- Preserve the order of first duplicate occurrence.
- Do not mutate the original array.

---

## Q16. Sort an Array of Objects by a Property

**Concept:** `sort`, objects, comparison functions (Day 1)

Write a function `sortBy(arr, key, order)` that sorts an array of objects by a given property.

**Input:**

```javascript
const students = [
  { name: "Dibyo",   marks: 88 },
  { name: "Rahul",   marks: 72 },
  { name: "Priya",   marks: 95 },
  { name: "Sneha",   marks: 72 },
  { name: "Amit",    marks: 60 },
];

sortBy(students, "marks", "asc");
sortBy(students, "marks", "desc");
sortBy(students, "name", "asc");
```

**Expected output (marks asc):**

```javascript
[
  { name: "Amit",  marks: 60 },
  { name: "Rahul", marks: 72 },
  { name: "Sneha", marks: 72 },
  { name: "Dibyo", marks: 88 },
  { name: "Priya", marks: 95 },
]
```

**Requirements:**
- `order` can be `"asc"` or `"desc"`.
- If `order` is not provided, default to `"asc"`.
- Do not mutate the original array — return a new sorted array.
- Handle both number and string properties.

---

## Q17. Rotate an Array

**Concept:** Arrays, `slice`, spread operator (Days 1–3)

Write a function `rotateLeft(arr, steps)` that rotates an array to the left by `steps` positions.
Also write `rotateRight(arr, steps)` that rotates to the right.

**Input:**

```javascript
rotateLeft([1, 2, 3, 4, 5], 2);
rotateRight([1, 2, 3, 4, 5], 2);
rotateLeft([1, 2, 3], 5);   // steps > length
```

**Expected output:**

```javascript
[3, 4, 5, 1, 2]
[4, 5, 1, 2, 3]
[2, 3, 1]       // 5 % 3 = 2 steps effective
```

**Requirements:**
- Do not mutate the original array.
- Handle `steps` greater than the array length using modulo (`%`).
- Handle `steps = 0` — return a copy of the original.
- Handle empty arrays — return `[]`.
- Do not use loops — solve using only `slice` and spread.

---

## Q18. Zip Two Arrays

**Concept:** Arrays, `map`, destructuring (Days 1–3)

Write a function `zip(arr1, arr2)` that pairs elements from two arrays by index.
Also write `unzip(pairs)` that does the reverse.

**Input:**

```javascript
zip([1, 2, 3], ["a", "b", "c"]);
zip([1, 2], ["a", "b", "c"]);     // different lengths
unzip([[1, "a"], [2, "b"], [3, "c"]]);
```

**Expected output:**

```javascript
[[1, "a"], [2, "b"], [3, "c"]]
[[1, "a"], [2, "b"]]              // stop at the shorter array
[[1, 2, 3], ["a", "b", "c"]]
```

**Requirements:**
- `zip` stops at the **shorter** array's length.
- `unzip` takes an array of pairs and returns two separate arrays.
- Do not mutate either input array.
- Handle empty arrays — return `[]`.

---

## Q19. Student Report Generator

**Concept:** `map`, `filter`, `reduce`, objects, destructuring (Days 1–3)

You are given an array of student objects. Use only `map`, `filter`, and `reduce` to answer all five questions below — no `for` loops, no `forEach`.

```javascript
const students = [
  { name: "Dibyo",   marks: 88, subject: "Maths"   },
  { name: "Rahul",   marks: 45, subject: "Science"  },
  { name: "Priya",   marks: 95, subject: "Maths"    },
  { name: "Sneha",   marks: 72, subject: "English"  },
  { name: "Amit",    marks: 38, subject: "Science"  },
  { name: "Anjali",  marks: 60, subject: "English"  },
  { name: "Dev",     marks: 55, subject: "Maths"    },
];
```

Answer each of these using the array above:

```javascript
// 1. Names of all students who scored above 60
// Expected: ["Dibyo", "Priya", "Sneha", "Anjali"]

// 2. Average marks of all students
// Expected: 64.71...

// 3. The highest scorer (full object)
// Expected: { name: "Priya", marks: 95, subject: "Maths" }

// 4. Total marks scored by Maths students only
// Expected: 88 + 95 + 55 = 238

// 5. List of all students as formatted strings
// Expected: ["Dibyo: 88 (Maths)", "Rahul: 45 (Science)", ...]
```

**Requirements:**
- Solve each point with a **single chained expression** using `map`/`filter`/`reduce`.
- Do not use `for`, `while`, or `forEach`.
- Do not mutate the original `students` array.

---

## Q20. Simple Async/Await Practice

**Concept:** `async`/`await`, Promises, `try/catch`, `setTimeout` (Day 5)

**Part A — Simulate an API call**

Write a function `fakeAPI(data, delay, shouldFail)` that returns a Promise:
- After `delay` ms, it resolves with `data` if `shouldFail` is `false`.
- After `delay` ms, it rejects with `new Error("API Error")` if `shouldFail` is `true`.

```javascript
async function fakeAPI(data, delay, shouldFail) {
  // Your implementation
}
```

**Part B — Consume it with async/await**

Write an `async` function `loadUserData()` that:
1. Calls `fakeAPI({ name: "Dibyo", age: 22 }, 1000, false)` and logs the result.
2. Then calls `fakeAPI(null, 500, true)` — which will fail.
3. Catches the error and logs `"Something went wrong: API Error"`.
4. Logs `"Done"` at the very end, whether it succeeded or failed.

```javascript
// Expected console output:
// { name: "Dibyo", age: 22 }
// Something went wrong: API Error
// Done
```

**Part C — Run two calls in parallel**

Write `loadBothUsers()` that calls:
- `fakeAPI({ name: "User 1" }, 2000, false)`
- `fakeAPI({ name: "User 2" }, 1000, false)`

**both at the same time** (not one after the other), then logs both results.

**Requirements:**
- Use `async/await` throughout — no `.then()` or `.catch()` chaining.
- Use `try/catch/finally` for error handling in Part B.
- Use `Promise.all` in Part C to run both calls simultaneously.
- The total time for Part C should be ~2000 ms, not ~3000 ms.

---

# Recommended Practice Order

| Phase | Questions | Focus |
|-------|-----------|-------|
| 🟡 Intermediate | Q1 → Q10 | HOFs, closures, recursion, function factories, templates, parsing |
| 🟡 Intermediate | Q11 → Q20 | Arrays, strings, objects, sorting, async basics |

---

# Completion Checklist

Track each question as you finish it.

### Q1 → Q10 (Intermediate)
- [ ] Q1. Custom `forEach`, `map`, `filter`
- [ ] Q2. GroupBy using `reduce`
- [ ] Q3. Flatten array to any depth + `flattenByDepth`
- [ ] Q4. Currying function
- [ ] Q5. Deep object search
- [ ] Q6. Multiplier & Adder function factories
- [ ] Q7. Function composition (`compose` + `pipe`)
- [ ] Q8. Custom template engine
- [ ] Q9. URL query string parser
- [ ] Q10. Custom `reduce` + 5 use cases

### Q11 → Q20 (Intermediate)
- [ ] Q11. Chunk an array
- [ ] Q12. Remove duplicates
- [ ] Q13. Title case a string
- [ ] Q14. Character frequency + anagram check
- [ ] Q15. Find duplicates
- [ ] Q16. Sort array of objects by property
- [ ] Q17. Rotate an array
- [ ] Q18. Zip and unzip arrays
- [ ] Q19. Student report generator
- [ ] Q20. Async/await practice

---

# Concepts Map

| Q | Concept Practiced |
|---|-------------------|
| 1 | HOFs — callbacks, `forEach`/`map`/`filter` internals |
| 2 | `reduce` as a universal transformation tool |
| 3 | Recursion — flatten with and without depth limit |
| 4 | Currying — multi-argument → chained single-argument calls |
| 5 | Recursive search inside nested objects & arrays |
| 6 | Closures — private state, function factories |
| 7 | Functional composition — `reduce` + rest params |
| 8 | String + regex — template interpolation engine |
| 9 | String parsing — URL structure, URL decoding, duplicate keys |
| 10 | `reduce` internals — accumulator, initial value, edge cases |
| 11 | `slice` — split array into chunks |
| 12 | `filter` + `indexOf` — remove duplicates without Set |
| 13 | String methods — `split`, `map`, `join` for title case |
| 14 | Objects as frequency maps — character counting |
| 15 | Frequency map — find values appearing more than once |
| 16 | `sort` comparator — sorting objects by property |
| 17 | `slice` + spread — array rotation with modulo |
| 18 | `map` + destructuring — zip and unzip arrays |
| 19 | Chaining `map`/`filter`/`reduce` — data transformation pipeline |
| 20 | `async`/`await`, `try/catch/finally`, `Promise.all` basics |

---

# Expected Outcomes

After completing all 20 questions you should be able to:

- Write **custom higher-order array methods** without relying on built-ins.
- Use **closures** to build private state and function factories.
- Write **recursive** solutions for nested data structures.
- Understand **how `reduce` works at the core** and use it for any transformation.
- Manipulate **strings and arrays** confidently using built-in methods.
- **Sort, filter, chunk, rotate, and zip** arrays — all common interview questions.
- Use **`async/await`** to write clean asynchronous code with proper error handling.
