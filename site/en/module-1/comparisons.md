# 1.7 Comparisons and logical operators

**Goal:** ask yes-or-no questions in code, and combine them.

## Comparisons

A comparison is an expression whose value is a boolean, `true` or `false`:

| Operator | Meaning | Example | Value |
| --- | --- | --- | --- |
| `===` | is equal to | `5 === 5` | `true` |
| `!==` | is not equal to | `5 !== 5` | `false` |
| `<` | is less than | `3 < 5` | `true` |
| `>` | is greater than | `3 > 5` | `false` |
| `<=` | is less than or equal to | `5 <= 5` | `true` |
| `>=` | is greater than or equal to | `4 >= 5` | `false` |

These signs are called [comparison operators](/en/glossary#comparison-operator). You can store the result like any other value:

```js
const age = 17;
const isAdult = age >= 18;

console.log(isAdult);
console.log(age === 17);
```

```text
false
true
```

Comparisons come after arithmetic, so `price * 2 > 20` works without brackets.

### One, two or three equals signs

- `=` **stores** a value: `age = 17`.
- `===` **asks a question**: `age === 17`.
- `==` asks a question too, but it converts types first, by rules that hardly anyone remembers. Do not use it. The same goes for `!=`.

`===` never converts. Values of different types are never equal:

```js
console.log(20 === "20");
console.log(20 === Number("20"));
```

```text
false
true
```

So if a comparison with an answer from `ask` is always `false`, ask yourself whether you forgot `Number`.

### Comparing strings

Strings are equal only if every character is the same, including capital letters and spaces:

```js
console.log("yes" === "yes");
console.log("yes" === "Yes");
console.log("yes" === "yes ");
```

```text
true
false
false
```

`<` and `>` compare strings character by character, similar to the order in a dictionary. For digits that gives strange results:

```js
console.log("10" < "9");
console.log(10 < 9);
```

```text
true
false
```

The string `"10"` comes first because the character `1` comes before `9`. This is one more reason to convert at once.

### NaN is not equal to anything

```js
console.log(NaN === NaN);
```

```text
false
```

This is why lesson 1.6 used `Number.isNaN(...)`.

## Logical operators

Often one question is not enough. A [logical operator](/en/glossary#logical-operator) combines booleans:

| Operator | Name | `true` when |
| --- | --- | --- |
| `a && b` | and | **both** are true |
| `a \|\| b` | or | **at least one** is true |
| `!a` | not | `a` is false |

```js
const age = 25;
const hasTicket = true;
const isGuest = false;

console.log(age >= 18 && hasTicket);
console.log(hasTicket || isGuest);
console.log(!hasTicket);
```

```text
true
true
false
```

Here are all the cases:

| `a` | `b` | `a && b` | `a \|\| b` |
| --- | --- | --- | --- |
| true | true | true | true |
| true | false | false | true |
| false | true | false | true |
| false | false | false | false |

In everyday language, "tea or coffee?" usually means one of them. In JavaScript, `||` is also `true` when both are.

### Is it between two values?

In mathematics you write 4 ≤ age ≤ 15. In JavaScript you need two comparisons:

```js
const age = 30;

console.log(age >= 4 && age <= 15);
console.log(4 <= age <= 15);
```

```text
false
true
```

The second version gives no error message, but the answer is wrong. Node works from left to right: `4 <= age` is `true`, and then it compares `true <= 15`. For that it
turns `true` into the number 1, and 1 is less than 15. The result is `true` for every age.

### Each side has to be a full question

"The day is Saturday or Sunday" has to be written like this:

```js
const day = "mon";
console.log(day === "sat" || day === "sun");
```

```text
false
```

`day === "sat" || "sun"` looks shorter, but it does not ask what you mean. The next lesson shows what happens then.

### Order

1. `!`
2. arithmetic
3. comparisons
4. `&&`
5. `||`

`&&` comes before `||`, just as `*` comes before `+`. When you use both, add brackets, even where you do not need them. Compare:

```js
const isMember = true;
const age = 15;
const hasTicket = false;

console.log((isMember || age >= 18) && hasTicket);
console.log(isMember || (age >= 18 && hasTicket));
```

```text
false
true
```

The same words in the same order, but two different rules.

## Example: from a rule to an expression

> Delivery is free if the order costs at least 50, or if the customer is a member and the order costs at least 20.

Give each part a name first, then put them together:

```js
import { ask } from "../../helpers/ask.js";

const order = Number(ask("Price of the order: "));
const isMember = ask("Are you a member (yes/no)? ") === "yes";

const isLargeOrder = order >= 50;
const isMemberOrder = isMember && order >= 20;

console.log("Free delivery:", isLargeOrder || isMemberOrder);
```

```text
Price of the order: 30
Are you a member (yes/no)? yes
Free delivery: true
```

The second question shows a useful pattern: the comparison turns the text `yes` into a boolean straight away.

Which answers would you try, to be sure that the rule is right? The interesting ones are **at the edges**: 50 and 49, 20 and 19. Mistakes such as `>` instead of
`>=` show only there. Such a value at the edge of a rule is a [boundary value](/en/glossary#boundary-value).

## Exercises

Use `module-1/practice` for the first four.

1. **Predict.** `a` is 5 and `b` is 10. What are the values?

   ```js
   const a = 5;
   const b = 10;

   console.log(a > 5);
   console.log(a >= 5 && b < 10);
   console.log(a >= 5 || b < 10);
   console.log(!(a === b));
   console.log(a * 2 === b);
   console.log("5" === a);
   ```

2. **Run.** Try it in a file `compare.js`.

   ::: details Answer
   `false`, `false`, `true`, `true`, `true`, `false`.
   :::

3. **Fix.** The program should print `true` for temperatures from 18 to 24, including both. Correct it, and test it with 17, 18, 24 and 25.

   ```js
   import { ask } from "../../helpers/ask.js";

   const temperature = Number(ask("Temperature: "));
   console.log("Comfortable:", temperature > 18 || temperature < 24);
   ```

   ::: details Answer
   `temperature >= 18 && temperature <= 24`. With `||` the answer is `true` for every number, because every number is above 18 or below 24.
   :::

4. **Write.** Write an expression for each sentence. Create the variables you need, and test each expression with values for which it is true and
   values for which it is false.
   - The number `n` is even.
   - The name is not empty.
   - The hour is before 8 or after 20.

   ::: details Answer
   `n % 2 === 0`, `name !== ""` and `hour < 8 || hour > 20`.
   :::

5. **Modify:** `module-1/can-ride`
6. **Write:** `module-1/leap-year`
