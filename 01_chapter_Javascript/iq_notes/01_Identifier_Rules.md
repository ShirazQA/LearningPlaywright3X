# JavaScript Identifier Rules

## What is an Identifier?

An **identifier** is the name you give to variables, functions, classes, properties, or labels in your code. It's how you refer to things.

```javascript
const myVar = 10;       // myVar is an identifier
function doWork() {}    // doWork is an identifier
class UserAccount {}    // UserAccount is an identifier
obj.someProp            // someProp is an identifier
```

---

## The Rules (Hard Constraints)

These are enforced by the JavaScript parser. Violating them throws a **SyntaxError**.

| # | Rule | Valid Example | Invalid Example |
|---|------|---------------|-----------------|
| 1 | Must start with a **letter**, `_` (underscore), or `$` (dollar sign) | `name`, `_count`, `$value` | `1name` (starts with digit) |
| 2 | After the first character, can include **letters, digits, `_`, or `$`** | `user1`, `data_2`, `item$` | `user-name` (hyphen not allowed) |
| 3 | Cannot be a **reserved keyword** | `user`, `count`, `temp` | `let`, `const`, `class`, `return` |
| 4 | Case-sensitive | `myVar` ≠ `myvar` ≠ `MYVAR` | — (they're different identifiers) |
| 5 | Unicode letters are allowed (ES5+) | `café`, `über`, `piñata`, `日本語` | — (any Unicode letter works) |

---

## The Conventions (Best Practices)

These aren't enforced by the engine but are followed across the JavaScript community.

| Convention | Rule | Example |
|------------|------|---------|
| **camelCase** | Variables & functions | `userName`, `getData`, `fetchApi` |
| **PascalCase** | Classes & constructors | `UserAccount`, `HttpClient` |
| **UPPER_SNAKE_CASE** | Constants (true constants) | `MAX_SIZE`, `API_BASE_URL` |
| `_` prefix | Private / internal (convention only) | `_privateVar`, `_internalFn` |
| `$` prefix | Often used by libraries (jQuery, etc.) | `$element`, `$scope` |
| Meaningful names | Self-documenting code | `userAge` not `x` or `a1` |

---

## Valid vs Invalid — Comparison Table

| Identifier | Valid? | Reason |
|-----------|--------|--------|
| `firstName` | ✅ | Starts with letter, letters only |
| `_private` | ✅ | Starts with underscore |
| `$root` | ✅ | Starts with dollar sign |
| `item1` | ✅ | Letter then digit |
| `camelCaseVar` | ✅ | Standard convention |
| `PascalCase` | ✅ | Valid (used for classes) |
| `UPPER_CASE` | ✅ | Valid (used for constants) |
| `café` | ✅ | Unicode letters allowed |
| `π` | ✅ | Unicode letter |
| `$` | ✅ | Valid (single dollar sign) |
| `_` | ✅ | Valid (single underscore) |
| `1stPlace` | ❌ | Starts with digit |
| `my-var` | ❌ | Hyphen not allowed |
| `first.name` | ❌ | Dot is operator, not identifier char |
| `class` | ❌ | Reserved keyword |
| `return` | ❌ | Reserved keyword |
| `void` | ❌ | Reserved keyword |
| `let` | ❌ | Reserved keyword (strict mode) |
| `true` | ❌ | Literal keyword (reserved) |
| `null` | ❌ | Literal keyword (reserved) |
| `user name` | ❌ | Space not allowed |
| `💥` | ❌ | Emoji is not a valid identifier start (not a Unicode letter per JS spec) |

---

## Unicode Identifier Support

JavaScript allows Unicode letters as per the Unicode standard (categories Lu, Ll, Lt, Lm, Lo, Nl). This means many scripts work natively.

| Script | Example |
|--------|---------|
| Latin (accents) | `café`, `piñata`, `über`, `français` |
| Greek | `α`, `β`, `λόγος` |
| Cyrillic | `переменная`, `функция` |
| CJK | `变量`, `関数`, `변수` |
| Arabic | `متغير` |
| Devanagari | `चर` |

```javascript
// All valid JavaScript
const café = 'coffee';
const 変数 = 'variable';
const переменная = 42;
const 变量 = 'Hello';
```

---

## Reserved Keywords (Cannot Use as Identifiers)

These are divided into categories (see the full `02_Keyword.md` file for details):

**Keywords you CANNOT use:**
`await`, `break`, `case`, `catch`, `class`, `const`, `continue`, `debugger`, `default`, `delete`, `do`, `else`, `export`, `extends`, `false`, `finally`, `for`, `function`, `if`, `import`, `in`, `instanceof`, `new`, `null`, `return`, `super`, `switch`, `this`, `throw`, `true`, `try`, `typeof`, `var`, `void`, `while`, `with`, `yield`

**Reserved for future (strict mode):**
`implements`, `interface`, `let`, `package`, `private`, `protected`, `public`, `static`

---

## TL;DR

- Identifiers **must** start with a letter, `_`, or `$` — digits only after the first char.
- No hyphens, spaces, or special symbols (except `_` and `$`).
- **Case-sensitive**: `Name`, `name`, and `NAME` are three different identifiers.
- **Cannot use reserved keywords** (`let`, `class`, `return`, etc.) as names.
- Unicode letters (Latin accents, Greek, Cyrillic, CJK, etc.) are allowed.
- **Convention**: `camelCase` for variables/functions, `PascalCase` for classes, `UPPER_SNAKE` for constants.
