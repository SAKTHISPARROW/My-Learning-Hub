# Scalability

*Learnings.pdf · Pages 1–9*

## Scalability and bottlenecks

**Scalability** is the ability to handle more work by adding resources. Before adding machines, describe the workload.

| Measure | Example | What to investigate |
| --- | --- | --- |
| Arrival rate | 1,000 requests per second (RPS) | Which endpoints receive the traffic? |
| Concurrency | 20,000 people online | How many connections and active requests do they hold? |
| Data volume | 2 TB of profiles, posts and images | Which data needs fast access? |

A profile read might need one indexed lookup. A feed combines and sorts many records. A video upload can keep a CPU busy transcoding long after the request ends. Equal request counts can mean very different resource needs.

![Measure load, find the bottleneck, change one component and measure again](../images/system-design/measurement.png)

The **bottleneck** is the resource currently limiting throughput. If requests spend most of their time waiting for a database scan, check the query plan and indexes first. Repeat the same load test after the change. The database may now keep up while application CPUs saturate.

## Scaling up and out

| | Vertical scaling (up) | Horizontal scaling (out) |
| --- | --- | --- |
| Change | Give one machine more CPU, memory or faster storage | Add machines and distribute work |
| Advantage | Usually requires few application changes | Add capacity incrementally and route around failures |
| Limit | Hardware ceiling and possible downtime during upgrades | Coordination, routing and shared state |

When the app and database compete for memory, move them to separate hosts. The database can use RAM for frequently accessed pages while the app gets more CPU. Each query now crosses a network, so watch round trips.

![Application and database use separate machines with different resource allocations](../images/system-design/separate-database.png)

When application CPU becomes the limit, put a **load balancer** in front of multiple servers. It can rotate requests among healthy instances or prefer the one with fewer active connections. All instances still share the database.

![A load balancer distributes traffic across three application servers sharing one database](../images/system-design/load-balancing.png)

## Stateless application servers

Suppose login reaches server 1, which keeps the session in memory. The next request reaches server 2. The user has a valid session ID, but server 2 has no matching record.

![A user logs in on one server and appears logged out on another](../images/system-design/local-session.png)

**Sticky sessions** route the user back to server 1. This complicates balancing and loses the session if that server fails. A **stateless** app keeps the information needed across requests outside the individual process. Any instance can read the session from a shared store and retrieve uploaded files from object storage.

![Interchangeable application servers share Redis sessions and object storage](../images/system-design/shared-state.png)

## Caching

A **cache** keeps frequently requested data close to the application. With **cache-aside**, the application manages the lookup.

1. Look up `profile:42` in the cache. On a hit, return the value.
2. On a miss, read the profile from the database.
3. Store the result with a time to live (TTL) and return it.
4. After a profile update commits, invalidate or refresh the cached entry.

Expiration limits how long an old entry can linger. A concurrent read can still put stale data back after invalidation. For a decision that requires the latest value, read from an authoritative source with the required consistency.

At 1,000 profile reads/s and a 90% hit rate, about **100 reads/s** reach the database. A cold cache can send all 1,000 there. Combine concurrent misses for the same key and stagger expirations to reduce sudden bursts.

![The application hashes each key to select a cache node](../images/system-design/cache-cluster.png)

Distributing keys across cache nodes increases total memory. One extremely popular key can still overload its owner. [Consistent hashing](./consistent-hashing) helps when the set of nodes changes.

## Read replicas and sharding

**Read replicas** copy changes from a primary database. Send writes to the primary and distribute eligible reads across replicas. This helps even when users request different records and cache hits are rare.

![Writes go to the primary while reads can use either replica](../images/system-design/read-replicas.png)

With asynchronous replication, a user who just edited their name might see the old name. Route the follow-up read to the primary or wait until the replica has applied that write.

**Sharding** splits records among databases. For example, route user IDs 1 through 1,000,000 to shard 1 and the next million to shard 2. Each shard handles its own writes and can have its own replicas.

![A router uses the user ID to choose a database shard](../images/system-design/sharding.png)

Choose a shard key that spreads traffic and keeps related queries together. Sequential IDs can send every new signup to the newest shard. A report across all users now needs results from every shard.
