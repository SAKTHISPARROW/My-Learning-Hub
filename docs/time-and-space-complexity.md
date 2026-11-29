# Master Guide to Time and Space Complexity (Big O)

Understanding **Time Complexity** and **Space Complexity** is one of the most foundational skills in Computer Science and Software Engineering. It allows us to predict how an algorithm will scale as data grows, without needing to run it on specific hardware.

---

## 1. Why Do We Need Complexity Analysis?

Imagine you need to search for a name in a physical phonebook containing 1,000,000 entries.

- **Approach A (Linear Search):** Start at page 1 and flip through every single page one by one until you find the name.
- **Approach B (Binary Search):** Open to the middle. If the name comes earlier alphabetically, discard the right half. Repeat on the left half.

If the phonebook grows from **1,000,000 to 2,000,000 pages**:
- Approach A takes **twice as long** (1,000,000 more page flips).
- Approach B takes **just 1 extra page flip**!

```
Phonebook Size:  1,000,000 pages
--------------------------------
Linear Search:   ~1,000,000 steps  ❌ (Scales poorly)
Binary Search:   ~20 steps        0️⃣ (Scales gracefully)
```

### Why not just use execution time (seconds)?
Measuring execution time in seconds (wall-clock time) is unreliable because:
1. **Hardware variation:** A supercomputer executes code faster than a laptop.
2. **System load:** Background processes affect execution speed.
3. **Language & Compiler differences:** C++ executes faster than Python for identical logic.

**Big O Notation** solves this by evaluating execution growth relative to input size (N), independent of hardware or environment.

---

## 2. Asymptotic Notation: Big O, Omega, and Theta

When analyzing algorithms, we look at three mathematical bounds:

```
          Performance / Operations
                     ▲
                     │     Upper Bound  ---> Big O    O(N)   [Worst Case]
                     │    /
                     │   / Tight Bound  ---> Big Θ    Θ(N)   [Average Case]
                     │  /
                     │ /   Lower Bound  ---> Big Ω    Ω(1)   [Best Case]
                     └─────────────────────────────► Input Size (N)
```

| Notation | Name | What it Represents | Analogy |
| :--- | :--- | :--- | :--- |
| **O(N)** | **Big O** | **Worst-Case** (Upper Bound) | "At most, it will take this long." |
| **Omega(N)** | **Big Omega** | **Best-Case** (Lower Bound) | "At best, it will take at least this long." |
| **Theta(N)** | **Big Theta** | **Average/Tight Case** | "It consistently takes exact proportional time." |

> 💡 **Industry Standard:** In software development and technical interviews, when people ask for "Complexity", they almost always mean **Big O (Worst-Case)** because we want guaranteed upper bounds on system resources.

---

## 3. The Big O Growth Spectrum

Here is the visual spectrum of common Big O complexities, ranked from **best to worst**:

```
  Operations
     ▲
  10⁶│                                               / O(N!)
     │                                              /
  10⁵│                                 / O(2ᴺ)     /
     │                                /           /  O(N²)
  10⁴│                               /           /  /
     │                              /           /  /
  10³│                             /           /  /  O(N log N)
     │                            /           /  /  /
  10²│                           /           /  /  /   O(N)
     │                          /           /  /  /   /
   10│                         /           /  /  /   /   O(log N)
     │                        /           /  /  /   /   /    O(1)
    1└─────────────────────────────────────────────────────────► Input (N)
        N=1      N=10      N=50      N=100     N=1000
```

### Visual Comparison Table

| Big O Notation | Name | N = 10 | N = 100 | N = 1,000 | Rating |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **O(1)** | Constant | 1 op | 1 op | 1 op | 🟢 Excellent |
| **O(log N)** | Logarithmic | ~3 ops | ~7 ops | ~10 ops | 🟢 Excellent |
| **O(N)** | Linear | 10 ops | 100 ops | 1,000 ops | 🟡 Good |
| **O(N log N)** | Linearithmic | ~33 ops | ~664 ops | ~9,965 ops | 🟡 Fair |
| **O(N^2)** | Quadratic | 100 ops | 10,000 ops | 1,000,000 ops | 🟠 Slow |
| **O(2^N)** | Exponential | 1,024 ops | 1.26 times 10^{30} ops | Uncomputable | 🔴 Terrible |
| **O(N!)** | Factorial | 3,628,800 ops | 9.3 times 10^{157} ops | Uncomputable | 🔴 Horrible |

---

## 4. Deep Dive into Time Complexities (with Diagrams & Code)

---

### 1. O(1) – Constant Time

The execution time **does not change** regardless of how large the input data becomes.

