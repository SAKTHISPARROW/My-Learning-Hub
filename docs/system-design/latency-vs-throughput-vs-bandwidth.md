# Latency vs Throughput vs Bandwidth

*Learnings.pdf · Pages 33–42*

## Latency, throughput and bandwidth

| Metric | Meaning | Typical unit |
| --- | --- | --- |
| Latency | Elapsed time for one operation, including waiting | ms |
| Throughput | Work actually completed per unit of time | requests/s or MB/s |
| Bandwidth | Maximum data rate of a communication link | Mbps or Gbps |

![A client waits for the request to travel, the server to process it and the response to return](../images/system-design/round-trip.png)

**Round-trip time (RTT)** measures travel to a destination and back. A user request may require several network round trips plus application and database work. Distance affects propagation delay, message size affects transmission time, and busy resources add queueing delay.

![End-to-end latency includes time spent at each stage of the request path](../images/system-design/latency-budget.png)

## Tail latency and percentiles

If 99 requests take 20 ms each and one takes 2 seconds, the mean is 39.8 ms. That average hides the two-second wait.

- **P50** is the median. Half of observations finish at or below this value.
- **P95** describes the threshold met by 95% of observations.
- **P99** marks the threshold for 99%. At 10,000 requests/s, the slowest 1% represents about 100 requests every second.

When a page waits for 20 independent calls, each with a 1% chance of exceeding 200 ms, the chance that at least one exceeds 200 ms is `1 − 0.99²⁰ ≈ 18.2%`. A rare delay in one service can be common at the page level.

## Transfer time and bandwidth-delay product

Eight bits make one byte. A 1 Gbps link carries at most 125 MB/s in decimal units. Actual throughput also depends on protocol overhead, congestion and the slowest stage along the path.

![Data travels through network, server and disk stages with different rate limits](../images/system-design/transfer-bottleneck.png)

For a simple exchange on an established connection, estimate **time ≈ RTT + server processing + response size / effective transfer rate**.

With a 100 ms RTT and 125 MB/s effective rate, sending 1 KB takes only 0.008 ms. Removing a round trip saves far more than compressing that tiny payload. Sending 1 GB takes 8 seconds, so reducing the payload matters much more.

The **bandwidth-delay product (BDP)** tells us how much data must be in flight to keep a link busy.

```text
BDP = bandwidth × RTT
    = 125 MB/s × 0.1 s
    = 12.5 MB
```

If TCP allows only 64 KB of unacknowledged data, the window limits throughput to about `64 KB / 0.1 s = 640 KB/s`, roughly 5 Mbps.

## Little's Law

For a stable system over a sufficiently long period, **average requests in the system = throughput × average time in the system**. Include queueing time if you count waiting requests.

| Throughput | Average time | Average requests in flight |
| ---: | ---: | ---: |
| 5,000/s | 20 ms | 100 |
| 5,000/s | 100 ms | 500 |

If a dependency becomes five times slower, sustaining the same throughput requires five times the average concurrency in this example. With a fixed concurrency limit, requests begin to queue. Leave spare capacity for bursts.

## Choosing an optimization

| Symptom | First change to test | Trade-off to watch |
| --- | --- | --- |
| Many sequential calls | Reuse connections and parallelize independent calls | Higher peak load downstream |
| Low write throughput | Batch writes | Items wait for the batch |
| Large responses | Paginate, compress or serve static files through a CDN | CPU cost and cache freshness |
| Slow checkout | Queue nonessential work | Delayed work and duplicate delivery |
| Rising P99 near saturation | Bound queues and apply backpressure | Some callers must slow down or retry later |
