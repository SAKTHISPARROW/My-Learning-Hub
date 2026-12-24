# Single Point of Failure

*Learnings.pdf · Pages 26–32*

A **single point of failure** is a component whose failure alone prevents a required operation from meeting its target. Start with one user action and trace every dependency.

![Two application servers still depend on a single load balancer and a single primary database](../images/system-design/spof.png)

## Trace runtime and recovery dependencies

The **runtime path** includes everything needed to serve the request. The **recovery path** includes everything needed to restore service. A deployment tool may be absent from the runtime path yet essential for rolling back a bad release.

| Dependency | Failure to test | Possible mitigation |
| --- | --- | --- |
| Load balancer or DNS | Healthy servers become unreachable | Redundant routing and tested failover |
| Database primary | Writes stop | Promote a replica and redirect clients |
| Cache | All reads fall through to the database | Limit concurrent misses and test cold starts |
| Shared network gateway | All instances lose outbound access | Independent routes across zones |
| Credentials or configuration | A bad update reaches every instance | Staged rollouts and a recovery access procedure |

## Test the fallback

![Multiple load balancers can reach the same pool of application servers](../images/system-design/redundant-routing.png)

For each dependency, ask what happens if it stops, slows down or returns bad data. In a controlled test, remove an instance under realistic load. Check user-visible errors, remaining capacity, alert delivery and time to recover.

**Replication** keeps another copy ready for failover. An accidental deletion can propagate to all copies. Keep independent backups and practice restoring them.

- **Recovery time objective (RTO)** sets the target time to restore service.
- **Recovery point objective (RPO)** sets how much recent data loss is acceptable, measured in time.

Write a runbook covering detection, failover, verification and return to normal operation. For each remaining risk, decide whether to add redundancy, provide a reduced service or accept the downtime given its cost and impact.
