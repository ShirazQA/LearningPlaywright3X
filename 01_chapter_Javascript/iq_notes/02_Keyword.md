# JavaScript Keywords

## What is a Keyword?

A **keyword** is a reserved word in JavaScript that has a special meaning to the language. You **cannot** use keywords as identifiers (variable names, function names, or labels) because they are part of the language syntax.

---

## All JavaScript Keywords — Categorized Comparison

### 1. Declaration Keywords (Creating variables/functions)

| Keyword | Purpose | Scope | Can Reassign? | Can Redeclare? | Hoisted? |
|---------|---------|-------|---------------|----------------|----------|
| `var` | Declares a variable | Function-scoped | ✅ Yes | ✅ Yes | ✅ (initialized `undefined`) |
| `let` | Declares a variable | Block-scoped `{}` | ✅ Yes | ❌ No (same scope) | ✅ (Temporal Dead Zone) |
| `const` | Declares a constant | Block-scoped `{}` | ❌ No | ❌ No | ✅ (Temporal Dead Zone) |
| `function` | Declares a function | Function-scoped | ✅ (if var) | ✅ (overwrites) | ✅ (fully hoisted) |
| `class` | Declares a class | Block-scoped | ❌ No | ❌ No | ❌ No |
| `import` | Imports modules | Module-scoped | ❌ No | ❌ No | ✅ (static) |
| `export` | Exports modules | Module-scoped | — | — | ✅ (static) |

### 2. Control Flow Keywords (Branching & Loops)

| Keyword | Purpose | What It Does |
|---------|---------|--------------|
| `if` | Conditional branch | Executes block if condition is truthy |
| `else` | Alternate branch | Executes block if `if` condition is falsy |
| `switch` | Multi-way branch | Evaluates expression and matches `case` labels |
| `case` | Label inside `switch` | Matches a specific value |
| `default` | Fallback in `switch` | Executes when no `case` matches |
| `for` | Loop with counter | Runs block a fixed number of times |
| `while` | Loop with condition | Runs block while condition is truthy |
| `do` | Loop with post-condition | Runs block once, then while condition is truthy |
| `break` | Exit loop/switch | Immediately exits the current loop/switch |
| `continue` | Skip iteration | Skips rest of current iteration, moves to next |
| `return` | Exit function | Returns a value from a function (or `undefined`) |

### 3. Object & Class Keywords (OOP)

| Keyword | Purpose | Used With |
|---------|---------|-----------|
| `new` | Creates an instance | Constructor functions / classes |
| `this` | Current execution context | Methods, constructors, event handlers |
| `super` | Parent class reference | `super()`, `super.method()` |
| `extends` | Inheritance | Class declarations/expressions |
| `static` | Static members | Methods/properties on class itself (not instances) |
| `get` | Getter | Accessor property (`get prop()`) |
| `set` | Setter | Accessor property (`set prop()`) |
| `instanceof` | Type check operator | Checks if object is instance of constructor/class |
| `typeof` | Type check operator | Returns string of primitive/object type |

### 4. Error Handling Keywords

| Keyword | Purpose | Execution Flow |
|---------|---------|----------------|
| `try` | Attempt risky code | Wraps code that may throw |
| `catch` | Handle errors | Runs if `try` block throws |
| `finally` | Cleanup block | Always runs (even if `try` returns or throws) |
| `throw` | Signal an error | Manually throws an exception |

### 5. Module Keywords (ES Modules)

| Keyword | Purpose | Example |
|---------|---------|---------|
| `import` | Bring in exports | `import fs from 'fs'` |
| `from` | Specify module path | Used with `import` |
| `export` | Expose values | `export const x = 5` |
| `default` | Default export | `export default class {}` |
| `as` | Rename imports/exports | `import { x as y }` |

### 6. Async & Iteration Keywords

| Keyword | Purpose | What It Enables |
|---------|---------|-----------------|
| `async` | Declare async function | Returns a Promise |
| `await` | Wait for Promise | Pauses async function (only inside `async`) |
| `yield` | Pause generator | Returns value from generator (`function*`) |
| `of` | Iterate values | `for (const x of iterable)` |
| `in` | Iterate keys / check property | `for (const key in obj)` / `'key' in obj` |

### 7. Debugging & Special Keywords

| Keyword | Purpose | Notes |
|---------|---------|-------|
| `debugger` | Breakpoint | Pauses execution if dev tools open |
| `void` | Evaluate to `undefined` | `void expression` → `undefined` |
| `delete` | Remove property | `delete obj.prop` (only works on object properties) |

### 8. Literal Keywords (Reserved Values)

