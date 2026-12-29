slide_title: CS1010HS Lesson 01 — Computational thinking and Python
aspect_ratio: 16:9
add_sidebar: true
add_searchbar: true

class: center, middle, inverse

# Computational thinking and Python
------
Dr. Benny Chin .mono.smaller.blue[[wcchin@nus.edu.sg]]

.smaller.bold[GIX · Department of Geography]

.headnote.smaller[CS1010HS · Programming Methodology]

.footnote.smaller[AY26/27 S2 · Lesson 01 · National University of Singapore]

---

progress: Goals

# What will you be able to do?

- Formulate a problem in terms of inputs, outputs and constraints.
- Explain how data and process work together.
- Describe a solution as an algorithm and pseudocode.
- Read, run and trace a short Python program.
- Use variables, expressions, assignment and simple input/output.
- Test and debug a solution with known examples.

---

progress: CodingBase

# CodingBase materials for Week 1

- [Computational thinking](https://wcchin.github.io/coding-base/computational-thinking)
- [Pseudocode](https://wcchin.github.io/coding-base/pseudocode)
- [Program execution](https://wcchin.github.io/coding-base/program-execution)
- [Variables](https://wcchin.github.io/coding-base/variables)
- [Input and output](https://wcchin.github.io/coding-base/input-and-output)

Revisit [Pólya](https://wcchin.github.io/coding-base/polya-problem-solving) and [Esri geographical inquiry](https://wcchin.github.io/coding-base/esri-geographic-inquiry) from Week 0. Other approaches are optional references.

---

progress: Python editor

# Run your first Python program

Predict both lines. Run, change four to five, then try a missing parenthesis.

<iframe class="python-demo" title="Live Python editor" src="https://wcchin.github.io/coding-base/practice/index.html?code=print%28%22Ready%22%29%0Aprint%28%22Table%20for%20four%22%29" referrerpolicy="no-referrer"></iframe>

[Open separately](https://wcchin.github.io/coding-base/practice/index.html?code=print%28%22Ready%22%29%0Aprint%28%22Table%20for%20four%22%29) · Click outside the editor to resume slide navigation.

---

section: start
class: center, middle, inverse

# How do we solve a problem?
------
**Part 1**

---

progress: Strategies

# Problem-solving approaches

.split-50[
.column[
**Pólya’s problem-solving approach**

- Understand the problem
- Devise a plan
- Carry out the plan
- Look back
]
.column[
**Esri geographical inquiry**

- Ask
- Acquire
- Explore
- Analyse
- Act
]
]

---

progress: Strategies

# 1. Understand the problem

**What exactly are we trying to solve?**

- What information is given?
- What do we need to find?
- Is any information missing or irrelevant?
- What requirements and constraints must be satisfied?
- Can we restate or represent the problem more clearly?

.callout[Formulate the problem before attempting a solution.]

---

progress: Strategies

# 2. Devise a plan

**How might we solve the problem?**

- Have we solved a similar problem before?
- Can we simplify the problem or examine a special case?
- Can we break it into smaller, manageable problems?
- Can we identify a pattern or useful relationship?
- How can we combine the steps to obtain a solution?

.callout[Design a strategy before writing code.]

---

progress: Strategies

# 3. Carry out the plan

**Can we put the proposed solution into practice?**

- Can we perform each step in the intended order?
- Are the intermediate results correct?
- Can we explain why each step works?
- Have we encountered an unexpected result?
- Do we need to revisit our understanding or plan?

.callout[Implement and check each step.]

---

progress: Strategies

# 4. Look back

**Does the solution work, and what can we learn?**

- Does the result satisfy the original requirements?
- Can we verify it using another method or test case?
- Does it work for other valid inputs?
- Is there a simpler or more efficient solution?
- What can we reuse in future problems?

.callout[Evaluate, refine and generalise the solution.]

---

progress: Strategies

# Problem-solving heuristics

Strategies to try when a solution is not immediately obvious.

.split-50[
.column[
- **Decomposition:** break into smaller parts.
- **Simplification:** make the problem easier.
- **Analogy:** relate to a familiar problem.
- **Pattern recognition:** find what recurs.
- **Representation:** draw a table or diagram.
]
.column[
- **Working backwards:** start from the desired result.
- **Guess and check:** try and evaluate a solution.
- **Specialisation:** examine a particular case.
- **Generalisation:** extend to other cases.
- **Subgoals:** identify intermediate objectives.
]
]

---

progress: Bill sharing

# Can a computer help us share a bill?

Four friends have a joint bill of $48.

How much should each person pay?

Now imagine a different bill and a different group every time.

.callout[What information must the computer know?]

---

progress: Formulation

# Formulate the problem

| Inputs | Outputs | Constraints |
|---|---|---|
| Total cost |  | Non-negative |
| Number of people | | A positive integer |
|   | Cost per person | Non-negative |

Assume equal shares.

.callout[What should happen if there are zero people?]

.callout[What If We Cannot Divide Evenly?]

---

progress: Remainder

# What If We Cannot Divide Evenly?

- Total bill: **$10**
- Number of people: **3**
- Equal share: **$3.333...** (a recurring decimal)

How can we share the bill *as evenly as possible*? (in whole dollars)

**Consider the following questions:**

- How much should each person pay?
- Can everyone pay exactly the same amount?
- How should we distribute the remaining dollar(s)?
- Can we develop a general solution for any bill amount and any number of people?

**Requirements:**

- The sum of all payments must equal the total bill.
- The difference between any two people's payments must not exceed $1.

---

progress: Computational thinking

# Computational thinking

- **Decomposition:** identify the smaller tasks.
- **Pattern recognition:** notice that the same rule works for different bills.
- **Abstraction:** keep only relevant information.
- **Algorithm design:** specify the steps that produce the result.

Apply each idea to the bill-sharing problem.

---


progress: Framework

# Data and process

<div class="grid-2">
  <div class="center"><strong>Data</strong> — what we work with</div>
  <div class="center"><strong>Process</strong> — what we do with it</div>
  <div class="card">
    <p><strong>Internal representation</strong></p>
    <p>Values and structures within a program</p>
  </div>
  <div class="card">
    <p><strong>Operations</strong></p>
    <p>Calculations, comparisons and transformations</p>
  </div>
  <div class="card">
    <p><strong>External representation</strong></p>
    <p>Files, tables and other forms for storage, exchange or interpretation</p>
  </div>
  <div class="card">
    <p><strong>Control flow</strong></p>
    <p>Sequence, selection and iteration</p>
  </div>
</div>

.callout[These four components guide our learning throughout the semester.]

---


progress: Framework

# Data and process in bill sharing

| Component | In our example |
|---|---|
| Internal representation | Total bill and number of people as numbers |
| External representation | Enter the bill and display each person's share |
| Operations | Divide, find the remainder and add |
| Control flow | Calculate the base share before distributing the remainder |

---


progress: Framework

# What will we learn?

| Component | Main focus |
|---|---|
| Internal representation | W2: values and types; W8–9: collections and records |
| External representation | W1–2: input and output; W9: files; W12: presenting results |
| Operations | W1–2: expressions; W5–6: functions; W10: algorithms |
| Control flow | W1: sequence; W3–4: selection and iteration; W11: recursion |

These components work together in larger problems.

---


progress: Research

# From bill sharing to research

Suppose we want to understand how students travel to campus.

- What information should we collect?
- How should we represent it?
- Can we compare travel times across many students?
- How should we present the results for interpretation?

.callout[Computational thinking helps us turn a question into a repeatable, testable procedure.]

---

class: diagram

# Input, process, output

```text
 INPUT              PROCESS               OUTPUT
┌──────────┐       ┌──────────────┐      ┌─────────┐
│ total 48 │ ----> │ divide total │ ---> │ 12.0    │
│ people 4 │       │ by people    │      │ dollars │
└──────────┘       └──────────────┘      └─────────┘
```

.callout[The same process works for other valid inputs.]

.callout[What If We Cannot Divide Evenly?]

---

class: diagram

# Input, processes, output

```text
 INPUT           FLOOR DIVIDE       PROCESS REMAINDER     OUTPUT
┌──────────┐    ┌─────────────┐    ┌─────────────────┐    ┌────┐
│ total 10 │ -> │ 10 // 3 = 3 │ -> │ 10 % 3 = 1      │ -> │ $4 │
│ people 3 │    │ $3 each     │    │ Give $1 extra   │    │ $3 │
└──────────┘    └─────────────┘    │ to one person   │    │ $3 │
                                   └─────────────────┘    └────┘
```


```text
 INPUT           FLOOR DIVIDE       PROCESS REMAINDER      OUTPUT
┌──────────┐    ┌──────────────┐    ┌────────────────┐    ┌──────────┐
│ total 48 │ -> │ 48 // 4 = 12 │ -> │ 48 % 4 = 0     │ -> │ $12, $12 │
│ people 4 │    │ $12 each     │    │ No remainder   │    │ $12, $12 │
└──────────┘    └──────────────┘    └────────────────┘    └──────────┘
```

---

progress: Algorithms

# An algorithm specifies the steps

An algorithm is a finite sequence of well-defined steps for solving a problem.

```text
1. Obtain the total cost.
2. Obtain the number of people.
3. Divide the total by the number of people.
4. Report the share.
```

This is a sequential algorithm: each step follows the previous one.

---

progress: Pseudocode

# Pseudocode

Describe the solution without committing to Python syntax.

```text
READ total
READ people
share ← total / people
OUTPUT share
```

Pseudocode should express the intended steps clearly enough for someone else to implement them.

---

progress: Pseudocode

# Pseudocode: splitting whole dollars

```text
READ total
READ people
share ← total DIV people
remainder ← total MOD people
OUTPUT share + 1 for the first remainder people
OUTPUT share for the remaining people
```

`DIV` gives the whole-number quotient and `MOD` gives the remainder.

For $10 and 3 people: $4, $3 and $3. The same approach works in cents.

.callout[For the following demonstrations, we will return to the simpler equal-share version.]

---

section: start
class: center, middle, inverse

# How does Python remember information?
------
**Part 2**

---

progress: Execution

# From an algorithm to a program

| Pseudocode | Python |
|---|---|
| READ a value | Assign a value for now |
| Compute share | `share = total / people` |
| OUTPUT share | `print(share)` |

```python
total = 48
people = 4
share = total / people
print(share)
```

---


# Where does Python run?

```text
Source code (.py)
        |
        v
Python implementation
        |
        v
Program execution and output
```

In CPython, source code is compiled to bytecode and executed by the Python virtual machine.

Use the interpreter interactively for experiments, or run a saved script.

---

progress: Values

# Values have types

| Literal | Type | Meaning |
|---|---|---|
| `48` | `int` | Whole number |
| `12.0` | `float` | Floating-point number |
| `"SGD"` | `str` | Text |
| `True` | `bool` | Truth value |

```python
print(type(48))
print(type("48"))
```

---

progress: Assignment

# Names and assignment

```python
total = 48
people = 4
share = total / people
```

An assignment evaluates the expression on the right and binds the name on the left to the resulting object.

Choose descriptive identifiers such as `people` and `share`. Keywords such as `if` and `for` are reserved.

---

class: diagram
progress: Variables

# Variables: names refer to objects

```python
total = 48
people = 4
```

```text
  names               integer objects

  total  ──────────>  [48]

  people ──────────>  [ 4]
```

The names help us retrieve the corresponding values.

---

class: diagram
progress: Rebinding

# Assignment can rebind a name

```python
total = 48
total = 60
```

```text
  After line 1             After line 2

  total ───> [48]          total ───> [60]
```

The second assignment changes which object the name refers to. It does not change the integer object `48`.

---

# Predict before running

```python
total = 48
old_total = total
total = 60
print(old_total)
print(total)
```

What will the program print? Explain why.

---

progress: Live coding

# Run the rebinding example

Run the program to check your prediction. Then change the second assignment to `total`.

<iframe class="python-demo" title="Run the rebinding example" src="https://wcchin.github.io/coding-base/practice/index.html?code=total%20%3D%2048%0Aold_total%20%3D%20total%0Atotal%20%3D%2060%0Aprint%28old_total%29%0Aprint%28total%29" referrerpolicy="no-referrer"></iframe>

[Open separately](https://wcchin.github.io/coding-base/practice/index.html?code=total%20%3D%2048%0Aold_total%20%3D%20total%0Atotal%20%3D%2060%0Aprint%28old_total%29%0Aprint%28total%29) · Click outside the editor to resume slide navigation.

---

class: diagram

# Reveal: two names, then a rebind

```text
 Before total = 60          After total = 60

 total ─────┐               total ─────> [60]
            v
           [48]             old_total ─> [48]
            ^
 old_total ─┘
```

```text
48
60
```

The second assignment rebinds only `total`.

---

section: start
class: center, middle, inverse

# How does Python process information?
------
**Part 3**

.headnote[A short break]

---

progress: Expressions

# Expressions and statements

```python
total = 48
people = 4
share = total / people
print(share)
```

- `total / people` is an expression: it produces a value.
- `share = total / people` is an assignment statement.
- `print(share)` is a function call used as a statement.

Python executes these statements in sequence.

---

progress: Operators

# Arithmetic operators

| Operator | Example | Result |
|---|---|---|
| `+` | `10 + 3` | 13 |
| `-` | `10 - 3` | 7 |
| `*` | `10 * 3` | 30 |
| `/` | `10 / 3` | Approx. 3.333 |
| `//` | `10 // 3` | 3 |
| `%` | `10 % 3` | 1 |
| `**` | `10 ** 3` | 1000 |

Week 2 will explore these operators and precedence in more detail.

---

progress: Tracing

# Trace a program by hand

```python
total = 48
people = 4
share = total / people
total = 60
print(share)
```

| After line | total | people | share |
|---|---:|---:|---:|
| 1 | 48 | | |
| 2 | 48 | 4 | |
| 3 | 48 | 4 | 12.0 |
| 4 | 60 | 4 | 12.0 |

What is printed?

---

progress: Live coding

# Run and check your trace

Run to check your trace. Then add a new calculation of `share` after changing `total`.

<iframe class="python-demo" title="Run and check your trace" src="https://wcchin.github.io/coding-base/practice/index.html?code=total%20%3D%2048%0Apeople%20%3D%204%0Ashare%20%3D%20total%20%2F%20people%0Atotal%20%3D%2060%0Aprint%28share%29" referrerpolicy="no-referrer"></iframe>

[Open separately](https://wcchin.github.io/coding-base/practice/index.html?code=total%20%3D%2048%0Apeople%20%3D%204%0Ashare%20%3D%20total%20%2F%20people%0Atotal%20%3D%2060%0Aprint%28share%29) · Click outside the editor to resume slide navigation.

---

progress: Input & output

# Input and output

```python
total_text = input("Total cost: ")
people_text = input("People: ")

total = float(total_text)
people = int(people_text)

share = total / people
print(share)
```

`input()` returns text. Convert it to a suitable numeric type before doing arithmetic.

---

progress: Live coding

# Try converting input values

The editor uses example input strings. Change them and run the program again.

<iframe class="python-demo" title="Try converting input values" src="https://wcchin.github.io/coding-base/practice/index.html?code=%23%20Simulated%20input%3A%20the%20text%20returned%20by%20input%28%29%0Atotal_text%20%3D%20%2248%22%0Apeople_text%20%3D%20%224%22%0A%0Atotal%20%3D%20float%28total_text%29%0Apeople%20%3D%20int%28people_text%29%0Ashare%20%3D%20total%20%2F%20people%0Aprint%28share%29" referrerpolicy="no-referrer"></iframe>

[Open separately](https://wcchin.github.io/coding-base/practice/index.html?code=%23%20Simulated%20input%3A%20the%20text%20returned%20by%20input%28%29%0Atotal_text%20%3D%20%2248%22%0Apeople_text%20%3D%20%224%22%0A%0Atotal%20%3D%20float%28total_text%29%0Apeople%20%3D%20int%28people_text%29%0Ashare%20%3D%20total%20%2F%20people%0Aprint%28share%29) · Click outside the editor to resume slide navigation.

---

progress: Errors

# A mistake worth investigating

```python
total = input("Total cost: ")
people = input("People: ")
share = total / people
print(share)
```

Predict what happens when you enter 48 and 4.

.callout[Why does this fail?]

---

progress: Live coding

# Reproduce and fix the error

Run first. Both values simulate input text. Find the cause of the error, then fix it.

<iframe class="python-demo" title="Reproduce and fix the error" src="https://wcchin.github.io/coding-base/practice/index.html?code=%23%20Simulated%20input%3A%20both%20values%20are%20text%0Atotal%20%3D%20%2248%22%0Apeople%20%3D%20%224%22%0Ashare%20%3D%20total%20%2F%20people%0Aprint%28share%29" referrerpolicy="no-referrer"></iframe>

[Open separately](https://wcchin.github.io/coding-base/practice/index.html?code=%23%20Simulated%20input%3A%20both%20values%20are%20text%0Atotal%20%3D%20%2248%22%0Apeople%20%3D%20%224%22%0Ashare%20%3D%20total%20%2F%20people%0Aprint%28share%29) · Click outside the editor to resume slide navigation.

---


# Three kinds of problems

| Problem | Example |
|---|---|
| Syntax error | Missing closing parenthesis |
| Runtime error | Dividing by zero |
| Logic error | Multiplying instead of dividing |

A program that runs may still give the wrong answer.

---

section: start
class: center, middle, inverse


# How do we know our solution works?
------
**Part 4**

---

progress: Testing

# Test with an expected result

| Total | People | Expected share |
|---:|---:|---:|
| 48 | 4 | 12.0 |
| 15 | 2 | 7.5 |
| 0 | 4 | 0.0 |
| 20 | 1 | 20.0 |

These are valid inputs including boundary cases.

What about zero people? It violates our constraint. For now, explicitly test only valid inputs and record the limitation.

---

class: diagram
progress: Debugging

# Debugging is a process

```text
DEBUGGING WORKFLOW
┌────────────────┐   ┌────────────────┐   ┌──────────────┐   ┌──────────────┐
│ Reproduce and  │   │ Identify cause │   │ Implement    │   │ Run tests    │
│ trace problem  │──>│ and plan a fix │──>│ the fix      │──>│ again        │
└────────────────┘   └────────────────┘   └──────────────┘   └──────────────┘
        │                    │                    │                  │
        ▼                    ▼                    ▼                  ▼
┌────────────────┐   ┌────────────────┐   ┌──────────────┐   ┌──────────────┐
│ Understand     │   │ Devise         │   │ Carry out    │   │ Look         │
│ the problem    │   │ a plan         │   │ the plan     │   │ back         │
└────────────────┘   └────────────────┘   └──────────────┘   └──────────────┘
PÓLYA'S APPROACH
```

Change one thing at a time. If the test still fails, revisit the plan or assumptions.

---

progress: Modification

# Modify the problem

A group of friends also pays a fixed service fee.

Modify the algorithm and program so that it includes this fee **before** splitting the cost.

Test: total 48, fee 8, people 4. Expected share: 14.0.

---

progress: Independent practice

# Create a new solution

A campus event hires a bus for $180 and buys refreshments costing $3 per attendee.

Given the number of attendees, calculate the total cost and the cost per attendee.

1. Identify inputs, outputs and constraints.
2. Write pseudocode.
3. Implement and test the program.

Which part of the bill-sharing solution can you reuse?

---


section: start
class: center, middle, inverse

# Wrap-up
------

---

progress: Review

# Exit check

1. How is pseudocode different from a Python program?
2. What does `input()` return?
3. Why does the following program print 5?

```python
a = 5
b = a
a = 8
print(b)
```

4. Give one valid boundary test for the bus-cost problem.

---


progress: Next steps

# Prepare for Week 2

Revisit these CodingBase readings:

- [Computational thinking](https://wcchin.github.io/coding-base/computational-thinking) and [pseudocode](https://wcchin.github.io/coding-base/pseudocode)
- [Program execution](https://wcchin.github.io/coding-base/program-execution)
- [Variables](https://wcchin.github.io/coding-base/variables)
- [Input and output](https://wcchin.github.io/coding-base/input-and-output)

In the Week 2 online lab, practise problem formulation, tracing and simple Python programs.

Next lecture: representation, operations and strings.
