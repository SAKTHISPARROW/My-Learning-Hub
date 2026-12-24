# Availability

*Learnings.pdf · Pages 10–19*

## Measuring availability

**Availability** measures how often users can complete an operation. Define success for each operation, including any deadline. A working homepage can hide a broken checkout.

- **Time-based availability** = available time / observed time.
- **Request-based availability** = successful eligible requests / total eligible requests.

The two differ when an outage hits peak traffic. For a time-based objective, multiply the observation period by the allowed failure fraction.

| Availability | Downtime per 30 days | Downtime per 365 days |
| --- | ---: | ---: |
| 99% | 7 h 12 min | 3 d 15 h 36 min |
| 99.9% | 43 min 12 s | 8 h 45 min 36 s |
| 99.99% | 4 min 19 s | 52 min 34 s |
| 99.999% | 26 s | 5 min 15 s |

## Components in series and parallel

When every component must work and failures are independent, multiply their availabilities.

![A request depends on a web server, an app server and a database, each with 99.9 percent availability](../images/system-design/series.png)

Three required components at 99.9% each give `0.999³ ≈ 99.7003%`. Each required dependency adds another way for the operation to fail.

![Either of two application servers can serve the request behind a load balancer](../images/system-design/parallel.png)

If either server can carry the full load, both must fail to lose the app tier. With independent failures, its availability is `1 − (0.001 × 0.001) = 99.9999%`. This excludes the load balancer. A shared power supply or faulty deployment can take down both servers together, invalidating the independence assumption.

## Redundancy and failover

**Failover** redirects work to a healthy replacement. In **active-passive** mode, a standby receives replicated data and takes over when the primary fails.

![A monitor checks the primary and can promote its standby](../images/system-design/active-passive.png)

Recovery includes detection, promotion and rerouting. Prevent the old primary from accepting conflicting writes. Check replication lag to understand which recent writes could be missing.

In **active-active** mode, multiple instances serve requests continuously. This uses capacity during normal operation, but surviving instances need enough spare capacity to absorb the traffic after a failure.

![Two active servers handle customer requests using shared state](../images/system-design/active-active.png)

## Health checks and failure domains

A load balancer periodically checks whether each instance is ready to serve traffic. After repeated failures it removes the instance. Successful checks allow it back into rotation.

![The load balancer routes traffic to the healthy server and skips the failed one](../images/system-design/health-checks.png)

A running process can be stuck. Check useful work, but avoid making every instance fail readiness because one optional dependency is down. Use separate liveness checks to decide when restarting a process would help.

A **failure domain** is a set of resources that can fail together. Spread instances across hosts, then zones, then regions as the outage scenarios require. Cross-region replication adds delay and makes failover more complex.

![Traffic can reach separate application and database deployments across locations](../images/system-design/locations.png)

## Handling overload with queues

A customer needs an order confirmation immediately. The receipt email can arrive later.

![The app saves an order and queues an email for workers to deliver independently](../images/system-design/order-queue.png)

A durable queue absorbs a temporary spike. If 120 jobs arrive each second and workers finish 100, the backlog grows by **1,200 jobs per minute**. Monitor the oldest job’s age, increase processing capacity or slow admission. A queue alone cannot solve sustained overload.

To avoid losing an email job between saving the order and publishing the message, save an outgoing event in the same transaction as the order. A background process publishes it later. This is the **transactional outbox** pattern.
