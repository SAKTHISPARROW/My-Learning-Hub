# Consistent Hashing

*Learnings.pdf · Pages 43–51*

## Why modulo hashing reshuffles keys

Suppose a cache uses `hash(key) % node_count`. The same key always reaches the same node while the membership stays fixed.

![A request is routed to one of five cache servers using a hash remainder](../images/system-design/modulo.png)

| Hash | Five nodes | Six nodes | Moved? |
| ---: | --- | --- | --- |
| 42 | S2 | S0 | Yes |
| 91 | S1 | S1 | No |
| 17 | S2 | S5 | Yes |

For uniformly distributed hashes, moving from five to six nodes changes about five sixths of the assignments. The new owners see cache misses even though the old owners may still hold the values.

## Walking the hash ring

Hash both keys and servers into the same circular space. Here the positions run from 0 to 999. Walk clockwise from a key until the first server at or after its position. Wrap to the beginning if necessary.

![Keys at 250 and 620 reach S1 and S3, while 950 wraps to S0](../images/system-design/hash-ring.png)

| Server | Position | Owned positions |
| --- | ---: | --- |
| S0 | 100 | 901–999 and 0–100 |
| S1 | 300 | 101–300 |
| S2 | 500 | 301–500 |
| S3 | 700 | 501–700 |
| S4 | 900 | 701–900 |

Store the positions in sorted order. A binary search finds the first position greater than or equal to the key hash in `O(log N)` time for N positions. All clients need a consistent view of membership and the same hash function.

## Adding and removing nodes

![Adding a server between existing positions changes ownership for a limited range](../images/system-design/ring-change.png)

- **Add S5 at 400.** Positions 301–400 move from S2 to S5. Key 350 moves, while 450 stays on S2.
- **Remove S4 at 900.** Positions 701–900 wrap around to S0. Key 850 moves, while 620 stays on S3.

With balanced ownership, adding one server to N servers moves roughly `1 / (N + 1)` of the keys on average. In this particular insertion, S5 takes 100 of 1,000 positions, or 10%.

**Changing ownership does not transfer data.** A cache can refill on demand. Persistent storage needs a migration plan to copy records, catch up concurrent writes and verify the new owner before retiring the old copy.

## Virtual nodes and replication

![Multiple positions per physical server spread ownership around the ring](../images/system-design/virtual-nodes.png)

A **virtual node** is one of several ring positions assigned to the same physical server. Many small ranges smooth out uneven gaps. Larger servers can receive more positions. A single hot key still maps to one primary owner.

For replication, continue clockwise until you have enough **distinct physical servers**. Skip virtual nodes belonging to servers already selected. Spread copies across failure domains where possible.

Use consistent hashing when membership changes frequently and moving keys is expensive. Fixed partitions offer another approach. Hash each key into a stable partition, then update a partition-to-server table when capacity changes.
