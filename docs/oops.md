# Object-Oriented Programming (OOP) – Introduction

Object-Oriented Programming, or **OOP**, is a popular programming approach designed to handle the complexity of building large and maintainable software systems.

As programs grow bigger, it becomes harder to manage and make changes without accidentally breaking other parts of the code. Even a small change in one place could lead to unexpected errors in completely different areas. This is because everything is often connected in complex ways.

To solve this problem, programmers needed a better structure — one that allowed them to:

- Organize code into smaller, independent units
- Keep related data and behaviors grouped together
- Make changes in one part of the program without affecting the whole system

This led to the idea of **Object-Oriented Programming**, where code is organized around **objects** — small, self-contained units that hold data and can perform actions.

With OOP, programs are built by making these objects work together, rather than writing one big block of code. It makes software easier to understand, extend, test, and maintain.

In the next sections, we’ll look at key OOP concepts and see simple examples to understand how they work.

# Classes and Objects

In Object-Oriented Programming (OOP), everything revolves around **objects**. But before we can create an object, we need a **class**.

### What is a Class?

A **class** is like a **blueprint** or **template** for creating objects.

For example:
- You can have a `Car` class that defines what all cars have (like `color`, `model`, `speed`) and what they can do (like `start`, `stop`, `accelerate`).
- But it doesn’t represent any specific car yet — it's just the idea or design of a car.

### What is an Object?

An **object** is a **specific instance** of a class. It's like a real car built from the blueprint.

You can create multiple objects from the same class:

```python
# Python
class Car:
    def __init__(self, model, color):
        self.model = model
        self.color = color

    def drive(self):
        print(f"{self.model} is driving.")

# Creating objects
car1 = Car("Tesla", "Red")
car2 = Car("Toyota", "Blue")

car1.drive()  # Output: Tesla is driving.
car2.drive()  # Output: Toyota is driving.
```

# Encapsulation

**Encapsulation** is one of the core ideas in Object-Oriented Programming (OOP). It means **grouping together** the data and the actions (methods) that work on that data into a **single unit**, usually an **object**.

Think of it as putting everything related to a task or concept inside one container — the object.

### Why Encapsulation?

Encapsulation helps us:

- **Keep code organized and modular**
- **Protect data** from being changed accidentally
- **Hide complex details** and expose only what's needed

### Real-Life Example: A Banking App

Imagine you're building a simple banking application. You need to manage:

- Data like account number, balance, account type (for each bank account)
- Actions like open account, withdraw money, deposit money

Now, it would **not** make sense to withdraw money from a user — you should withdraw from the **account**, right?

So, it’s logical to group all **account-related data and actions** inside an `Account` object, and all **user-related data and actions** inside a `User` object.

This is encapsulation — grouping **related data and behavior** together into objects.

### Access Control (Hiding Data)

Encapsulation also means **hiding the internal details** of how something works. You don’t want other parts of your program to directly change important data like an account balance. Instead, you provide **methods (like `withdraw` or `deposit`)** that allow controlled access to that data.

This prevents accidental or incorrect changes and makes your code more secure and easier to manage.

> In languages like Ruby, Python, and Java, you can restrict access to certain data or methods using things like `private` or `protected`. This is part of encapsulation too.

---

# Polymorphism

**Polymorphism** means **"many forms"**. In OOP, it allows **different objects to respond to the same method name in their own way**.

### Simple Example

Suppose you have a method that calls `.move` on an object. You can pass different objects to this method:

- A `Car` object might move by driving
- A `Human` object might move by walking
- A `Fish` object might move by swimming

All of them have their own version of the `.move` method, but they can all be used in the same way — by calling `.move`.

### Why Is This Useful?

Polymorphism lets you:

- Write **flexible and reusable code**
- Treat different types of objects in a **consistent way**
- Focus on what objects **do**, not how they do it

With polymorphism, your code becomes easier to extend and adapt to new situations — you can add new object types without changing existing code, as long as they follow the expected interface (like having a `.move` method).

---

> In upcoming sections, we'll see real code examples that demonstrate how encapsulation and polymorphism work in practice.

# Inheritance

**Inheritance** is one of the core principles of Object-Oriented Programming (OOP). It allows one class to **reuse the properties and methods** of another class.

Think of it like this: a child inherits traits from their parents. Similarly, in OOP, a **child class** (also called a **subclass**) inherits from a **parent class** (also called a **superclass**).

This helps in:

- **Code reusability** – common functionality is written once in the parent class and reused in child classes.
- **Organization** – classes can be structured in a logical hierarchy.

---

### Example Scenario

Let’s say we have a base class `Vehicle` which has general methods like `start` and `stop`. We can then create a `Car` class that inherits from `Vehicle` and adds its own behavior.

### 🐍 Python Example:

```python
class Vehicle:
    def start(self):
        print("Vehicle started")

    def stop(self):
        print("Vehicle stopped")

class Car(Vehicle):
    def drive(self):
        print("Car is driving")

my_car = Car()
my_car.start()   # Inherited from Vehicle
my_car.drive()   # Defined in Car
```