| Keyword | What It Represents | typeof Result |
|---------|--------------------|--------------|
| `true` | Boolean true | `"boolean"` |
| `false` | Boolean false | `"boolean"` |
| `null` | Intentional absence of value | `"object"` (historical bug) |
| `undefined` | Uninitialized/missing value | `"undefined"` |

### 9. Reserved for Future Use (Strict Mode)

These are reserved for potential future features and cannot be used as identifiers in strict mode.

| Keyword | Notes |
|---------|-------|
| `implements` | Reserved |
| `interface` | Reserved |
| `let` | Reserved in strict mode as identifier |
| `package` | Reserved |
| `private` | Reserved |
| `protected` | Reserved |
| `public` | Reserved |
| `static` | Reserved in strict mode as identifier |
| `yield` | Reserved in strict mode as identifier |

---

## Visual Flow: How Keywords Shape Code

```
                    ┌─────────────────────────────┐
                    │     Source Code (.js)        │
                    │  (keywords == grammar rules) │
                    └──────────────┬──────────────┘
                                   │
                                   ▼
                    ┌─────────────────────────────┐
                    │     Lexical Analysis         │
                    │  Recognizes keywords as      │
                    │  tokens (e.g., TOKEN_IF)     │
                    └──────────────┬──────────────┘
                                   │
                                   ▼
                    ┌─────────────────────────────┐
                    │     Parser (AST)             │
                    │  Keywords define structure:  │
                    │  IfStatement, ForStatement   │
                    └──────────────┬──────────────┘
                                   │
                                   ▼
                    ┌─────────────────────────────┐
                    │     Execution (V8 Engine)    │
                    │  Mirrors, compiles, runs     │
                    │  based on keyword semantics  │
                    └─────────────────────────────┘
```

---

## Code Example Walkthrough

```javascript
// 1. Declaration Keywords
var a = 1;          // var: function-scoped
let b = 2;          // let: block-scoped, can reassign
const c = 3;        // const: block-scoped, cannot reassign
function add(x, y) { return x + y; }  // function, return
class Animal {}     // class declaration

// 2. Control Flow Keywords
if (a > 0) {        // if
  console.log('positive');
} else {            // else
  console.log('non-positive');
}

for (let i = 0; i < 3; i++) {  // for, let
  if (i === 1) continue;       // if, continue
  console.log(i);              // → 0, 2
}

while (false) {     // while
  // never runs
}

do {                // do
  console.log('runs once');
} while (false);

// 3. switch
switch (a) {        // switch
  case 1:           // case
    console.log('one');
    break;          // break
  default:          // default
    console.log('other');
}

// 4. Error Handling
try {               // try
  throw new Error('oops');  // throw
} catch (e) {       // catch
  console.log(e.message);
} finally {         // finally
  console.log('cleanup');
}

// 5. Object / OOP
class Dog extends Animal {     // extends
  static species = 'Canine';   // static
  constructor(name) {
    super();                   // super
    this.name = name;          // this
  }
  get upperName() {            // get
    return this.name.toUpperCase();
  }
  set upperName(val) {         // set
    this.name = val.toLowerCase();
  }
}

console.log(new Dog('Rex') instanceof Dog);  // new, instanceof → true
console.log(typeof Dog);                     // typeof → "function"

// 6. Async
async function fetchData() {   // async
  const data = await getData(); // await
  return data;
}

// 7. Generators
function* gen() {              // * (generator)
  yield 1;                     // yield
  yield 2;
}

// 8. Modules
// import fs from 'fs';        // import, from
// export const x = 5;         // export

// 9. Debugger
debugger;                      // pauses execution

// 10. delete / void
const obj = { key: 'val' };
delete obj.key;                // delete property
const result = void 0;         // void → undefined

// 11. Literal keywords
const t = true;                // true
const f = false;               // false
const n = null;                // null
const u = undefined;           // undefined

// 12. in / of
for (const key in obj);        // in: keys
for (const val of [1,2,3]);    // of: values
console.log('key' in obj);     // in: property check
```

---

## TL;DR

- **Keywords** are reserved words that form the grammar of JavaScript — you cannot use them as variable names.
- They fall into **9 categories**: Declaration, Control Flow, OOP, Error Handling, Modules, Async/Iteration, Debugging, Literals, and Reserved.
- `const`/`let` are block-scoped; `var` is function-scoped.
- `async`/`await` handle Promises; `yield` works with generators.
- `import`/`export` power ES Modules.
- `true`, `false`, `null`, `undefined` are literal keywords representing fixed values.
- Using a keyword as an identifier throws a **SyntaxError** (or fails silently for a few like `undefined` which isn't technically reserved in older specs, but never do it).
