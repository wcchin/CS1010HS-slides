slide_title: CS1010HS Lesson 02 — Representation, operations and strings
aspect_ratio: 16:9
add_sidebar: true
add_searchbar: true

class: center, middle, inverse

# Representation, operations and strings
------
Dr. Benny Chin .mono.smaller.blue[[wcchin@nus.edu.sg]]

.smaller.bold[GIX · Department of Geography]

.headnote.smaller[CS1010HS · Programming Methodology]

.footnote.smaller[AY26/27 S2 · Lesson 02 · National University of Singapore]

---


progress: Goals

# What will you be able to do?

- Explain why representation affects what we can understand and compute.
- Choose suitable types to represent values.
- Predict the results of arithmetic and string operations.
- Apply type conversion and operator precedence.
- Extract and combine parts of a string.
- Test and debug a program that processes a fixed-width code.

---


progress: CodingBase

# CodingBase materials for Week 2

- [Computational thinking](https://wcchin.github.io/coding-base/computational-thinking) (framework recap)
- [Values and literals](https://wcchin.github.io/coding-base/values-and-literals)
- [Strings](https://wcchin.github.io/coding-base/strings)
- [Arithmetic operations](https://wcchin.github.io/coding-base/arithmetic-operations)
- [Type conversion](https://wcchin.github.io/coding-base/type-conversion)
- [Indexing](https://wcchin.github.io/coding-base/indexing)

---


section: start
class: center, middle, inverse

# How is data stored?
------
**Part 1**

---


progress: Recall

# What did the program remember?

```python
cups = 3
cost = cups * 120
cups = 4
print(cost)
```

---


progress: Framework

# Data and process

.split-50[
.column[
**Data**

- .bold[Internal representation]
- .bold[External representation]
]
.column[
**Process**

- .bold[Operations]
- Control flow
]
]

Today we focus on representing data and operating on it. We also consider how to exchange data and present results.

---


progress: Representation

# Inside and outside a program

.split-50[
.column[
**Internal representation**

```python
cost = 150
```

An integer in cents supports calculations.
]
.column[
**External representation**

```text
Cost: $1.50
```

A receipt is readable by people.

```text
cost_cents
150
```

A data file can be processed by another program.
]
]

---


# From reality to data

A student's journey takes 27 minutes.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 142" width="100%" role="img" aria-label="A measured journey becomes a Python integer and then a labelled result." style="display:block;max-width:700px;margin:12px auto;color:inherit;font-family:inherit"><rect x="4" y="20" width="186" height="98" rx="10" fill="#e8edfa" stroke="#5978b8" stroke-width="1.5"/><rect x="227" y="20" width="186" height="98" rx="10" fill="#dceee8" stroke="#408473" stroke-width="1.5"/><rect x="450" y="20" width="186" height="98" rx="10" fill="#f9ecd9" stroke="#c48c39" stroke-width="1.5"/><text x="97" y="49" font-size="18" text-anchor="middle" fill="#354569" font-weight="700">Observation</text><text x="97" y="83" font-size="24" text-anchor="middle" fill="#354569" font-weight="700">27 minutes</text><path d="M195 70 L221 70" stroke="currentColor" stroke-width="2" fill="none"/><path d="M213 65 L221 70 L213 75" stroke="currentColor" stroke-width="2" fill="none"/><text x="320" y="49" font-size="18" text-anchor="middle" fill="#245d51" font-weight="700">Internal data</text><text x="320" y="83" font-size="28" text-anchor="middle" fill="#245d51" font-weight="700">27</text><path d="M418 70 L444 70" stroke="currentColor" stroke-width="2" fill="none"/><path d="M436 65 L444 70 L436 75" stroke="currentColor" stroke-width="2" fill="none"/><text x="543" y="49" font-size="18" text-anchor="middle" fill="#815421" font-weight="700">External output</text><text x="543" y="83" font-size="24" text-anchor="middle" fill="#815421" font-weight="700">27 min</text></svg>

We select what to measure, how to store it, and how to communicate it.

---


progress: Representation

# How do we represent the real world?

Suppose we are studying how students travel to campus.

| Information | Python value | Meaning |
|---|---|---|
| Student code | `"007"` | Identifier |
| Travel mode | `"Bus"` | Category |
| Travel time (minutes) | `25` | Duration |
| Travel cost (cents) | `150` | Amount |

.callout[Which values can we meaningfully add or average?]

---


progress: External representation

# Same data, different views

Three hypothetical students' travel times:

<div class="grid-2" style="align-items:start"><div><strong>Table</strong><table style="width:100%;margin-top:0.5em"><thead><tr><th>Student</th><th style="text-align:right">Minutes</th></tr></thead><tbody><tr><td>A</td><td style="text-align:right">15</td></tr><tr><td>B</td><td style="text-align:right">25</td></tr><tr><td>C</td><td style="text-align:right">35</td></tr></tbody></table></div><div><strong>Bar chart</strong><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 218" width="100%" role="img" aria-label="Horizontal bar chart of travel times: A, 15 minutes; B, 25 minutes; C, 35 minutes." style="display:block;margin:0.5em 0 0;color:inherit;font-family:inherit"><g stroke="#a9b4c7" stroke-width="1" stroke-dasharray="3 4"><path d="M105 16V166 M165 16V166 M225 16V166 M285 16V166"/></g><path d="M45 16 V166 H285" fill="none" stroke="currentColor" stroke-width="1.5"/><g fill="#5978b8"><rect x="45" y="27" width="90" height="28" rx="3"/><rect x="45" y="77" width="150" height="28" rx="3"/><rect x="45" y="127" width="210" height="28" rx="3"/></g><g fill="currentColor" font-size="18" font-weight="600"><text x="31" y="47" text-anchor="end">A</text><text x="31" y="97" text-anchor="end">B</text><text x="31" y="147" text-anchor="end">C</text><text x="142" y="47">15</text><text x="202" y="97">25</text><text x="262" y="147">35</text></g><g fill="currentColor" font-size="15" text-anchor="middle"><text x="45" y="184">0</text><text x="105" y="184">10</text><text x="165" y="184">20</text><text x="225" y="184">30</text><text x="285" y="184">40</text><text x="165" y="207" font-size="18">Minutes</text></g></svg></div></div>

.callout[Which view helps us find exact values? Which helps us compare durations at a glance?]

---


progress: Representation

# Why does representation matter?

- **Meaning:** Does a value represent a quantity or an identifier?
- **Information:** What details must we preserve?
- **Operations:** What calculations or comparisons make sense?
- **Use:** How can we present or exchange the result for interpretation or further analysis?

.callout[Our choices influence the questions we can answer.]

---


# Can representation lose information?

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 230" width="100%" role="img" aria-label="The same observed duration, 27 minutes, can be represented as an exact duration or a category." style="display:block;max-width:700px;margin:12px auto;color:inherit;font-family:inherit"><rect x="233" y="3" width="174" height="48" rx="10" fill="#e8edfa" stroke="#5978b8" stroke-width="1.5"/><text x="320" y="34" font-size="23" text-anchor="middle" fill="#354569" font-weight="700">27 minutes</text><path d="M320 51 V74 H155 V96 M320 74 H485 V96" fill="none" stroke="currentColor" stroke-width="2"/><path d="M150 88 L155 96 L160 88 M480 88 L485 96 L490 88" fill="none" stroke="currentColor" stroke-width="2"/><rect x="8" y="98" width="294" height="92" rx="10" fill="#dceee8" stroke="#408473" stroke-width="1.5"/><rect x="338" y="98" width="294" height="92" rx="10" fill="#f9ecd9" stroke="#c48c39" stroke-width="1.5"/><text x="155" y="126" font-size="20" text-anchor="middle" fill="#245d51" font-weight="700">Exact duration</text><text x="155" y="163" font-size="30" text-anchor="middle" fill="#245d51" font-weight="700">27</text><text x="485" y="126" font-size="20" text-anchor="middle" fill="#815421" font-weight="700">Category</text><text x="485" y="163" font-size="26" text-anchor="middle" fill="#815421" font-weight="700">Under 30 min</text><text x="155" y="218" font-size="18" text-anchor="middle" fill="currentColor" font-weight="400">Calculate an average</text><text x="485" y="218" font-size="18" text-anchor="middle" fill="currentColor" font-weight="400">Count by category</text></svg>

.callout[We can derive the category from the duration, but not recover the exact duration from the category.]

---


# Choosing an appropriate representation

Research question: **Do bus users spend longer travelling to campus than walkers?**

| Field | What should we record? |
|---|---|
| Student identifier | Code, preserving leading zeros |
| Travel mode | A category |
| Travel time | A duration with a consistent unit |

.callout[If we only recorded whether each journey took under 30 minutes (<30 vs. ≥30), what information would we lose, and what questions could we still answer?]

---


progress: Predictions

# Three predictions

```python
print("03" + "2")
print(int("03") + 2)
print("03"[0])
```

---


progress: Live coding

# Run the three predictions

Check your predictions. Change the strings and explain why the results differ.

<iframe class="python-demo" title="Run the three predictions" src="https://wcchin.github.io/coding-base/practice/index.html?code=print%28%2203%22%20%2B%20%222%22%29%0Aprint%28int%28%2203%22%29%20%2B%202%29%0Aprint%28%2203%22%5B0%5D%29" referrerpolicy="no-referrer"></iframe>

[Open separately](https://wcchin.github.io/coding-base/practice/index.html?code=print%28%2203%22%20%2B%20%222%22%29%0Aprint%28int%28%2203%22%29%20%2B%202%29%0Aprint%28%2203%22%5B0%5D%29) · Click outside the editor to resume slide navigation.

---


progress: Order details

# What does each field mean?

Order **007**, three cups, **120 cents** each.

A café prints order 007 as 7. Does that matter?

- Which field must keep its width?
- Which fields can we multiply?
- What belongs on the receipt?

---


progress: Values & types

# Data, values and types

```python
order = "007"
cups = 3
price = 120
```

- **Value** — the data itself, such as `"007"` or `3`.
- **Type** — what kind of value it is and what operations are supported.
- **Name** — refers to a value, such as `order`.

---


progress: Values & types

# A literal writes a value in code

```python
order = "007"
cups = 3
price = 120
rate = 1.5
```

The name on the left refers to the value produced on the right. The value has a type.

---


# Common data types

| Python type | Example | Represents |
|---|---|---|
| `int` | `120` | Whole number |
| `float` | `1.5` | Floating-point number |
| `str` | `"007"` | Text |
| `bool` | `True` | True or false |

Which type preserves the three characters in an order code?

---


# How precise is our representation?

<div class="grid-2"><div class="card"><strong>Distance</strong><p>1.274 km</p><p>Rounded to 1 decimal place: 1.3 km</p></div><div class="card"><strong>Money</strong><p>$1.50</p><p>Stored as 150 cents (an integer).</p></div></div>

- Choose a consistent unit and suitable precision.
- Rounding a measurement can lose information.

---


# Can computers represent decimals exactly?

```python
print(0.1 + 0.2)
print(0.3)
```

Many decimal fractions cannot be represented exactly as binary floating-point numbers.

.callout[For amounts in whole cents, integer arithmetic avoids this source of approximation.]

---


progress: Live coding

# Experiment with numerical precision

Predict the results for dollars, cents and the rounded display.

<iframe class="python-demo" title="Experiment with numerical precision" src="https://wcchin.github.io/coding-base/practice/index.html?code=print%280.1%20%2B%200.2%29%0Aprint%2810%20%2B%2020%29%0Aprint%28round%280.1%20%2B%200.2%2C%202%29%29%0A%0A%23%20Try%200.2%20%2B%200.4" referrerpolicy="no-referrer"></iframe>

[Open separately](https://wcchin.github.io/coding-base/practice/index.html?code=print%280.1%20%2B%200.2%29%0Aprint%2810%20%2B%2020%29%0Aprint%28round%280.1%20%2B%200.2%2C%202%29%29%0A%0A%23%20Try%200.2%20%2B%200.4)

---


progress: Conversion

# Same symbol, different operation

```python
print("3" + "2")
print(3 + 2)
print("3" * 2)
print(3 * 2)
```

What would happen with `"3" + 2`?

---


progress: Live coding

# Experiment with types and operators

Compare the four results. Then try adding a string and an integer.

<iframe class="python-demo" title="Experiment with types and operators" src="https://wcchin.github.io/coding-base/practice/index.html?code=print%28%223%22%20%2B%20%222%22%29%0Aprint%283%20%2B%202%29%0Aprint%28%223%22%20%2A%202%29%0Aprint%283%20%2A%202%29%0A%0A%23%20Try%20removing%20the%20comment%20marker%3A%0A%23%20print%28%223%22%20%2B%202%29" referrerpolicy="no-referrer"></iframe>

[Open separately](https://wcchin.github.io/coding-base/practice/index.html?code=print%28%223%22%20%2B%20%222%22%29%0Aprint%283%20%2B%202%29%0Aprint%28%223%22%20%2A%202%29%0Aprint%283%20%2A%202%29%0A%0A%23%20Try%20removing%20the%20comment%20marker%3A%0A%23%20print%28%223%22%20%2B%202%29) · Click outside the editor to resume slide navigation.

---


# Where should conversion happen?

```python
order = input("Order code? ")
raw = input("Cups? ")
cups = int(raw)
print(order, cups * 120)
```

Try 007 and 03. Which information disappears?

---


progress: Live coding

# Preserve the code, convert the quantity

The two strings simulate input. Try different three-character order codes and cup counts.

<iframe class="python-demo" title="Preserve the code, convert the quantity" src="https://wcchin.github.io/coding-base/practice/index.html?code=%23%20Simulated%20input%20text%0Aorder%20%3D%20%22007%22%0Araw%20%3D%20%2203%22%0Acups%20%3D%20int%28raw%29%0Aprint%28order%2C%20cups%20%2A%20120%29" referrerpolicy="no-referrer"></iframe>

[Open separately](https://wcchin.github.io/coding-base/practice/index.html?code=%23%20Simulated%20input%20text%0Aorder%20%3D%20%22007%22%0Araw%20%3D%20%2203%22%0Acups%20%3D%20int%28raw%29%0Aprint%28order%2C%20cups%20%2A%20120%29) · Click outside the editor to resume slide navigation.

---


section: start
class: center, middle, inverse

# How do we calculate a total?
------
**Part 2**

---


progress: Arithmetic

# Operators and operands

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 155" width="100%" role="img" aria-label="In the expression 3 times 120, 3 and 120 are operands, and the star is the operator." style="display:block;max-width:700px;margin:12px auto;color:inherit;font-family:inherit"><rect x="28" y="14" width="166" height="65" rx="10" fill="#dceee8" stroke="#408473" stroke-width="1.5"/><rect x="245" y="14" width="150" height="65" rx="10" fill="#f9ecd9" stroke="#c48c39" stroke-width="1.5"/><rect x="446" y="14" width="166" height="65" rx="10" fill="#dceee8" stroke="#408473" stroke-width="1.5"/><text x="111" y="57" font-size="32" text-anchor="middle" fill="#245d51" font-weight="700">3</text><text x="320" y="57" font-size="32" text-anchor="middle" fill="#815421" font-weight="700">*</text><text x="529" y="57" font-size="32" text-anchor="middle" fill="#245d51" font-weight="700">120</text><text x="111" y="114" font-size="21" text-anchor="middle" fill="currentColor" font-weight="400">Operand</text><text x="320" y="114" font-size="21" text-anchor="middle" fill="currentColor" font-weight="400">Operator</text><text x="529" y="114" font-size="21" text-anchor="middle" fill="currentColor" font-weight="400">Operand</text></svg>

An expression combines values using operators and produces a value.

`3 * 120` evaluates to `360`.

---


# Arithmetic operators

| Operator | Operation | Example | Result |
|---|---|---|---:|
| `+` | Add | `8 + 3` | 11 |
| `-` | Subtract | `8 - 3` | 5 |
| `*` | Multiply | `3 * 120` | 360 |
| `/` | True division | `10 / 4` | 2.5 |
| `//` | Floor division | `10 // 4` | 2 |
| `%` | Remainder | `10 % 4` | 2 |
| `**` | Power | `2 ** 3` | 8 |

---


progress: Precedence

# How does Python evaluate an expression?

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 178" width="100%" role="img" aria-label="Multiplication is evaluated before addition: 3 + 2 * 120 becomes 3 + 240 and then 243." style="display:block;max-width:700px;margin:12px auto;color:inherit;font-family:inherit"><rect x="5" y="15" width="196" height="74" rx="10" fill="#e8edfa" stroke="#5978b8" stroke-width="1.5"/><rect x="237" y="15" width="166" height="74" rx="10" fill="#dceee8" stroke="#408473" stroke-width="1.5"/><rect x="439" y="15" width="196" height="74" rx="10" fill="#f9ecd9" stroke="#c48c39" stroke-width="1.5"/><text x="103" y="61" font-size="24" text-anchor="middle" fill="#354569" font-weight="700">3 + 2 * 120</text><path d="M205 52 L232 52" stroke="currentColor" stroke-width="2" fill="none"/><path d="M224 47 L232 52 L224 57" stroke="currentColor" stroke-width="2" fill="none"/><text x="320" y="61" font-size="24" text-anchor="middle" fill="#245d51" font-weight="700">3 + 240</text><path d="M408 52 L434 52" stroke="currentColor" stroke-width="2" fill="none"/><path d="M426 47 L434 52 L426 57" stroke="currentColor" stroke-width="2" fill="none"/><text x="537" y="61" font-size="30" text-anchor="middle" fill="#815421" font-weight="700">243</text><text x="320" y="125" font-size="21" text-anchor="middle" fill="currentColor" font-weight="400">Multiply first, then add</text><text x="320" y="154" font-size="18" text-anchor="middle" fill="currentColor" font-weight="400">Parentheses change the grouping.</text></svg>

Compare with `(3 + 2) * 120`.

.callout[Parentheses make our intended grouping explicit.]

---


progress: Precedence

# Read the expression before running

Two orders contain 3 and 2 cups.

```python
print(3 + 2 * 120)
print((3 + 2) * 120)
print(2 ** 3 + 1)
```

---


progress: Live coding

# Check operator precedence

Run to check the results. Move the parentheses and predict how they change the calculation.

<iframe class="python-demo" title="Check operator precedence" src="https://wcchin.github.io/coding-base/practice/index.html?code=print%283%20%2B%202%20%2A%20120%29%0Aprint%28%283%20%2B%202%29%20%2A%20120%29%0Aprint%282%20%2A%2A%203%20%2B%201%29" referrerpolicy="no-referrer"></iframe>

[Open separately](https://wcchin.github.io/coding-base/practice/index.html?code=print%283%20%2B%202%20%2A%20120%29%0Aprint%28%283%20%2B%202%29%20%2A%20120%29%0Aprint%282%20%2A%2A%203%20%2B%201%29) · Click outside the editor to resume slide navigation.

---


progress: Full trays

# How many trays?

Ten cups, four places per tray.

```python
print(10 / 4)
print(10 // 4)
print(10 % 4)
```

Recall the whole-dollar bill split from Week 1. Check by rebuilding the original quantity.

---


# Three kinds of division

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 135" width="100%" role="img" aria-label="Ten cups fit into two full trays with four places each, and two cups left over." style="display:block;max-width:700px;margin:12px auto;color:inherit;font-family:inherit"><rect x="9" y="16" width="200" height="76" rx="10" fill="#dceee8" stroke="#408473" stroke-width="1.5"/><circle cx="38" cy="54" r="15" fill="#408473" stroke="#408473" stroke-width="2"/><circle cx="84" cy="54" r="15" fill="#408473" stroke="#408473" stroke-width="2"/><circle cx="130" cy="54" r="15" fill="#408473" stroke="#408473" stroke-width="2"/><circle cx="176" cy="54" r="15" fill="#408473" stroke="#408473" stroke-width="2"/><text x="109" y="121" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">Full tray 1</text><rect x="220" y="16" width="200" height="76" rx="10" fill="#dceee8" stroke="#408473" stroke-width="1.5"/><circle cx="249" cy="54" r="15" fill="#408473" stroke="#408473" stroke-width="2"/><circle cx="295" cy="54" r="15" fill="#408473" stroke="#408473" stroke-width="2"/><circle cx="341" cy="54" r="15" fill="#408473" stroke="#408473" stroke-width="2"/><circle cx="387" cy="54" r="15" fill="#408473" stroke="#408473" stroke-width="2"/><text x="320" y="121" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">Full tray 2</text><rect x="431" y="16" width="200" height="76" rx="10" fill="#f9ecd9" stroke="#c48c39" stroke-width="1.5"/><circle cx="460" cy="54" r="15" fill="#c48c39" stroke="#c48c39" stroke-width="2"/><circle cx="506" cy="54" r="15" fill="#c48c39" stroke="#c48c39" stroke-width="2"/><circle cx="552" cy="54" r="15" fill="none" stroke="#c48c39" stroke-width="2" stroke-dasharray="4 3"/><circle cx="598" cy="54" r="15" fill="none" stroke="#c48c39" stroke-width="2" stroke-dasharray="4 3"/><text x="531" y="121" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">2 leftover cups</text></svg>

| Expression | Result | Meaning |
|---|---:|---|
| `10 / 4` | 2.5 | Tray-capacity equivalents |
| `10 // 4` | 2 | Full trays |
| `10 % 4` | 2 | Cups left over |

---


# Reconstructing the original quantity

```python
cups = 10
capacity = 4
full = cups // capacity
left = cups % capacity
print(full * capacity + left)
```

**Original quantity = full groups × group size + remainder**

`2 * 4 + 2 = 10`

---


progress: Boundary tests

# Predict a boundary case

Write three tests for a tray of four. Include an exact fit and a case with no cups. Compare with a neighbour.

---


progress: Live coding

# Test the tray calculation

Try 0, 4, 5 and 10 cups. Check full trays, leftovers and the reconstructed quantity.

<iframe class="python-demo" title="Test the tray calculation" src="https://wcchin.github.io/coding-base/practice/index.html?code=cups%20%3D%2010%0Acapacity%20%3D%204%0Afull_trays%20%3D%20cups%20%2F%2F%20capacity%0Aleftover%20%3D%20cups%20%25%20capacity%0Aprint%28full_trays%2C%20leftover%29%0Aprint%28full_trays%20%2A%20capacity%20%2B%20leftover%29" referrerpolicy="no-referrer"></iframe>

[Open separately](https://wcchin.github.io/coding-base/practice/index.html?code=cups%20%3D%2010%0Acapacity%20%3D%204%0Afull_trays%20%3D%20cups%20%2F%2F%20capacity%0Aleftover%20%3D%20cups%20%25%20capacity%0Aprint%28full_trays%2C%20leftover%29%0Aprint%28full_trays%20%2A%20capacity%20%2B%20leftover%29) · Click outside the editor to resume slide navigation.

---


progress: Live coding

# Alternative calculations

Recall the whole-dollar bill split. Change the total and number of people.

<iframe class="python-demo" title="Alternative calculations" src="https://wcchin.github.io/coding-base/practice/index.html?code=total%20%3D%2010%0Apeople%20%3D%203%0Abase%20%3D%20total%20%2F%2F%20people%0Aextra%20%3D%20total%20%25%20people%0Aprint%28%22People%20paying%20one%20extra%20dollar%3A%22%2C%20extra%29%0Aprint%28%22People%20paying%20the%20base%20amount%3A%22%2C%20people%20-%20extra%29%0Aprint%28%22Base%20amount%3A%22%2C%20base%29" referrerpolicy="no-referrer"></iframe>

[Open separately](https://wcchin.github.io/coding-base/practice/index.html?code=total%20%3D%2010%0Apeople%20%3D%203%0Abase%20%3D%20total%20%2F%2F%20people%0Aextra%20%3D%20total%20%25%20people%0Aprint%28%22People%20paying%20one%20extra%20dollar%3A%22%2C%20extra%29%0Aprint%28%22People%20paying%20the%20base%20amount%3A%22%2C%20people%20-%20extra%29%0Aprint%28%22Base%20amount%3A%22%2C%20base%29)

---


section: start
class: center, middle, inverse

# How do we read a code?
------
**Part 3**

.headnote[A short break · Resume at 2:55 pm]

---


progress: Indexing

# What is a string?

A string is an ordered sequence of characters.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 125" width="100%" role="img" aria-label="Five characters, a, 0, 0, 7, and 3, stored in that order." style="display:block;max-width:700px;margin:12px auto;color:inherit;font-family:inherit"><rect x="95" y="42" width="80" height="65" rx="10" fill="#e8edfa" stroke="#5978b8" stroke-width="1.5"/><text x="135" y="84" font-size="33" text-anchor="middle" fill="#354569" font-weight="700">a</text><text x="135" y="30" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">0</text><rect x="185" y="42" width="80" height="65" rx="10" fill="#e8edfa" stroke="#5978b8" stroke-width="1.5"/><text x="225" y="84" font-size="33" text-anchor="middle" fill="#354569" font-weight="700">0</text><text x="225" y="30" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">1</text><rect x="275" y="42" width="80" height="65" rx="10" fill="#e8edfa" stroke="#5978b8" stroke-width="1.5"/><text x="315" y="84" font-size="33" text-anchor="middle" fill="#354569" font-weight="700">0</text><text x="315" y="30" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">2</text><rect x="365" y="42" width="80" height="65" rx="10" fill="#e8edfa" stroke="#5978b8" stroke-width="1.5"/><text x="405" y="84" font-size="33" text-anchor="middle" fill="#354569" font-weight="700">7</text><text x="405" y="30" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">3</text><rect x="455" y="42" width="80" height="65" rx="10" fill="#e8edfa" stroke="#5978b8" stroke-width="1.5"/><text x="495" y="84" font-size="33" text-anchor="middle" fill="#354569" font-weight="700">3</text><text x="495" y="30" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">4</text></svg>

- Each character has a position (index).
- Digits in a string are still characters.
- A string can contain letters, digits, spaces and symbols.

---


progress: Indexing

# One string, three fields

```text
character   a  0  0  7  3
index       0  1  2  3  4
```

One counter letter, three order digits, one cup digit.

```python
code = "a0073"
print(len(code), code[0], code[4])
```

---


# Indexing and negative indexing

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 152" width="100%" role="img" aria-label="The string a0073 has positive indices 0 to 4 and negative indices minus 5 to minus 1." style="display:block;max-width:700px;margin:12px auto;color:inherit;font-family:inherit"><rect x="95" y="42" width="80" height="65" rx="10" fill="#e8edfa" stroke="#5978b8" stroke-width="1.5"/><text x="135" y="84" font-size="33" text-anchor="middle" fill="#354569" font-weight="700">a</text><text x="135" y="30" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">0</text><text x="135" y="140" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">-5</text><rect x="185" y="42" width="80" height="65" rx="10" fill="#e8edfa" stroke="#5978b8" stroke-width="1.5"/><text x="225" y="84" font-size="33" text-anchor="middle" fill="#354569" font-weight="700">0</text><text x="225" y="30" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">1</text><text x="225" y="140" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">-4</text><rect x="275" y="42" width="80" height="65" rx="10" fill="#e8edfa" stroke="#5978b8" stroke-width="1.5"/><text x="315" y="84" font-size="33" text-anchor="middle" fill="#354569" font-weight="700">0</text><text x="315" y="30" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">2</text><text x="315" y="140" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">-3</text><rect x="365" y="42" width="80" height="65" rx="10" fill="#e8edfa" stroke="#5978b8" stroke-width="1.5"/><text x="405" y="84" font-size="33" text-anchor="middle" fill="#354569" font-weight="700">7</text><text x="405" y="30" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">3</text><text x="405" y="140" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">-2</text><rect x="455" y="42" width="80" height="65" rx="10" fill="#e8edfa" stroke="#5978b8" stroke-width="1.5"/><text x="495" y="84" font-size="33" text-anchor="middle" fill="#354569" font-weight="700">3</text><text x="495" y="30" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">4</text><text x="495" y="140" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">-1</text><text x="76" y="30" font-size="17" text-anchor="end" fill="currentColor" font-weight="700">Index</text><text x="76" y="140" font-size="17" text-anchor="end" fill="currentColor" font-weight="700">Negative</text></svg>

```python
code = "a0073"
print(code[0], code[-1])
print(code[1], code[-4])
```

---


# Understanding slice boundaries

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 178" width="100%" role="img" aria-label="Slice 1 colon 4 selects characters at indices 1, 2 and 3, stopping before the character at index 4." style="display:block;max-width:700px;margin:12px auto;color:inherit;font-family:inherit"><rect x="95" y="42" width="80" height="65" rx="10" fill="#e8edfa" stroke="#5978b8" stroke-width="1.5"/><text x="135" y="84" font-size="33" text-anchor="middle" fill="#354569" font-weight="700">a</text><text x="135" y="30" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">0</text><rect x="185" y="42" width="80" height="65" rx="10" fill="#dceee8" stroke="#408473" stroke-width="1.5"/><text x="225" y="84" font-size="33" text-anchor="middle" fill="#245d51" font-weight="700">0</text><text x="225" y="30" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">1</text><rect x="275" y="42" width="80" height="65" rx="10" fill="#dceee8" stroke="#408473" stroke-width="1.5"/><text x="315" y="84" font-size="33" text-anchor="middle" fill="#245d51" font-weight="700">0</text><text x="315" y="30" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">2</text><rect x="365" y="42" width="80" height="65" rx="10" fill="#dceee8" stroke="#408473" stroke-width="1.5"/><text x="405" y="84" font-size="33" text-anchor="middle" fill="#245d51" font-weight="700">7</text><text x="405" y="30" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">3</text><rect x="455" y="42" width="80" height="65" rx="10" fill="#e8edfa" stroke="#5978b8" stroke-width="1.5"/><text x="495" y="84" font-size="33" text-anchor="middle" fill="#354569" font-weight="700">3</text><text x="495" y="30" font-size="20" text-anchor="middle" fill="currentColor" font-weight="400">4</text><path d="M185 111 V132 M455 111 V132 M185 132 H455" fill="none" stroke="#408473" stroke-width="3"/><text x="185" y="153" font-size="19" text-anchor="middle" fill="currentColor" font-weight="400">start = 1</text><text x="455" y="153" font-size="19" text-anchor="middle" fill="currentColor" font-weight="400">stop = 4</text><text x="320" y="175" font-size="22" text-anchor="middle" fill="#408473" font-weight="700">007</text></svg>

`code[1:4]` returns `"007"`.

Start is included. Stop is excluded.

---


progress: Slicing

# Where should the slice stop?

```python
code = "a0073"
print("[1:4]:", code[1:4])
print("[1:3]:", code[1:3])
print("[:4]:", code[:4])
```

Start is included. Stop is excluded.

---


progress: Live coding

# Explore indexing and slicing

Check the field boundaries. Change the slice to extract `73` from the original code.

<iframe class="python-demo" title="Explore indexing and slicing" src="https://wcchin.github.io/coding-base/practice/index.html?code=code%20%3D%20%22a0073%22%0Aprint%28len%28code%29%2C%20code%5B0%5D%2C%20code%5B4%5D%29%0Aprint%28%22%5B1%3A4%5D%3A%22%2C%20code%5B1%3A4%5D%29%0Aprint%28%22%5B1%3A3%5D%3A%22%2C%20code%5B1%3A3%5D%29%0Aprint%28%22%5B%3A4%5D%3A%22%2C%20code%5B%3A4%5D%29" referrerpolicy="no-referrer"></iframe>

[Open separately](https://wcchin.github.io/coding-base/practice/index.html?code=code%20%3D%20%22a0073%22%0Aprint%28len%28code%29%2C%20code%5B0%5D%2C%20code%5B4%5D%29%0Aprint%28%22%5B1%3A4%5D%3A%22%2C%20code%5B1%3A4%5D%29%0Aprint%28%22%5B1%3A3%5D%3A%22%2C%20code%5B1%3A3%5D%29%0Aprint%28%22%5B%3A4%5D%3A%22%2C%20code%5B%3A4%5D%29) · Click outside the editor to resume slide navigation.

---


# Indexing versus slicing

| | Example | Result |
|---|---|---|
| Indexing | `code[1]` | `"0"` |
| Slicing | `code[1:4]` | `"007"` |
| Index beyond the end | `code[5]` | IndexError |
| Slice beyond the end | `code[1:9]` | `"0073"` |

Here, `code = "a0073"`. Both a character and a slice have type `str`.

---


# Common string operations

```python
code = "a0073"
print(len(code))
print("A" + "007")
print("-" * 5)
```

| Operation | Result |
|---|---|
| Length | `5` |
| Concatenation | `"A007"` |
| Repetition | `"-----"` |

---


progress: Labels

# Build a label

```python
code = "a0073"
label = code[0].upper() + code[1:4]
print(label)
print(code)
```

.callout[Did the original change?]

---


progress: Live coding

# Modify a string representation

Check both printed values. Try a different counter letter and order code.

<iframe class="python-demo" title="Modify a string representation" src="https://wcchin.github.io/coding-base/practice/index.html?code=code%20%3D%20%22a0073%22%0Alabel%20%3D%20code%5B0%5D.upper%28%29%20%2B%20code%5B1%3A4%5D%0Aprint%28label%29%0Aprint%28code%29%0A%0A%23%20Try%20removing%20the%20comment%20marker%3A%0A%23%20code%5B0%5D%20%3D%20%22A%22" referrerpolicy="no-referrer"></iframe>

[Open separately](https://wcchin.github.io/coding-base/practice/index.html?code=code%20%3D%20%22a0073%22%0Alabel%20%3D%20code%5B0%5D.upper%28%29%20%2B%20code%5B1%3A4%5D%0Aprint%28label%29%0Aprint%28code%29%0A%0A%23%20Try%20removing%20the%20comment%20marker%3A%0A%23%20code%5B0%5D%20%3D%20%22A%22) · Click outside the editor to resume slide navigation.

---


# Common string methods

| Method | Example | Result |
|---|---|---|
| `.upper()` | `"bus".upper()` | `"BUS"` |
| `.lower()` | `"BUS".lower()` | `"bus"` |
| `.strip()` | `" bus ".strip()` | `"bus"` |
| `.replace()` | `"a-007".replace("-", "")` | `"a007"` |

Methods return new strings; they do not modify the original string.

---


progress: Live coding

# Interactive text cleaning

Standardise inconsistent travel-mode labels. Change the input and inspect the results.

<iframe class="python-demo" title="Interactive text cleaning" src="https://wcchin.github.io/coding-base/practice/index.html?code=raw%20%3D%20%22%20%20BUS%20%20%22%0Aclean%20%3D%20raw.strip%28%29.lower%28%29%0Aprint%28%22Original%3A%22%2C%20repr%28raw%29%29%0Aprint%28%22Cleaned%3A%22%2C%20repr%28clean%29%29%0A%0A%23%20Try%20%22%20Bus%22%2C%20%22bus%20%22%20or%20%22%20%20Train%22" referrerpolicy="no-referrer"></iframe>

[Open separately](https://wcchin.github.io/coding-base/practice/index.html?code=raw%20%3D%20%22%20%20BUS%20%20%22%0Aclean%20%3D%20raw.strip%28%29.lower%28%29%0Aprint%28%22Original%3A%22%2C%20repr%28raw%29%29%0Aprint%28%22Cleaned%3A%22%2C%20repr%28clean%29%29%0A%0A%23%20Try%20%22%20Bus%22%2C%20%22bus%20%22%20or%20%22%20%20Train%22)

---


section: start
class: center, middle, inverse

# How do we check a receipt?
------
**Part 4**

---


progress: Diagnosis

# Diagnose this receipt

```python
code = "a0073"
label = code[0] + str(int(code[1:4]))
total = code[4] * 120
print(label, total)
```

Predict the label and the length of the second field.

---


progress: Live coding

# Reproduce and debug the receipt

Run and inspect the output. Fix the label and total while preserving the three order digits.

<iframe class="python-demo" title="Reproduce and debug the receipt" src="https://wcchin.github.io/coding-base/practice/index.html?code=code%20%3D%20%22a0073%22%0Alabel%20%3D%20code%5B0%5D%20%2B%20str%28int%28code%5B1%3A4%5D%29%29%0Atotal%20%3D%20code%5B4%5D%20%2A%20120%0Aprint%28label%2C%20total%29" referrerpolicy="no-referrer"></iframe>

[Open separately](https://wcchin.github.io/coding-base/practice/index.html?code=code%20%3D%20%22a0073%22%0Alabel%20%3D%20code%5B0%5D%20%2B%20str%28int%28code%5B1%3A4%5D%29%29%0Atotal%20%3D%20code%5B4%5D%20%2A%20120%0Aprint%28label%2C%20total%29) · Click outside the editor to resume slide navigation.

---


progress: Receipt

# Live build · receipt

```python
# Keep all three order digits
code = "a0073"
label = code[0].upper() + code[1:4]
cups = int(code[4])
total = cups * 120
print(label, total)
```

Change only the input to `b0100`.

---


progress: Live coding

# Try the corrected receipt

Run the program. Change only the code to `b0100`, then design another valid test.

<iframe class="python-demo" title="Try the corrected receipt" src="https://wcchin.github.io/coding-base/practice/index.html?code=%23%20Keep%20all%20three%20order%20digits%0Acode%20%3D%20%22a0073%22%0Alabel%20%3D%20code%5B0%5D.upper%28%29%20%2B%20code%5B1%3A4%5D%0Acups%20%3D%20int%28code%5B4%5D%29%0Atotal%20%3D%20cups%20%2A%20120%0Aprint%28label%2C%20total%29" referrerpolicy="no-referrer"></iframe>

[Open separately](https://wcchin.github.io/coding-base/practice/index.html?code=%23%20Keep%20all%20three%20order%20digits%0Acode%20%3D%20%22a0073%22%0Alabel%20%3D%20code%5B0%5D.upper%28%29%20%2B%20code%5B1%3A4%5D%0Acups%20%3D%20int%28code%5B4%5D%29%0Atotal%20%3D%20cups%20%2A%20120%0Aprint%28label%2C%20total%29) · Click outside the editor to resume slide navigation.

---


# Is the problem in data or process?

Recall our four components.

| Component | Example of a problem |
|---|---|
| Internal representation | Order code stored as an integer |
| External representation | Receipt omits the currency unit |
| Operations | Repeating a string instead of multiplying quantities |
| Control flow | Calculating before the input is updated |

The same bug may involve more than one component.

---


# Formatting the output

```python
label = "A007"
total = 360
print(label, total, "cents")
print(f"{label}: ${total / 100:.2f}")
```

`A007 360 cents`

`A007: $3.60`

The internal amount remains the integer `360` cents.

---


# Different outputs for different purposes

<div class="grid-2"><div class="card"><strong>Human-readable receipt</strong><p>Order A007</p><p>Amount: $3.60</p><p>Easy to read.</p></div><div class="card"><strong>Machine-readable data</strong><pre>order,total_cents<br>A007,360</pre><p>Easy to process again.</p></div></div>

Both communicate the same amount. The external representation depends on what the recipient needs to do.

---


progress: Comments

# Does a comment run?

```python
# Price is in cents
price = 120
print(price)  # show the current value
```

Ordinary comments explain intent. A special encoding declaration can direct how Python reads a source file.

---


progress: Practice

# Practise independently

A locker code contains one lowercase wing letter, two locker digits and a one-digit hour count. Charge 60 cents per hour. Print the uppercase label and cost.

Try `m042` and `x000`.

---


section: start
class: center, middle, inverse

# Wrap-up
------

---


progress: Exit check

# Exit check

Predict both lines.

```python
code = "d0317"
print(code[1:4])
print(int(code[4]) // 4, int(code[4]) % 4)
```

Explain why converting the entire middle field may be harmful.

---


progress: Next steps

# Prepare for Week 3

Revisit these CodingBase readings:

- [Values and literals](https://wcchin.github.io/coding-base/values-and-literals) and [type conversion](https://wcchin.github.io/coding-base/type-conversion)
- [Arithmetic operations](https://wcchin.github.io/coding-base/arithmetic-operations)
- [Strings](https://wcchin.github.io/coding-base/strings) and [indexing](https://wcchin.github.io/coding-base/indexing)

In the Week 3 campus lab (25–26 January), practise representation, operations and strings.

Next lecture (29 January): selection. Preview [Boolean values](https://wcchin.github.io/coding-base/boolean-values), [conditional statements](https://wcchin.github.io/coding-base/conditional-statements), [logical operations](https://wcchin.github.io/coding-base/logical-operations) and [edge cases](https://wcchin.github.io/coding-base/edge-cases).