#### 🎨 Visual Diagram
```
Array:  [ 45 | 12 | 89 | 33 | 71 | 90 | 23 ]
Index:     0    1    2    3    4    5    6
                          ▲
Direct Access: array[3] --┘  (Instant lookup in 1 step)
```

#### 💻 Code Example
```python
def get_first_element(arr):
    return arr[0]  # O(1) - Always 1 operation

def check_even_or_odd(number):
    return number % 2 == 0  # O(1) - Basic arithmetic operation
```

---

### 2. O(log N) – Logarithmic Time

Each operation **cuts the remaining input size in half**. As the input size quadruples, operations only increase by 2.

#### 🎨 Visual Diagram (Binary Search)
```
Input Size N = 16
Step 1: [ 1 | 3 | 5 | 7 | 9 | 11 | 13 | 15 | 17 | 19 | 21 | 23 | 25 | 27 | 29 | 31 ]  (Search range: 16)
                                              ▼
Step 2: [ 1 | 3 | 5 | 7 | 9 | 11 | 13 | 15 ]                                          (Search range: 8)
                                  ▼
Step 3: [ 9 | 11 | 13 | 15 ]                                                          (Search range: 4)
                      ▼
Step 4: [ 13 | 15 ]                                                                   (Search range: 2)
                 ▼
Found Target! (Took only 4 steps for 16 elements -> log₂ 16 = 4)
```

#### 💻 Code Example
```python
def binary_search(arr, target):
    low = 0
    high = len(arr) - 1
    
    while low <= high:
        mid = (low + high) // 2  # Find middle index
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1        # Discard left half
        else:
            high = mid - 1       # Discard right half
            
    return -1
```

---

### 3. O(N) – Linear Time

Execution time increases **proportionally** with the size of the input data. If input doubles, time doubles.

#### 🎨 Visual Diagram
```
Array: [ 10 | 20 | 30 | 40 | 50 ]
          │    │    │    │    │
Step:    1    2    3    4    5  --> Visited every element once (N operations)
```

#### 💻 Code Example
```python
def find_max(arr):
    max_val = arr[0]
    for num in arr:          # Loop runs N times
        if num > max_val:
            max_val = num
    return max_val
```

---

### 4. O(N log N) – Linearithmic Time

Combines splitting problem into halves (log N levels) and doing a full scan (N operations) at each level. Standard for efficient sorting algorithms.

#### 🎨 Visual Diagram (Merge Sort Tree)
```
Level 0:                 [ 8 | 3 | 1 | 7 | 0 | 10 | 2 | 5 ]          (N operations to merge)
                                   /              \
Level 1:           [ 8 | 3 | 1 | 7 ]            [ 0 | 10 | 2 | 5 ]    (N operations to merge)
                      /        \                   /        \
Level 2:       [ 8 | 3 ]    [ 1 | 7 ]       [ 0 | 10 ]    [ 2 | 5 ]   (N operations to merge)
                /     \      /     \         /      \      /     \
Level 3:      [8]    [3]    [1]    [7]     [0]     [10]   [2]    [5]  (Base case)

Height of tree = log₂ N levels
Work per level = N operations
Total Complexity = N × log N = O(N log N)
```

#### 💻 Code Example
```python
def merge_sort(arr):
    if len(arr) <= 1:
        return arr
        
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])   # Split left half
    right = merge_sort(arr[mid:])  # Split right half
    
    return merge(left, right)      # Merge N elements
```

---

### 5. O(N^2) – Quadratic Time

Execution time grows **proportionally to the square of the input size**. Usually caused by nested loops over the same dataset.

#### 🎨 Visual Diagram
```
Outer loop (i): 0 to N-1
Inner loop (j): 0 to N-1

Grid of Operations (N × N matrix):
  j=0  j=1  j=2  j=3
i=0 [ *    *    *    * ]
i=1 [ *    *    *    * ]  --> Total operations = 4 × 4 = 16 = N²
i=2 [ *    *    *    * ]
i=3 [ *    *    *    * ]
```

#### 💻 Code Example
```python
def print_all_pairs(arr):
    for i in range(len(arr)):        # Outer loop runs N times
        for j in range(len(arr)):    # Inner loop runs N times
            print(arr[i], arr[j])   # Executed N × N times = O(N²)
```

---

### 6. O(2^N) – Exponential Time

Growth **doubles with every addition to the input dataset**. Common in naive recursive algorithms that solve subproblems independently without caching.

#### 🎨 Visual Diagram (Recursive Fibonacci Tree)
```
                              fib(4)
                            /        \
                       fib(3)        fib(2)
                       /    \        /    \
                  fib(2)   fib(1) fib(1)  fib(0)
                  /    \
               fib(1) fib(0)

Tree depth = N
Number of branches per node = 2
Total Nodes = 2⁰ + 2¹ + 2² + ... + 2ᴺ ≈ O(2ᴺ)
```

