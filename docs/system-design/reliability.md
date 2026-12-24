# Reliability

*Learnings.pdf · Pages 20–25*

## What counts as success?

**Reliability** is the ability to perform the intended function correctly over time. A balance endpoint can respond quickly with HTTP 200 and still return the wrong amount.

| Property | Question to ask about a transfer |
| --- | --- |
| Availability | Can the customer submit it now? |
| Reliability | Does the correct amount move exactly once? |
| Fault tolerance | Can processing continue if one replica fails? |
| Durability | Will a confirmed transfer survive a disk failure? |

## Measuring reliability

| Metric | Calculation | Example |
| --- | --- | --- |
| Mean time between failures (MTBF) | Operating time / failures | 10,000 operating hours / 5 = 2,000 hours |
| Mean time to recovery (MTTR) | Total downtime / incidents | 10 hours / 5 = 2 hours |
| Error rate | Failed requests / total requests | 50 / 10,000 = 0.5% |
| Data correctness | Check business rules against stored outcomes | Each debit has a matching credit |

Recovery time includes detection, diagnosis, repair and verification. Software bugs, configuration mistakes and operator errors can affect every replica at once. Roll changes out gradually, monitor outcomes and keep a tested rollback procedure.

## Graceful degradation and circuit breakers

If a recommendation service slows down, callers hold connections while waiting. New requests queue up and retries add pressure. This is a **cascading failure**.

![When personalized recommendations fail, the page serves a default selection](../images/system-design/fallback.png)

**Graceful degradation** preserves the essential operation. Show popular items when recommendations fail. If payment status is unknown, show a pending state and reconcile it before confirming payment.

A **circuit breaker** limits calls to a failing dependency.

![The breaker moves from closed to open after failures and uses half-open probes to test recovery](../images/system-design/circuit-breaker.png)

1. **Closed** allows calls and tracks failures over a window.
2. **Open** fails fast or uses a fallback once the threshold is crossed.
3. **Half-open** allows a few probes after a cooldown. Success closes the circuit. Further failure opens it again.

Give each call a timeout within the overall request deadline. Retry transient failures only when safe, with a limit, increasing delays and random jitter so callers do not retry together.

## Idempotency

A bank commits a $100 transfer, but the response is lost. The client cannot tell whether the money moved. **Idempotency** means repeating the same operation has the same intended effect as performing it once.

![A client retries a transfer using the same ID after a lost response and only one transfer is recorded](../images/system-design/idempotent-transfer.png)

The client reuses the same key, such as `abc123`, for every attempt. The server scopes it to the customer, enforces uniqueness and records the result with the transfer in one transaction. A duplicate returns the recorded outcome. Reject reuse of the key with different transfer details.
