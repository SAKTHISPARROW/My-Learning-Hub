# CAP Theorem

*Learnings.pdf · Pages 52–55*

## A price update during a network partition

Two regions store a product price of $50. An administrator updates the price to $60 in Region A and receives confirmation. Before replication completes, the link between the regions fails.

![Region A confirms a new price while Region B still holds the previous price](../images/system-design/price-partition.png)

A customer now asks Region B for the price. B cannot tell whether A accepted an update. Both regions are running and reachable by their local customers.

## The three guarantees

- **Consistency (C)** means linearizability. Operations behave as if they occurred in a single order that respects real time. A read starting after the confirmed update must see $60 or a later write.
- **Availability (A)** means every request received by a non-failing node eventually gets a valid response. An error refusing the operation does not count.
- **Partition tolerance (P)** means the design accounts for communication loss between groups of nodes, even when the disruption lasts indefinitely.

CAP consistency concerns the ordering and visibility of operations. **ACID consistency** concerns preserving database rules across transactions, such as keeping debits and credits balanced.

## What can Region B do?

![Region B can serve the old price or decline the read until it can establish the current price](../images/system-design/cap-choice.png)

| Decision during the partition | Customer experience | Guarantee sacrificed |
| --- | --- | --- |
| Preserve consistency (CP) | B waits for communication or rejects the read | Availability for that request |
| Preserve availability (AP) | B returns its local price of $50 | Linearizability because $60 was already confirmed |

The choice depends on the operation. A catalog might tolerate an older displayed price. Checkout can require an authoritative price check and ask the customer to confirm any change before charging them.

**Why “pick two” is misleading:** A network split can happen even if the application never planned for one. During that split, the isolated node cannot guarantee both a current answer and a successful response. When communication works, the system can provide both, although coordination still takes time.