#### 💻 Code Example
```python
def naive_fibonacci(n):
    if n <= 1:
        return n
    return naive_fibonacci(n - 1) + naive_fibonacci(n - 2)  # 2 recursive calls per step
```

---

### 7. O(N!) – Factorial Time

Growth is **multiplied by every integer from 1 to N**. Experienced when generating every permutation of a set.

#### 🎨 Visual Diagram (Permutations of [A, B, C])
```
                         Root []
              /             |            \
           [A]             [B]           [C]        (N choices)
          /   \           /   \         /   \
       [A,B]  [A,C]    [B,A]  [B,C]  [C,A]  [C,B]   (N-1 choices)
         |      |        |      |      |      |
      [A,B,C][A,C,B]  [B,A,C][B,C,A][C,A,B][C,B,A] (1 choice)

Total leaves = N × (N-1) × (N-2) × ... × 1 = N!
For N = 3 -> 3! = 6 permutations.
For N = 10 -> 10! = 3,628,800 permutations!
```

#### 💻 Code Example
```python
def generate_permutations(arr):
    if len(arr) == 0:
        return [[]]
    
    result = []
    for i in range(len(arr)):
        current = arr[i]
        remaining = arr[:i] + arr[i+1:]
        for p in generate_permutations(remaining):
            result.append([current] + p)
            
    return result  # Returns N! permutations
```

---

## 5. Space Complexity Deep Dive

Space Complexity measures the total memory allocation an algorithm requires relative to the input size N.

### Auxiliary Space vs Total Space Complexity

text{Total Space Complexity} = text{Input Space} + text{Auxiliary Space}

- **Input Space:** Memory taken by the input data itself.
- **Auxiliary Space:** Extra memory created by the algorithm during execution (variables, dynamic arrays, call stack).

> 💡 When analyzing space complexity, we usually focus on **Auxiliary Space**.

---

### Stack Space (Recursion) vs Heap Memory (Data Structures)

Memory allocated during algorithm execution falls into two primary categories:

```
┌──────────────────────────────────────────────────────────────┐
│                    RAM / Program Memory                      │
├──────────────────────────────┬───────────────────────────────┤
│         Call Stack           │             Heap              │
│  (Function stack frames)     │  (Dynamically allocated data) │
│                              │                               │
│  ┌────────────────────────┐  │  ┌─────────────────────────┐  │
│  │ fib(3) - local vars    │  │  │ Hash Map / Dictionary   │  │
│  ├────────────────────────┤  │  ├─────────────────────────┤  │
│  │ fib(4) - local vars    │  │  │ Newly created Array     │  │
│  ├────────────────────────┤  │  ├─────────────────────────┤  │
│  │ main() - local vars    │  │  │ Matrix grid [N][N]      │  │
│  └────────────────────────┘  │  └─────────────────────────┘  │
└──────────────────────────────┴───────────────────────────────┤
```

#### 1. O(1) Auxiliary Space Example
```python
def sum_array(arr):
    total = 0           # Single scalar variable stored in stack frame
    for num in arr:
        total += num
    return total       # Space Complexity: O(1) Auxiliary
```

#### 2. O(N) Auxiliary Space Example (Heap allocation)
```python
def double_elements(arr):
    new_arr = []        # Creating a new array of size N
    for num in arr:
        new_arr.append(num * 2)
    return new_arr      # Space Complexity: O(N) Auxiliary
```

#### 3. O(N) Auxiliary Space Example (Recursion Call Stack)
```python
def countdown(n):
    if n <= 0:
        return
    countdown(n - 1)    # Deep stack of N stack frames waiting to return
```

---

## 6. How to Calculate Big O: Golden Rules

Follow these 4 rules to determine Big O step-by-step:

### Rule 1: Drop Constants
Focus on growth rate, not absolute count. O(2N) simplifies to O(N).

```python
def print_twice(arr):
    for x in arr: print(x)  # Loop 1: N times
    for x in arr: print(x)  # Loop 2: N times
    
# Total operations = 2N  --->  Big O = O(N)
```

---

### Rule 2: Drop Non-Dominant Terms
Keep only the term with the highest growth rate. O(N^2 + N + 100) simplifies to O(N^2).

```python
def complex_func(arr):
    for x in arr:           # Loop 1: O(N)
        print(x)
        
    for i in arr:           # Loop 2: O(N²)
        for j in arr:
            print(i, j)
            
# Total operations = N + N²  --->  Big O = O(N²)
```

---

### Rule 3: Add vs Multiply

- **Add** operations if steps execute sequentially: O(A + B)
- **Multiply** operations if steps are nested: O(A times B)

