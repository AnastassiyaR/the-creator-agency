// Metrics in the Prometheus text format, kept in memory (reset on restart).
const BUCKETS = [0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10];
// The events stream stays open for minutes, so it would distort response times.
const UNTIMED = new Set(["/events"]);

const requests = new Map<string, number>();
const bucketCounts = BUCKETS.map(() => 0);
let durationSum = 0;
let durationCount = 0;

export function record(
  method: string,
  route: string,
  status: number,
  seconds: number,
) {
  const labels = `method="${method}",route="${route}",status="${status}"`;
  requests.set(labels, (requests.get(labels) ?? 0) + 1);

  if (UNTIMED.has(route)) return;
  durationSum += seconds;
  durationCount += 1;
  BUCKETS.forEach((limit, i) => {
    if (seconds <= limit) bucketCounts[i]! += 1;
  });
}

export function render(): string {
  const duration = "http_request_duration_seconds";
  return [
    "# TYPE http_requests_total counter",
    ...[...requests].map(([l, n]) => `http_requests_total{${l}} ${n}`),
    `# TYPE ${duration} histogram`,
    ...BUCKETS.map((le, i) => `${duration}_bucket{le="${le}"} ${bucketCounts[i]}`),
    `${duration}_bucket{le="+Inf"} ${durationCount}`,
    `${duration}_sum ${durationSum}`,
    `${duration}_count ${durationCount}`,
    "# TYPE process_resident_memory_bytes gauge",
    `process_resident_memory_bytes ${process.memoryUsage.rss()}`,
    "# TYPE process_start_time_seconds gauge",
    `process_start_time_seconds ${Math.floor(Date.now() / 1000 - process.uptime())}`,
    "",
  ].join("\n");
}
