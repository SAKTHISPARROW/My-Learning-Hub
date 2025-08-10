# Operating Systems

## 🧠 Introduction

In an operating system, **multiple processes** often run **concurrently** (at the same time or seemingly at the same time). Within each process, there can also be **multiple threads** running independently. This makes systems more efficient, but also introduces a challenge: **resource sharing**.

> **_Concurrency:_**  Multiple tasks progress at the same time (but not necessarily running at the same instant).

> **_Parallelism:_**  Multiple tasks actually run at the same time, on multiple processors or cores.

## 🔄 Shared Resources

Some system resources—like files, printers, memory, or variables—are **shared among processes**. When multiple processes or threads try to **access these resources**, we need to **control how and when** they do it.

- Sometimes, **multiple processes can access a resource at the same time** (e.g., reading a file).
- Other times, they **must take turns** (e.g., writing to a file or updating a shared variable), because simultaneous access could lead to **errors or data corruption**.

## 🔐 Why Synchronization?

To avoid problems like:
- **Race conditions**: When multiple threads access shared data at once and timing affects result
- **Inconsistent data**
- **Deadlocks**

we need a mechanism to **coordinate** the access to these shared resources. This is where **synchronization** comes in.

## 🧰 Synchronization Tools

Two primary tools provided by operating systems for synchronization are:

### 1. **Mutex (Mutual Exclusion)**  
A **mutex** ensures that **only one thread or process** can access a critical section (shared resource) at a time. Think of it like a **lock** — only one can hold it at a time.

### 2. **Semaphore**  
A **semaphore** is more flexible. It can allow **multiple threads** to access the resource, based on a counter. It's like a room with **limited seats** — only a fixed number of people can enter.

---

With these tools, we can ensure **safe and predictable behavior** when processes or threads work with shared data.

### Reference

[1]: [Mutex vs Semaphore](https://freedium.cfd/https://iorilan.medium.com/they-asked-me-this-question-whats-the-difference-between-mutex-and-semaphore-during-an-interview-d862bb053f86)

[2]: [Mutex and Semaphore](https://medium.com/@irfanhaydararman/mutex-and-semaphore-e223321ddd7c)