```python
# Adding: Sequential loops over different inputs
def process_two_inputs(arrA, arrB):
    for a in arrA: print(a)  # O(A)
    for b in arrB: print(b)  # O(B)
    # Total = O(A + B)

# Multiplying: Nested loops over different inputs
def combine_two_inputs(arrA, arrB):
    for a in arrA:          # Outer loop: A
        for b in arrB:      # Inner loop: B
            print(a, b)
    # Total = O(A × B)
```

---

### Rule 4: Analyzing Multi-Step Loops

Watch out for how loop variables change!

```python
# Example A: Incrementing loop variable -> O(N)
i = 0
while i < n:
    i += 1

# Example B: Doubling loop variable -> O(log N)
i = 1
while i < n:
    i *= 2

# Example C: Halving loop variable -> O(log N)
i = n
while i > 0:
    i = i // 2
```

---

## 7. Data Structures & Algorithms Cheatsheet

### Data Structures Operations

| Data Structure | Access | Search | Insertion | Deletion | Space Complexity |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Array** | O(1) | O(N) | O(N) | O(N) | O(N) |
| **Dynamic Array / List** | O(1) | O(N) | O(1) amortized | O(N) | O(N) |
| **Singly Linked List** | O(N) | O(N) | O(1) (at head) | O(1) (at head) | O(N) |
| **Stack** | O(N) | O(N) | O(1) (push) | O(1) (pop) | O(N) |
| **Queue** | O(N) | O(N) | O(1) (enqueue) | O(1) (dequeue) | O(N) |
| **Hash Table** | N/A | O(1) avg | O(1) avg | O(1) avg | O(N) |
| **Binary Search Tree** | O(log N) avg | O(log N) avg | O(log N) avg | O(log N) avg | O(N) |
| **Red-Black / AVL Tree** | O(log N) | O(log N) | O(log N) | O(log N) | O(N) |

---

### Common Sorting Algorithms

| Algorithm | Best Time | Average Time | Worst Time | Auxiliary Space | Stable? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Bubble Sort** | O(N) | O(N^2) | O(N^2) | O(1) | Yes |
| **Selection Sort** | O(N^2) | O(N^2) | O(N^2) | O(1) | No |
| **Insertion Sort** | O(N) | O(N^2) | O(N^2) | O(1) | Yes |
| **Merge Sort** | O(N log N) | O(N log N) | O(N log N) | O(N) | Yes |
| **Quick Sort** | O(N log N) | O(N log N) | O(N^2) | O(log N) stack | No |
| **Heap Sort** | O(N log N) | O(N log N) | O(N log N) | O(1) | No |

---

## 8. Interactive Practice & Tricky Examples

Test your complexity knowledge with these tricky code snippets!

### Quiz 1: What is the Time Complexity?

```python
def mystery_1(n):
    count = 0
    i = 1
    while i < n:
        j = 0
        while j < i:
            count += 1
            j += 1
        i *= 2
    return count
```

<details>
<summary>🔍 <b>Click to reveal answer</b></summary>

**Answer:** O(N)

**Explanation:**
- Inner loop runs i times.
- i values across outer iterations: 1, 2, 4, 8, 16, dots, N.
- Total operations = 1 + 2 + 4 + 8 + dots + 2^k where 2^k approx N.
- The sum of geometric series 1 + 2 + 4 + dots + N = 2N - 1.
- Dropping constant factor yields **O(N)**.
</details>

---

### Quiz 2: What is the Time & Space Complexity?

```python
def mystery_2(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    return mystery_2(arr[:mid])
```

<details>
<summary>🔍 <b>Click to reveal answer</b></summary>

**Answer:**
- **Time Complexity:** O(N)
- **Space Complexity:** O(N)

**Explanation:**
- Slicing `arr[:mid]` takes O(N/2) = O(N) time and creates a new array of size N/2 in memory.
- Recurrence relation: T(N) = T(N/2) + O(N).
- By Master Theorem or iteration: N + N/2 + N/4 + dots = 2N implies O(N) time.
- Memory for sliced arrays plus call stack frames sum up to **O(N)** space.
</details>

---

### Summary Checklist for Problem Solving

When asked for complexity during an interview or code review:

1. 🟢 **Identify the input variables:** Is there 1 array (N), or 2 arrays (A and B), or a matrix (N times M)?
2. 🟢 **Look for loops:** Are they sequential (+) or nested (times)? How are loop counters modified?
3. 🟢 **Examine built-in functions:** Methods like `list.sort()`, `in` array lookup, string slicing `str[a:b]`, `dict.keys()`, or `sum()` add hidden operations!
4. 🟢 **Account for recursion:** Calculate call stack depth and work performed per frame.
5. 🟢 **Check space usage:** Did you allocate new arrays, hash sets, or matrices?
