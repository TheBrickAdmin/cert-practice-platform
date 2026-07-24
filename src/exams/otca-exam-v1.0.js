// OTCA - OpenTelemetry Certified Associate v1.0
// AI-generated content - verify against official OpenTelemetry documentation (https://opentelemetry.io/docs/)
// Created: 2026-07-24

const otcaExamInfo = {
    id: 'otca-v1.0',
    name: 'OTCA - OpenTelemetry Certified Associate',
    description: 'Practice exam for the OpenTelemetry Certified Associate (OTCA) certification covering fundamentals of observability, the OpenTelemetry API and SDK, the OpenTelemetry Collector, and maintaining and debugging observability pipelines.',
    version: '1.0',
    totalQuestions: 100,
    passingScore: 75,
    topics: [
        'Fundamentals of Observability',
        'The OpenTelemetry API and SDK',
        'The OpenTelemetry Collector',
        'Maintaining and Debugging Observability Pipelines'
    ],
    difficulty: 'Beginner to Intermediate',
    lastUpdated: '2026-07-24'
};

// Topic mappings for detailed scoring (question numbers per topic, aligned to official exam weights)
const otcaTopicMappings = {
    'Fundamentals of Observability': [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],
    'The OpenTelemetry API and SDK': [19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],
    'The OpenTelemetry Collector': [65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],
    'Maintaining and Debugging Observability Pipelines': [91,92,93,94,95,96,97,98,99,100]
};

const otcaQuestions = [
    // ===== Fundamentals of Observability (Q1-18) =====
    {
        id: 1,
        question: "Which set represents the three primary telemetry signals often described as the pillars of observability?",
        options: [
            "Metrics, events, and alerts",
            "Dashboards, traces, and logs",
            "Traces, metrics, and logs",
            "Spans, gauges, and counters"
        ],
        answer: "Traces, metrics, and logs",
        explanation: "OpenTelemetry describes traces, metrics, and logs as the core signals used to observe a system. Baggage is a supporting concept and profiles are an emerging signal, but traces, metrics, and logs are the foundational trio."
    },
    {
        id: 2,
        question: "How does OpenTelemetry describe observability?",
        options: [
            "The ability to understand a system's internal state by examining the telemetry it produces",
            "A live dashboard that continuously renders CPU, memory, and disk usage for every single host",
            "A load-testing practice for measuring the maximum sustainable throughput of a service",
            "A transport protocol that encrypts all of the traffic exchanged between microservices"
        ],
        answer: "The ability to understand a system's internal state by examining the telemetry it produces",
        explanation: "Observability is the ability to understand the internal state of a system from its external outputs (its telemetry). Dashboards and load tests are tools or activities, not the definition of observability itself."
    },
    {
        id: 3,
        question: "Which statement best describes a log in OpenTelemetry?",
        options: [
            "A numeric measurement captured repeatedly at runtime over time",
            "A timestamped record of an event, optionally with structured attributes",
            "The end-to-end path of a request flowing across many services",
            "A key-value pair propagated between services with the context"
        ],
        answer: "A timestamped record of an event, optionally with structured attributes",
        explanation: "A log is a recording of an event with a timestamp and optional structured attributes. A numeric measurement is a metric, a request path is a trace, and propagated key-value pairs describe baggage."
    },
    {
        id: 4,
        question: "A distributed trace is best described as:",
        options: [
            "A single numeric sample paired with a timestamp and some labels",
            "A configuration file describing the collector's receivers and exporters",
            "An immutable key-value store shared across the participating services",
            "A collection of spans representing a request's path through a system"
        ],
        answer: "A collection of spans representing a request's path through a system",
        explanation: "A trace is made up of spans, each representing a unit of work, that together show how a request travels through a distributed system. The other options describe metrics, configuration, and shared state."
    },
    {
        id: 5,
        question: "What is the purpose of OpenTelemetry semantic conventions?",
        options: [
            "To define standardized names and attributes so telemetry is consistent across languages and vendors",
            "To compress telemetry payloads so they use less network bandwidth when exported to a backend",
            "To encrypt attribute values that might contain passwords or other kinds of sensitive information",
            "To schedule how frequently the SDK exports its metrics and flushes its spans to the collector"
        ],
        answer: "To define standardized names and attributes so telemetry is consistent across languages and vendors",
        explanation: "Semantic conventions standardize the naming of spans, metrics, logs, and attributes so that telemetry is portable and consistently interpretable across languages, tools, and backends. They are unrelated to compression, encryption, or export scheduling."
    },
    {
        id: 6,
        question: "According to current stable semantic conventions, which attribute represents the HTTP request method on a span?",
        options: [
            "http.verb",
            "request.method.name",
            "http.request.method",
            "http.method.type"
        ],
        answer: "http.request.method",
        explanation: "The stable HTTP semantic conventions define http.request.method (for example, GET or POST). The other names are not part of the specification."
    },
    {
        id: 7,
        question: "Which attribute identifies the logical name of a service and is part of its Resource?",
        options: [
            "host.name",
            "service.name",
            "process.executable.name",
            "telemetry.sdk.name"
        ],
        answer: "service.name",
        explanation: "service.name is a required Resource attribute that identifies the logical service producing telemetry. host.name, process.executable.name, and telemetry.sdk.name describe other aspects of the environment."
    },
    {
        id: 8,
        question: "What is 'automatic' (zero-code) instrumentation in OpenTelemetry?",
        options: [
            "Writing explicit span-creation code by hand throughout an application's whole codebase",
            "A collector feature that automatically generates extra metrics from the spans it receives",
            "A backend product feature that automatically builds dashboards from received telemetry",
            "Capturing telemetry without modifying source code, typically via agents or instrumentation libraries"
        ],
        answer: "Capturing telemetry without modifying source code, typically via agents or instrumentation libraries",
        explanation: "Automatic (zero-code) instrumentation adds telemetry without changing application source, usually through an agent or auto-instrumentation packages that hook into common libraries. Writing explicit spans is manual instrumentation."
    },
    {
        id: 9,
        question: "What is an instrumentation library?",
        options: [
            "A library that produces telemetry for a specific framework or technology, such as an HTTP client",
            "The vendor backend service that receives, stores, and then indexes all of the telemetry data",
            "A command-line tool that validates and lints the OpenTelemetry collector configuration files",
            "The pipeline component that compresses and then encrypts telemetry just before it is exported"
        ],
        answer: "A library that produces telemetry for a specific framework or technology, such as an HTTP client",
        explanation: "An instrumentation library generates telemetry for a particular library or framework (for example, a web server or database client) so users do not have to instrument it by hand. It is not a backend, linter, or encryption component."
    },
    {
        id: 10,
        question: "Which statement about combining automatic and manual instrumentation is correct?",
        options: [
            "They cannot be used together within the same running application under any conditions",
            "Enabling manual instrumentation will always disable any automatic instrumentation present",
            "You can add manual (custom) spans alongside automatic instrumentation to enrich telemetry",
            "Automatic instrumentation must be fully removed before you add any custom spans of your own"
        ],
        answer: "You can add manual (custom) spans alongside automatic instrumentation to enrich telemetry",
        explanation: "A common pattern is to use automatic instrumentation for broad coverage and add manual spans and attributes for application-specific detail. The two approaches are complementary and work together."
    },
    {
        id: 11,
        question: "A key benefit of adopting OpenTelemetry across all signals is that:",
        options: [
            "It completely removes the need to run any dedicated observability backend at all",
            "Signals can be correlated (linking logs and metrics to a trace) for faster root-cause analysis",
            "It guarantees that properly instrumented applications will basically never fail in production",
            "It automatically reduces the organization's overall infrastructure costs down to almost nothing"
        ],
        answer: "Signals can be correlated (linking logs and metrics to a trace) for faster root-cause analysis",
        explanation: "Because OpenTelemetry shares context and resource information across signals, you can correlate traces, metrics, and logs to diagnose issues faster. It does not eliminate backends, prevent failures, or make infrastructure free."
    },
    {
        id: 12,
        question: "The RED method for monitoring services focuses on which measurements?",
        options: [
            "Utilization, Saturation, and Errors on resources",
            "Reads and Deletes only",
            "Requests, Endpoints, and Deployments in the pipeline",
            "Rate, Errors, and Duration"
        ],
        answer: "Rate, Errors, and Duration",
        explanation: "RED stands for Rate (requests per second), Errors, and Duration (latency), and is well suited to request-driven services. Utilization, Saturation, and Errors describe the USE method, which targets resources."
    },
    {
        id: 13,
        question: "What does a Service Level Indicator (SLI) represent?",
        options: [
            "A quantitative measure of some aspect of service level, such as request latency or error rate",
            "A legally binding contract that is signed with an external cloud infrastructure provider today",
            "The maximum number of spans that one collector instance is able to process each second under load",
            "A saved dashboard layout definition that is reused across several different observability teams"
        ],
        answer: "A quantitative measure of some aspect of service level, such as request latency or error rate",
        explanation: "An SLI is a measured value of service quality (for example, latency or error ratio). SLOs are the targets set on SLIs, and SLAs are the agreements built on them; none of these are dashboards or contracts in the sense the distractors describe."
    },
    {
        id: 14,
        question: "Which signal is most appropriate for efficiently tracking the total number of HTTP requests served over time in an aggregatable way?",
        options: [
            "Traces",
            "Logs",
            "Metrics",
            "Baggage"
        ],
        answer: "Metrics",
        explanation: "Metrics are numeric measurements aggregated over time and are ideal for counting requests efficiently. Traces and logs capture per-event detail with more overhead, and baggage is contextual data, not a measurement."
    },
    {
        id: 15,
        question: "Why are stable semantic conventions valuable to observability backends?",
        options: [
            "They make the telemetry payloads noticeably smaller than a plain JSON encoding would",
            "Backends can reliably build queries and dashboards because attribute names are predictable",
            "They completely remove the need for any context propagation between distributed services",
            "They force every observability vendor to adopt exactly the same underlying storage engine"
        ],
        answer: "Backends can reliably build queries and dashboards because attribute names are predictable",
        explanation: "Predictable attribute names let backends and tools build reusable queries, dashboards, and alerts across services and vendors. Conventions do not dictate payload size, storage engines, or replace propagation."
    },
    {
        id: 16,
        question: "What is OTLP in the OpenTelemetry ecosystem?",
        options: [
            "A programming language used for writing new collectors",
            "A sampling algorithm choosing which traces are recorded",
            "A time-series database used to store metrics long term",
            "The OpenTelemetry Protocol used to transmit telemetry data"
        ],
        answer: "The OpenTelemetry Protocol used to transmit telemetry data",
        explanation: "OTLP (OpenTelemetry Protocol) is the wire protocol used to transmit traces, metrics, and logs between SDKs, collectors, and backends. It is not a language, sampler, or database."
    },
    {
        id: 17,
        question: "Why should you be cautious about adding high-cardinality values such as user IDs as metric attributes?",
        options: [
            "They are rejected outright by the OTLP protocol during the serialization step",
            "They cause distributed traces to lose their parent-child span relationships entirely",
            "They can cause an explosion in time series, increasing memory and storage costs",
            "They are automatically encrypted before export, which slows the whole pipeline down"
        ],
        answer: "They can cause an explosion in time series, increasing memory and storage costs",
        explanation: "Each unique attribute combination creates a distinct time series, so high-cardinality dimensions like user IDs can dramatically increase memory and storage usage. OTLP does not reject them, and they do not affect trace parenting or trigger encryption."
    },
    {
        id: 18,
        question: "What is 'baggage' in OpenTelemetry?",
        options: [
            "Contextual key-value information propagated across services alongside context",
            "A redundant backup copy of telemetry written to local disk for extra safety",
            "The internal queue of spans currently waiting to be exported to a backend",
            "A metric instrument type used specifically for counting discrete events"
        ],
        answer: "Contextual key-value information propagated across services alongside context",
        explanation: "Baggage is user-defined contextual key-value data propagated across service boundaries so downstream services can access it. It is not a backup, an export queue, or a metric instrument."
    },

    // ===== The OpenTelemetry API and SDK (Q19-64) =====
    {
        id: 19,
        question: "What is the distinction between the OpenTelemetry API and the SDK?",
        options: [
            "The API stores and forwards the telemetry data, while the SDK just defines the abstract interfaces",
            "The API defines the interfaces for creating telemetry; the SDK provides the sampling and exporting logic",
            "They are effectively identical, interchangeable terms describing the exact same single component",
            "The API is used only by the Collector, whereas the SDK is used only by the observability backends"
        ],
        answer: "The API defines the interfaces for creating telemetry; the SDK provides the sampling and exporting logic",
        explanation: "The API is a stable set of interfaces that instrumentation calls to create telemetry, while the SDK is the concrete implementation that samples, processes, and exports it. They are separate, complementary layers."
    },
    {
        id: 20,
        question: "If an application uses the OpenTelemetry API but no SDK is configured, what happens?",
        options: [
            "The application fails to start and exits",
            "Telemetry is sent directly to a sensible default backend that gets chosen automatically",
            "The API buffers all of the telemetry in memory until an SDK is eventually added later",
            "The API defaults to a no-op implementation and produces no telemetry"
        ],
        answer: "The API defaults to a no-op implementation and produces no telemetry",
        explanation: "Without an SDK, the API uses a no-op implementation so instrumented code runs safely but emits nothing. This lets library authors depend on the API without forcing telemetry on their users."
    },
    {
        id: 21,
        question: "Which component is the entry point for obtaining tracers in the SDK?",
        options: [
            "TracerProvider",
            "SpanExporter",
            "MeterProvider",
            "ContextManager"
        ],
        answer: "TracerProvider",
        explanation: "The TracerProvider is the factory that creates Tracers, which in turn create spans. The MeterProvider is its equivalent for metrics, and the SpanExporter only sends data onward."
    },
    {
        id: 22,
        question: "An outgoing synchronous HTTP call made by a client should typically be recorded with which span kind?",
        options: [
            "SERVER",
            "INTERNAL",
            "CLIENT",
            "CONSUMER"
        ],
        answer: "CLIENT",
        explanation: "CLIENT represents a synchronous outbound remote call such as an HTTP request. SERVER is the inbound side, INTERNAL is work within a process, and CONSUMER handles asynchronously produced messages."
    },
    {
        id: 23,
        question: "What is the default status of a span that completes without the developer explicitly setting a status?",
        options: [
            "Ok",
            "Error",
            "Failed",
            "Unset"
        ],
        answer: "Unset",
        explanation: "Spans start with a status of Unset, which indicates no explicit judgment was made. Ok is only set when a developer deliberately marks success, and Error indicates a failure; Failed is not a valid status value."
    },
    {
        id: 24,
        question: "What is the purpose of a span link?",
        options: [
            "To replace the parent-child relationship that normally exists inside one single trace",
            "To associate a span with one or more other spans, often across different traces",
            "To encrypt the span's attributes before they are exported onward to the backend",
            "To force the span to always be sampled regardless of the sampler that is in use"
        ],
        answer: "To associate a span with one or more other spans, often across different traces",
        explanation: "Span links express a causal relationship between spans that may live in different traces, such as connecting a batch job to the many requests that triggered it. They complement, rather than replace, normal parent-child relationships."
    },
    {
        id: 25,
        question: "When should you use a span event rather than a span attribute?",
        options: [
            "When you want to mark a meaningful point in time during the span's duration",
            "When the value never changes and has no particular relevance to timing at all",
            "When you need to propagate that value onward to another downstream service",
            "When the value is numeric and is meant to be aggregated over a period of time"
        ],
        answer: "When you want to mark a meaningful point in time during the span's duration",
        explanation: "A span event is a timestamped annotation marking a notable moment within a span. Time-independent metadata belongs in attributes, cross-service data belongs in baggage, and aggregatable numbers belong in metrics."
    },
    {
        id: 26,
        question: "Which instrument is monotonic and should be used for a value that only ever increases, such as total requests served?",
        options: [
            "UpDownCounter",
            "Gauge",
            "Counter",
            "Histogram"
        ],
        answer: "Counter",
        explanation: "A Counter is synchronous and monotonic, accumulating a value that only goes up (like an odometer). UpDownCounters and Gauges can decrease, and Histograms record value distributions."
    },
    {
        id: 27,
        question: "Which instrument is best for analyzing the distribution of request latencies, such as computing percentiles?",
        options: [
            "Histogram",
            "Counter",
            "Gauge",
            "UpDownCounter"
        ],
        answer: "Histogram",
        explanation: "A Histogram aggregates measurements into buckets so you can analyze distributions and estimate percentiles like p95 latency. Counters, Gauges, and UpDownCounters record single accumulating or current values, not distributions."
    },
    {
        id: 28,
        question: "You can only observe the current total memory usage once per collection cycle. Which instrument type fits best?",
        options: [
            "A synchronous Counter",
            "A synchronous Histogram",
            "A synchronous UpDownCounter",
            "Asynchronous (observable) Gauge"
        ],
        answer: "Asynchronous (observable) Gauge",
        explanation: "An asynchronous (observable) Gauge is collected via a callback once per export cycle and captures a current, non-monotonic value such as memory usage. Synchronous instruments require recording each individual measurement as it happens."
    },
    {
        id: 29,
        question: "Which instrument should record a value that can both increase and decrease, such as the number of in-flight requests?",
        options: [
            "Counter",
            "UpDownCounter",
            "Histogram",
            "Monotonic Counter"
        ],
        answer: "UpDownCounter",
        explanation: "An UpDownCounter is non-monotonic and accumulates a value that can rise and fall, which fits active or queued item counts. Counters (including monotonic ones) can only increase, and Histograms track distributions."
    },
    {
        id: 30,
        question: "Under delta aggregation temporality, what does each exported metric data point represent?",
        options: [
            "The cumulative running total accumulated since process start",
            "The single maximum value ever observed for the instrument",
            "The change in value since the previous export interval",
            "A snapshot of the whole histogram bucket configuration"
        ],
        answer: "The change in value since the previous export interval",
        explanation: "Delta temporality reports the change that occurred during each interval and resets afterward. Cumulative temporality, by contrast, reports the running total since the start."
    },
    {
        id: 31,
        question: "How does OpenTelemetry typically correlate a log record with a trace?",
        options: [
            "By matching the log text to the span name",
            "By storing the entire log record inside the active span's attributes",
            "By relying only on the shared service.name resource attribute value",
            "By including the trace ID and span ID on the log record"
        ],
        answer: "By including the trace ID and span ID on the log record",
        explanation: "Logs are correlated to traces by attaching the active trace ID and span ID to the log record, allowing backends to jump from a log line to the corresponding span. Text matching and service.name alone are not reliable correlation mechanisms."
    },
    {
        id: 32,
        question: "What is the role of the OpenTelemetry logs bridge (log appender)?",
        options: [
            "To automatically generate additional metrics based on the overall log volume seen",
            "To route logs from existing logging libraries into the OpenTelemetry log pipeline",
            "To completely replace every one of the existing logging frameworks in the application",
            "To encrypt the log files while they are being stored at rest on the local filesystem"
        ],
        answer: "To route logs from existing logging libraries into the OpenTelemetry log pipeline",
        explanation: "The logs bridge connects popular logging frameworks to OpenTelemetry so their records flow through the OTel log pipeline with trace correlation. It is designed to integrate with existing loggers, not replace them."
    },
    {
        id: 33,
        question: "In the tracing SDK, what is the role of a SpanProcessor?",
        options: [
            "It hooks into span start and end to process spans and forward them to exporters",
            "It samples every incoming HTTP request directly at the external load balancer tier",
            "It defines the semantic conventions that govern how span attributes should be named",
            "It durably stores completed spans in a database for long-term querying much later on"
        ],
        answer: "It hooks into span start and end to process spans and forward them to exporters",
        explanation: "A SpanProcessor receives spans on start/end and passes completed spans to exporters, optionally batching them. It does not perform load-balancer sampling, define conventions, or provide long-term storage."
    },
    {
        id: 34,
        question: "Why is the BatchSpanProcessor generally preferred over the SimpleSpanProcessor in production?",
        options: [
            "It guarantees that no spans will ever be dropped under any circumstances",
            "It disables sampling entirely so that all of the data is always captured",
            "It batches spans and exports them asynchronously, reducing overhead",
            "It encrypts every individual span with a per-trace key before exporting"
        ],
        answer: "It batches spans and exports them asynchronously, reducing overhead",
        explanation: "The BatchSpanProcessor buffers spans and exports them in batches on a background thread, lowering per-span overhead and network calls. The SimpleSpanProcessor exports each span immediately and synchronously, which is heavier."
    },
    {
        id: 35,
        question: "What is the responsibility of an exporter in the SDK pipeline?",
        options: [
            "To create the spans and metric instruments that applications record into",
            "To make the head-based trace sampling decision for each new root span",
            "To propagate the currently active context across process boundaries",
            "To send telemetry to a destination such as a collector or backend"
        ],
        answer: "To send telemetry to a destination such as a collector or backend",
        explanation: "An exporter serializes telemetry and sends it to a destination (for example, an OTLP endpoint on a collector or backend). Creating telemetry, sampling, and propagation are handled by other components."
    },
    {
        id: 36,
        question: "What does a 'head-based' sampling decision mean?",
        options: [
            "The decision is made by the backend only after every span has finally arrived",
            "The sampling decision is made at the start of a trace and propagated to child spans",
            "Only the very last span produced within a trace ends up being sampled at all",
            "The sampling choice is based entirely on the byte size of each span payload"
        ],
        answer: "The sampling decision is made at the start of a trace and propagated to child spans",
        explanation: "Head-based sampling decides whether to record a trace at its start (the head) and propagates that decision downstream. Deciding after collecting all spans is tail-based sampling."
    },
    {
        id: 37,
        question: "Which sampler respects the parent span's sampling decision and falls back to another sampler for root spans?",
        options: [
            "AlwaysOn",
            "AlwaysOff",
            "TraceIdRatioBased",
            "ParentBased"
        ],
        answer: "ParentBased",
        explanation: "The ParentBased sampler honors the incoming parent's sampled flag and delegates to a configured sampler (often TraceIdRatioBased) only when there is no parent. AlwaysOn/AlwaysOff ignore the parent entirely."
    },
    {
        id: 38,
        question: "What does a metric View allow you to configure in the SDK?",
        options: [
            "The specific backend storage engine that will be used to persist all of the metrics",
            "The network port number that the metrics exporter binds to when the process starts",
            "Customizations such as renaming instruments, selecting attributes, or changing aggregation",
            "The probability value that the head-based trace sampler should apply to each new trace"
        ],
        answer: "Customizations such as renaming instruments, selecting attributes, or changing aggregation",
        explanation: "Views let you customize how instruments are exported, including renaming, dropping or keeping specific attributes, and choosing an aggregation. They do not configure storage engines, ports, or trace sampling."
    },
    {
        id: 39,
        question: "Which component in the metrics SDK collects and exports metric data on an interval?",
        options: [
            "A SpanProcessor registered on the configured TracerProvider",
            "MetricReader (for example, a PeriodicExportingMetricReader)",
            "A context Propagator that injects and extracts trace context",
            "A Resource describing the service, host, and other entities"
        ],
        answer: "MetricReader (for example, a PeriodicExportingMetricReader)",
        explanation: "A MetricReader collects metrics from the SDK and, in its periodic exporting form, pushes them to an exporter on a schedule. SpanProcessors handle spans, propagators move context, and Resource describes the producer."
    },
    {
        id: 40,
        question: "What does a Resource represent in OpenTelemetry?",
        options: [
            "The entity producing telemetry, described by attributes such as service.name and host.name",
            "A single individual metric data point that was captured at one specific instant in time",
            "The collector's configured maximum memory usage limit, expressed in mebibytes of RAM",
            "One individual inbound HTTP request as it is being handled by the instrumented service"
        ],
        answer: "The entity producing telemetry, described by attributes such as service.name and host.name",
        explanation: "A Resource is an immutable set of attributes identifying the entity that produced the telemetry, such as a service running on a particular host or container. It is not a data point, config setting, or request."
    },
    {
        id: 41,
        question: "OpenTelemetry SDKs are designed to be extensible. Which of these is a valid extension point?",
        options: [
            "Rewriting the OTLP protocol spec per service",
            "Modifying the W3C Trace Context standard individually for each application",
            "Implementing a custom SpanExporter or SpanProcessor",
            "Changing the immutable SpanContext after the span has already been exported"
        ],
        answer: "Implementing a custom SpanExporter or SpanProcessor",
        explanation: "The SDK exposes well-defined interfaces such as SpanExporter, SpanProcessor, Sampler, and propagator, allowing custom implementations. You do not extend the SDK by rewriting shared standards or mutating immutable span context."
    },
    {
        id: 42,
        question: "Which environment variable sets the endpoint that the OTLP exporter sends data to?",
        options: [
            "OTEL_EXPORTER_OTLP_ENDPOINT",
            "OTEL_EXPORTER_TRACE_URL",
            "OTEL_EXPORTER_COLLECTOR_HOST",
            "OTEL_EXPORTER_BACKEND_ADDRESS"
        ],
        answer: "OTEL_EXPORTER_OTLP_ENDPOINT",
        explanation: "OTEL_EXPORTER_OTLP_ENDPOINT is the standard variable for the OTLP export destination, with signal-specific overrides also available. The other names are not defined by the specification."
    },
    {
        id: 43,
        question: "Which environment variable is the standard way to set the service name?",
        options: [
            "OTEL_SERVICE",
            "OTEL_SERVICE_NAME",
            "SERVICE_IDENTIFIER",
            "OTEL_RESOURCE_NAME"
        ],
        answer: "OTEL_SERVICE_NAME",
        explanation: "OTEL_SERVICE_NAME sets the service.name resource attribute in a convenient, dedicated way. You can also set it via OTEL_RESOURCE_ATTRIBUTES, but the other options are not valid variables."
    },
    {
        id: 44,
        question: "Setting OTEL_TRACES_SAMPLER=parentbased_traceidratio with OTEL_TRACES_SAMPLER_ARG=0.1 achieves what?",
        options: [
            "Caps exports at roughly ten spans per second",
            "Disables sampling entirely so that every single span is always recorded and kept",
            "Samples only those spans that ultimately end in an error status at the trace's end",
            "Samples roughly 10% of root traces while honoring parent decisions"
        ],
        answer: "Samples roughly 10% of root traces while honoring parent decisions",
        explanation: "parentbased_traceidratio follows the parent's decision when present and, for root spans, samples based on the ratio argument, so 0.1 samples about 10% of new traces. It is not a rate limit or an error-only sampler."
    },
    {
        id: 45,
        question: "What is the OpenTelemetry Context primarily used for?",
        options: [
            "Carrying values such as the active span across API boundaries within and between services",
            "Storing already-exported telemetry durably on the local disk so it can be replayed later",
            "Defining the aggregation temporality that the metric instruments should report values with",
            "Compressing the OTLP request payloads before they are transmitted onward over the network"
        ],
        answer: "Carrying values such as the active span across API boundaries within and between services",
        explanation: "Context is an immutable container that carries values like the currently active span so they are available across function calls and, via propagation, across services. It is unrelated to storage, temporality, or compression."
    },
    {
        id: 46,
        question: "During context propagation, what does the 'inject' operation do?",
        options: [
            "Reads the incoming context back out of a request's transport headers",
            "Deletes the currently active span from the surrounding context object",
            "Writes the current context into a carrier such as outgoing HTTP headers",
            "Makes the head-based sampling decision for the trace that is being started"
        ],
        answer: "Writes the current context into a carrier such as outgoing HTTP headers",
        explanation: "Inject serializes the active context into a carrier (for example, adding a traceparent header to an outgoing request). Reading context from a carrier is the extract operation."
    },
    {
        id: 47,
        question: "The W3C traceparent header contains which fields?",
        options: [
            "version, trace-id, parent-id (span-id), and trace-flags",
            "service name, host address, listening port, and transport protocol",
            "record timestamp, severity level, message body, and resource data",
            "counter, gauge, histogram, and summary instrument type identifiers"
        ],
        answer: "version, trace-id, parent-id (span-id), and trace-flags",
        explanation: "The traceparent header encodes version, trace-id, parent-id (the parent span ID), and trace-flags, for example 00-<trace-id>-<span-id>-01. The other options describe log fields or metric types, not the header format."
    },
    {
        id: 48,
        question: "Which context propagation format does OpenTelemetry use by default?",
        options: [
            "The B3 multi-header format from older Zipkin deployments",
            "W3C Trace Context (together with W3C Baggage)",
            "The Jaeger uber-trace-id single-header propagation format",
            "A proprietary binary format defined only by the SDK itself"
        ],
        answer: "W3C Trace Context (together with W3C Baggage)",
        explanation: "OpenTelemetry defaults to the W3C Trace Context specification for trace propagation and W3C Baggage for baggage. B3 and Jaeger formats are supported but must be configured explicitly."
    },
    {
        id: 49,
        question: "Which is a recommended practice when using Baggage?",
        options: [
            "Store credentials directly inside baggage because it is convenient for developers",
            "Place large binary blobs into baggage in order to save space in other systems",
            "Rely on baggage rather than the trace context to establish span parent links",
            "Avoid putting sensitive data in baggage since it may cross trust boundaries"
        ],
        answer: "Avoid putting sensitive data in baggage since it may cross trust boundaries",
        explanation: "Baggage is propagated across services and may be exposed to downstream or untrusted systems, so secrets and PII should not be placed in it. It is also not the mechanism used for span parenting, and large payloads add overhead to every request."
    },
    {
        id: 50,
        question: "What does a zero-code agent such as the OpenTelemetry Java agent do?",
        options: [
            "Replaces the standard JVM with an entirely custom runtime environment",
            "Requires the developer to manually annotate every single method by hand",
            "Attaches to the JVM and injects instrumentation into libraries at runtime",
            "Only works when the target application happens to be written in Kotlin"
        ],
        answer: "Attaches to the JVM and injects instrumentation into libraries at runtime",
        explanation: "The Java agent attaches to the running JVM (via -javaagent) and instruments supported libraries automatically through bytecode injection, requiring no source changes. It does not replace the JVM or require manual annotations."
    },
    {
        id: 51,
        question: "How is a zero-code auto-instrumentation agent typically configured?",
        options: [
            "By first recompiling the entire application from its original source code",
            "Through environment variables and system properties such as OTEL_* settings",
            "By carefully editing the collector's receiver, processor, and pipeline sections",
            "Exclusively through a dedicated graphical user interface control panel of its own"
        ],
        answer: "Through environment variables and system properties such as OTEL_* settings",
        explanation: "Agents are configured externally using OTEL_* environment variables (and, for the JVM, system properties), so no code changes or recompilation are needed. Collector pipelines are unrelated to configuring the agent."
    },
    {
        id: 52,
        question: "What does 'instrumentation scope' identify on emitted telemetry?",
        options: [
            "The physical CPU core on the host that actually produced the data",
            "The exact sampling ratio that was applied to the trace at its start",
            "The network endpoint of the exporter the telemetry was sent through",
            "The name and version of the instrumentation that emitted the telemetry"
        ],
        answer: "The name and version of the instrumentation that emitted the telemetry",
        explanation: "Instrumentation scope records the name and version of the library or module that produced the telemetry, which helps attribute and troubleshoot data. It does not describe hardware, sampling, or exporter endpoints."
    },
    {
        id: 53,
        question: "How does a new child span typically obtain its parent?",
        options: [
            "From the current Context, which holds the active span",
            "By querying the observability backend for the latest span",
            "From a random span that is selected by the configured exporter",
            "From the batch processor running in the downstream collector"
        ],
        answer: "From the current Context, which holds the active span",
        explanation: "When a span is created, the SDK reads the active span from the current Context and uses it as the parent. The backend, exporter, and collector are not involved in establishing parent relationships."
    },
    {
        id: 54,
        question: "What is the purpose of a resource detector in the SDK?",
        options: [
            "To detect and report on spans that were dropped by the exporter under heavy load conditions",
            "To detect sampling errors that occur somewhere within the distributed trace pipeline stages",
            "To automatically populate Resource attributes from the environment, such as cloud, host, or container details",
            "To detect and warn about duplicate metric instrument names that are being registered together"
        ],
        answer: "To automatically populate Resource attributes from the environment, such as cloud, host, or container details",
        explanation: "Resource detectors inspect the runtime environment and add attributes (for example, cloud provider, host, or container metadata) to the Resource automatically. They are not concerned with dropped spans, sampling, or metric naming."
    },
    {
        id: 55,
        question: "Which values are valid for OTEL_EXPORTER_OTLP_PROTOCOL?",
        options: [
            "either tcp or udp only",
            "grpc, http/protobuf, or http/json",
            "one of rest or soap for the integration",
            "only json or only xml, per exporter entry"
        ],
        answer: "grpc, http/protobuf, or http/json",
        explanation: "OTLP supports grpc and HTTP transports, with the HTTP encodings http/protobuf and (where supported) http/json. tcp/udp, rest/soap, and xml are not OTLP protocol values."
    },
    {
        id: 56,
        question: "Why does OpenTelemetry keep the API and SDK as separate packages?",
        options: [
            "To deliberately make the published API package much larger and heavier than the SDK",
            "So that the SDK is able to create telemetry entirely without any API being present",
            "Because the API on its own is not considered suitable for use in production settings",
            "So library authors can depend only on the stable API without forcing an SDK on their users"
        ],
        answer: "So library authors can depend only on the stable API without forcing an SDK on their users",
        explanation: "Separating the API from the SDK lets libraries instrument their code against a stable API while leaving the choice of SDK (and whether to emit telemetry at all) to the application. This avoids imposing an implementation on downstream users."
    },
    {
        id: 57,
        question: "What is a metric exemplar?",
        options: [
            "A default metric automatically created and exported for every instrumented service",
            "A dedicated configuration file loaded by the MeterProvider when it first starts up",
            "A sample measurement that links a metric data point to a trace via trace and span IDs",
            "A specialized collector processor that transforms metrics just before they are exported"
        ],
        answer: "A sample measurement that links a metric data point to a trace via trace and span IDs",
        explanation: "An exemplar attaches a representative example measurement, including trace and span IDs, to a metric so you can jump from an aggregate to a concrete trace. It is not a default metric, config file, or processor."
    },
    {
        id: 58,
        question: "Can a single SDK be configured to send traces to more than one destination?",
        options: [
            "No, only a single exporter is ever permitted per configured SDK instance",
            "Yes, by registering multiple span processors and exporters",
            "Only when the downstream collector has first been completely disabled",
            "Only for metrics data and never for distributed traces under any setup"
        ],
        answer: "Yes, by registering multiple span processors and exporters",
        explanation: "You can register multiple span processors, each with its own exporter, so the same spans are sent to several destinations. This applies to traces as well as other signals."
    },
    {
        id: 59,
        question: "Zero-code auto-instrumentation agents are available for which of the following?",
        options: [
            "Multiple languages including Java, Python, .NET, and Node.js",
            "Only Java, since it is the single language with a supported agent",
            "Only Go, because it is a statically compiled systems language",
            "Only languages that happen to run without any managed runtime"
        ],
        answer: "Multiple languages including Java, Python, .NET, and Node.js",
        explanation: "OpenTelemetry provides zero-code or auto-instrumentation for several ecosystems, including Java, Python, .NET, Node.js, and others. Go relies more on compile-time or manual instrumentation because it lacks a runtime agent model, but many languages are supported."
    },
    {
        id: 60,
        question: "Setting OTEL_TRACES_EXPORTER=none results in what?",
        options: [
            "Traces are exported to some randomly chosen third-party backend instead",
            "The instrumented application refuses to start up and immediately exits",
            "Traces are written out to a rotating file on the local host's filesystem",
            "No trace exporter is configured, so traces are not exported"
        ],
        answer: "No trace exporter is configured, so traces are not exported",
        explanation: "The value none disables the trace exporter, so spans are created but not sent anywhere. It does not pick a random backend, block startup, or write to a file."
    },
    {
        id: 61,
        question: "Which statement about the OpenTelemetry data model is correct?",
        options: [
            "Traces, metrics, and logs can share a common Resource and be correlated via context",
            "Each individual signal is required to use a completely separate, incompatible data model",
            "Log records are explicitly not permitted to carry any attributes of their very own here",
            "Metric streams can never be associated with a Resource under any circumstances at all"
        ],
        answer: "Traces, metrics, and logs can share a common Resource and be correlated via context",
        explanation: "All signals attach to a Resource and can be correlated using shared context, which is a core strength of the unified data model. Logs do carry attributes and metrics do have resources."
    },
    {
        id: 62,
        question: "Why does the SDK enforce configurable limits on the number of attributes per span?",
        options: [
            "To remain strictly compliant with the W3C Baggage propagation specification",
            "Because attributes are simply not permitted to be attached to spans at all",
            "To protect against unbounded memory usage from misbehaving instrumentation",
            "To force every single attribute value on a span to be a plain string type only"
        ],
        answer: "To protect against unbounded memory usage from misbehaving instrumentation",
        explanation: "Span limits guard against runaway memory growth if instrumentation adds excessive attributes, events, or links. Attributes are allowed on spans, may be of several types, and the limit is unrelated to the Baggage spec."
    },
    {
        id: 63,
        question: "Why should an application call shutdown (or force-flush) on its providers before exiting?",
        options: [
            "To reset the head-based trace sampling ratio back to its default value",
            "To permanently delete any telemetry that had previously been exported",
            "To rotate the current trace identifier before the next run of the process",
            "To ensure buffered telemetry is exported before the process ends"
        ],
        answer: "To ensure buffered telemetry is exported before the process ends",
        explanation: "Batch processors and periodic readers buffer telemetry, so calling shutdown or force-flush ensures that pending data is exported before the process terminates. It does not reset sampling, delete data, or rotate IDs."
    },
    {
        id: 64,
        question: "The metrics SDK supports 'bridging' from other instrumentation, such as Prometheus, primarily to:",
        options: [
            "Replace OTLP with the Prometheus exposition protocol everywhere across the whole stack",
            "Ingest existing metrics into the OpenTelemetry pipeline without rewriting instrumentation",
            "Disable the OpenTelemetry metrics subsystem entirely from inside the running application",
            "Automatically convert existing distributed traces into aggregated metric time series data"
        ],
        answer: "Ingest existing metrics into the OpenTelemetry pipeline without rewriting instrumentation",
        explanation: "Bridges let existing metrics (for example, from Prometheus client libraries) flow into the OpenTelemetry pipeline, easing migration without rewriting instrumentation. They neither disable OTel metrics nor convert traces."
    },

    // ===== The OpenTelemetry Collector (Q65-90) =====
    {
        id: 65,
        question: "Which of these is a valid top-level section of a Collector configuration?",
        options: [
            "receivers",
            "instruments",
            "propagators",
            "aggregators"
        ],
        answer: "receivers",
        explanation: "The Collector config is organized into receivers, processors, exporters, connectors, extensions, and the service section. instruments, propagators, and aggregators are not Collector configuration sections."
    },
    {
        id: 66,
        question: "Merely defining a receiver under the 'receivers' section does what?",
        options: [
            "It immediately begins collecting incoming data and exporting it to the backend",
            "It quietly deletes the receiver again during the collector's startup sequence",
            "Nothing until the receiver is referenced in a pipeline under the service section",
            "It automatically creates a matching exporter using the same configuration values"
        ],
        answer: "Nothing until the receiver is referenced in a pipeline under the service section",
        explanation: "Defining a component only configures it; it is not active until it is wired into a pipeline in the service section. Configuration alone never enables a component or creates other components."
    },
    {
        id: 67,
        question: "At minimum, a Collector pipeline must contain:",
        options: [
            "At least one receiver and at least one exporter",
            "At least one processor and one configured extension",
            "Exactly one connector joining it to another pipeline",
            "Only a single receiver, with everything else optional"
        ],
        answer: "At least one receiver and at least one exporter",
        explanation: "A pipeline requires at least one receiver and one exporter; processors are optional. Extensions and connectors are not mandatory parts of a basic pipeline."
    },
    {
        id: 68,
        question: "In a Collector pipeline, the order in which processors are listed:",
        options: [
            "Is irrelevant; processors run in parallel",
            "Only matters for the exporters that sit at the very end of the pipeline",
            "Is automatically optimized by the collector and can therefore be ignored",
            "Determines the order in which they process the data"
        ],
        answer: "Determines the order in which they process the data",
        explanation: "Processors run sequentially in the order listed in the pipeline, so ordering (for example, memory_limiter before batch) matters. They do not run in parallel or get reordered automatically."
    },
    {
        id: 69,
        question: "What is the role of the 'service' section in a Collector configuration?",
        options: [
            "It stores the cloud provider credentials used to authenticate to backends",
            "It defines which components are enabled and wires them into pipelines",
            "It durably stores the collected telemetry data itself at rest on local disk",
            "It entirely removes the need to configure any receivers in the pipeline at all"
        ],
        answer: "It defines which components are enabled and wires them into pipelines",
        explanation: "The service section determines which configured components are actually enabled and assembles them into pipelines and extensions. It is not a credential store, a data store, or a replacement for receivers."
    },
    {
        id: 70,
        question: "What is a connector in the Collector?",
        options: [
            "A physical network cable configuration option exposed by the collector",
            "An authentication extension that secures the collector's incoming endpoints",
            "A component that acts as both an exporter and a receiver, joining two pipelines",
            "A backend database driver that persists the telemetry into a storage engine"
        ],
        answer: "A component that acts as both an exporter and a receiver, joining two pipelines",
        explanation: "A connector consumes data as an exporter at the end of one pipeline and emits it as a receiver at the start of another, optionally transforming between signal types. It is not an auth extension or a driver."
    },
    {
        id: 71,
        question: "What is the primary purpose of the batch processor?",
        options: [
            "To drop any telemetry that matches a configured filter condition outright",
            "To detect which specific cloud provider the collector's host is running on",
            "To rename metric labels and rewrite their values with regular expressions",
            "To group telemetry into batches, improving compression and reducing export requests"
        ],
        answer: "To group telemetry into batches, improving compression and reducing export requests",
        explanation: "The batch processor accumulates telemetry and sends it in batches, which improves compression and reduces outgoing requests. Dropping data, detecting cloud metadata, and renaming labels are done by other processors."
    },
    {
        id: 72,
        question: "What does the memory_limiter processor do?",
        options: [
            "Automatically increases the total amount of physical memory available to the host",
            "Helps prevent out-of-memory conditions by limiting and applying backpressure when memory is high",
            "Restricts the maximum number of pipelines that may be declared within the config",
            "Encrypts the telemetry data while it is temporarily being held in the host's memory"
        ],
        answer: "Helps prevent out-of-memory conditions by limiting and applying backpressure when memory is high",
        explanation: "The memory_limiter monitors memory usage and refuses or backpressures data when thresholds are exceeded, helping avoid OOM crashes. It cannot add memory, restrict pipeline counts, or encrypt data."
    },
    {
        id: 73,
        question: "What is OTTL?",
        options: [
            "The OpenTelemetry Transformation Language used by processors such as the transform processor",
            "A brand new wire protocol intended to fully replace OTLP for all telemetry transport needs",
            "A trace sampling algorithm that decides which traces to keep or discard at the trace head",
            "An on-disk storage format used to persist traces for long-term retrieval much later on"
        ],
        answer: "The OpenTelemetry Transformation Language used by processors such as the transform processor",
        explanation: "OTTL (OpenTelemetry Transformation Language) is a small language for expressing statements and conditions used by the transform and filter processors. It is not a protocol, sampler, or storage format."
    },
    {
        id: 74,
        question: "The attributes processor is used to:",
        options: [
            "Batch spans together into groups just before they are exported",
            "Detect Kubernetes metadata about the pod that produced the data",
            "Insert, update, delete, or hash attributes on telemetry",
            "Balance the incoming load across several collector replicas"
        ],
        answer: "Insert, update, delete, or hash attributes on telemetry",
        explanation: "The attributes processor modifies attributes by inserting, updating, deleting, or hashing them, which is useful for enrichment and scrubbing. Batching, Kubernetes enrichment, and load balancing are handled by other components."
    },
    {
        id: 75,
        question: "The filter processor is used to:",
        options: [
            "Add extra resource attributes onto the telemetry passing through",
            "Drop telemetry that matches specified conditions",
            "Compress the telemetry payloads just before the export step",
            "Route the telemetry onward into several different pipelines"
        ],
        answer: "Drop telemetry that matches specified conditions",
        explanation: "The filter processor uses conditions (often OTTL) to drop telemetry you do not want to keep, helping reduce noise and cost. Adding attributes, compression, and routing are other components' jobs."
    },
    {
        id: 76,
        question: "OTTL statements operate within contexts. Which of the following is a valid OTTL context?",
        options: [
            "exporter, where the final telemetry transformation actually runs",
            "receiver, since that is where the raw data first enters the system",
            "pipeline, representing the full flow from receiver to the exporter",
            "span (along with resource, scope, metric, datapoint, and log)"
        ],
        answer: "span (along with resource, scope, metric, datapoint, and log)",
        explanation: "OTTL defines contexts such as resource, scope, span, spanevent, metric, datapoint, and log that determine which fields a statement can access. Exporter, receiver, and pipeline are configuration constructs, not OTTL contexts."
    },
    {
        id: 77,
        question: "In the 'agent' collector deployment pattern, the collector typically runs:",
        options: [
            "Only as one single centralized cluster-wide service shared by everything",
            "Close to the application, for example as a sidecar or per-host daemon, to collect local telemetry",
            "Physically embedded inside the observability backend product that stores the data",
            "Only on an individual developer's local laptop while a feature is being built"
        ],
        answer: "Close to the application, for example as a sidecar or per-host daemon, to collect local telemetry",
        explanation: "In the agent pattern the collector runs near the workload (as a sidecar or node/host daemon) to gather local telemetry and forward it onward. A single centralized service describes the gateway pattern instead."
    },
    {
        id: 78,
        question: "In the 'gateway' collector deployment pattern, collectors typically run:",
        options: [
            "As a library that is compiled directly into the application's own binary",
            "Only within the continuous integration pipeline during build and test steps",
            "As a standalone centralized service, often behind a load balancer, receiving data from many agents",
            "As a lightweight browser extension installed inside each end user's browser"
        ],
        answer: "As a standalone centralized service, often behind a load balancer, receiving data from many agents",
        explanation: "A gateway is one or more standalone collector instances (frequently load-balanced) that aggregate telemetry from many sources before exporting to backends. It is not compiled into apps or run as a browser extension."
    },
    {
        id: 79,
        question: "Why are most Collector pipelines relatively easy to scale horizontally?",
        options: [
            "Many pipelines are stateless, so you can add more collector instances behind a load balancer",
            "The collector always stores its complete processing state entirely on the client side instead",
            "Scaling requires absolutely no configuration changes whatsoever under any circumstances at all",
            "The collector genuinely cannot be scaled horizontally at all under any scenario whatsoever here"
        ],
        answer: "Many pipelines are stateless, so you can add more collector instances behind a load balancer",
        explanation: "Because most processing is stateless, you can run additional collector replicas behind a load balancer to increase capacity. Certain features like tail-based sampling introduce state and require more care."
    },
    {
        id: 80,
        question: "Which processing feature requires all spans of a trace to reach the same collector instance, complicating horizontal scaling?",
        options: [
            "The batch processor",
            "The memory_limiter processor",
            "The resource processor",
            "Tail-based sampling"
        ],
        answer: "Tail-based sampling",
        explanation: "Tail-based sampling must observe a complete trace before deciding, so all of its spans need to arrive at the same instance, which requires trace-aware routing. Batch, memory_limiter, and resource processors are stateless per item."
    },
    {
        id: 81,
        question: "How is consistent, trace-aware routing to a backend collector commonly achieved for tail sampling?",
        options: [
            "By fully disabling every one of the receivers on all of the front-line collectors first",
            "By relying entirely on the memory_limiter processor in order to route all of the spans",
            "By using the load-balancing exporter to route spans of the same trace to the same instance",
            "By running only one single collector instance forever without ever scaling it out at all"
        ],
        answer: "By using the load-balancing exporter to route spans of the same trace to the same instance",
        explanation: "The load-balancing exporter hashes on trace ID so all spans of a trace consistently reach the same downstream collector, which is required for tail-based sampling to work while still scaling out."
    },
    {
        id: 82,
        question: "Can a single collector have more than one traces pipeline?",
        options: [
            "Yes, using named pipelines such as traces and traces/2",
            "No, only one pipeline of each signal type may ever exist at once",
            "Only when every connector in the configuration has first been disabled",
            "Only while the collector is being run in the agent deployment mode itself"
        ],
        answer: "Yes, using named pipelines such as traces and traces/2",
        explanation: "You can define multiple pipelines of the same signal type using the type[/name] syntax, for example traces and traces/2, each with its own components. This is not restricted to a particular deployment mode."
    },
    {
        id: 83,
        question: "Which of the following is an example of a Collector extension?",
        options: [
            "The batch processor component",
            "The health_check extension",
            "The OTLP receiver component",
            "The transform processor part"
        ],
        answer: "The health_check extension",
        explanation: "Extensions provide capabilities that do not process telemetry directly, such as health_check, pprof, and zpages. The batch and transform processors and the OTLP receiver are pipeline components, not extensions."
    },
    {
        id: 84,
        question: "In a Collector config, an entry named 'otlp/2' refers to:",
        options: [
            "The second major version of the OTLP wire protocol specification in use",
            "Two entirely separate collector processes running alongside each other",
            "The second processor that appears within the pipeline's processor list",
            "A named instance of the otlp component using the type/name syntax"
        ],
        answer: "A named instance of the otlp component using the type/name syntax",
        explanation: "The type[/name] syntax lets you define multiple configured instances of the same component type, so otlp/2 is a second, separately configured otlp instance. It is not a protocol version or a count of collectors."
    },
    {
        id: 85,
        question: "The resourcedetection processor is used to:",
        options: [
            "Enrich telemetry with environment metadata such as cloud, host, and container details",
            "Drop any spans that happen to contain an error status before they reach the exporter",
            "Convert incoming log records into aggregated metric time series data on the fly here",
            "Balance the processing load evenly across all of the available collector replicas now"
        ],
        answer: "Enrich telemetry with environment metadata such as cloud, host, and container details",
        explanation: "The resourcedetection processor queries the environment and adds resource attributes like cloud provider, region, host, and container information. It does not drop data, convert signals, or balance load."
    },
    {
        id: 86,
        question: "A common reason to run a Collector rather than exporting directly from the SDK to a backend is:",
        options: [
            "The SDK itself is completely unable to produce any OTLP output on its own at all",
            "Observability backends will only ever accept data that has come from a collector",
            "To offload processing such as batching, filtering, and retries and to decouple apps from backend specifics",
            "To make instrumented applications run faster by completely stripping out all instrumentation code"
        ],
        answer: "To offload processing such as batching, filtering, and retries and to decouple apps from backend specifics",
        explanation: "A collector centralizes processing (batching, filtering, enrichment, retries) and shields applications from backend-specific configuration, simplifying and standardizing telemetry handling. SDKs can export OTLP directly, and backends do not require a collector."
    },
    {
        id: 87,
        question: "The 'spanmetrics' connector is an example that:",
        options: [
            "Consumes spans from a traces pipeline and produces metrics into a metrics pipeline",
            "Encrypts every single span with a rotating per-trace key before any of them are exported",
            "Acts as a drop-in replacement for the standard OTLP receiver component in a pipeline",
            "Deletes all of the metrics that happen to flow through the metrics pipeline stage here"
        ],
        answer: "Consumes spans from a traces pipeline and produces metrics into a metrics pipeline",
        explanation: "The spanmetrics connector derives request rate, error, and duration (RED) metrics from spans, feeding them into a metrics pipeline. As a connector it bridges a traces pipeline to a metrics pipeline rather than encrypting or deleting data."
    },
    {
        id: 88,
        question: "Compared to the attributes processor, the transform processor (using OTTL):",
        options: [
            "Is only ever able to delete existing attributes from telemetry and nothing else",
            "Works exclusively on metric telemetry and never on any of the traces or logs",
            "Cannot make any use of conditions when deciding whether to act on the data",
            "Offers more expressive, condition-based transformations across multiple telemetry contexts"
        ],
        answer: "Offers more expressive, condition-based transformations across multiple telemetry contexts",
        explanation: "The transform processor uses OTTL statements and conditions to perform richer transformations across contexts like resource, span, metric, and log. The attributes processor handles simpler attribute operations only."
    },
    {
        id: 89,
        question: "The service.telemetry section of the Collector configuration configures:",
        options: [
            "The external backend where the user's own collected traces are ultimately stored",
            "The Collector's own internal logs and metrics for self-observability",
            "The sampling rate that is applied to the user's traces as they pass through it",
            "The full list of receivers that the running collector should go ahead and enable"
        ],
        answer: "The Collector's own internal logs and metrics for self-observability",
        explanation: "service.telemetry controls the Collector's self-observability, such as the verbosity of its own logs and the exposure of its internal metrics. It does not set user data storage, sampling, or the receiver list."
    },
    {
        id: 90,
        question: "Placing a batch processor in a pipeline primarily helps scaling by:",
        options: [
            "Reducing the total number of configured pipelines down to just a single one",
            "Encrypting all of the telemetry data while it is in transit to the backend",
            "Reducing the number of outgoing export requests through batching",
            "Guaranteeing strict exactly-once delivery of every record to the backend"
        ],
        answer: "Reducing the number of outgoing export requests through batching",
        explanation: "By grouping telemetry into batches, the batch processor cuts the number of export calls and improves throughput and compression, which aids scaling. It does not reduce pipeline counts, encrypt data, or guarantee exactly-once delivery."
    },

    // ===== Maintaining and Debugging Observability Pipelines (Q91-100) =====
    {
        id: 91,
        question: "A distributed trace appears broken into disconnected pieces across services. The most likely cause is:",
        options: [
            "The metrics exporter on one of the involved services has been misconfigured",
            "Context is not being propagated correctly between the services",
            "The service.name resource attribute is missing on one of the services",
            "The histogram bucket boundaries were configured with the wrong values"
        ],
        answer: "Context is not being propagated correctly between the services",
        explanation: "Disconnected traces usually mean the trace context (traceparent) is not being injected and extracted properly, so downstream spans start new traces. Metrics settings, service.name, and histogram buckets do not affect trace continuity."
    },
    {
        id: 92,
        question: "Which Collector exporter is commonly used to print received telemetry to the console for debugging?",
        options: [
            "The otlp exporter",
            "The loadbalancing exporter",
            "The prometheus exporter",
            "The debug exporter"
        ],
        answer: "The debug exporter",
        explanation: "The debug exporter writes telemetry to the Collector's console/logs, which is useful for verifying that data is flowing and inspecting its contents. The otlp, loadbalancing, and prometheus exporters send data onward rather than printing it for debugging."
    },
    {
        id: 93,
        question: "Which extension exposes live debugging pages, such as pipeline and trace information, for a running Collector?",
        options: [
            "zpages",
            "health_check",
            "memory_limiter",
            "batch"
        ],
        answer: "zpages",
        explanation: "The zpages extension serves in-process debugging pages showing pipeline and trace details. health_check reports readiness/liveness, while memory_limiter and batch are processors, not debugging extensions."
    },
    {
        id: 94,
        question: "How does the OTLP exporter typically handle transient failures when sending to a backend?",
        options: [
            "It drops the data with no retry at all",
            "It shuts the entire collector process down as soon as the first error occurs",
            "It uses a sending queue and retries with backoff",
            "It converts the failed telemetry data into log records for review later"
        ],
        answer: "It uses a sending queue and retries with backoff",
        explanation: "The OTLP exporter buffers data in a sending queue and retries with exponential backoff on transient errors, improving resilience. It does not immediately drop everything, crash the collector, or convert data to logs."
    },
    {
        id: 95,
        question: "For effective handling under load, where is the memory_limiter processor recommended to be placed in a pipeline?",
        options: [
            "Last, after the exporter at the end",
            "First, before other processors",
            "Nested inside the receiver's config block",
            "Only within the metrics pipeline"
        ],
        answer: "First, before other processors",
        explanation: "The memory_limiter should generally be the first processor so it can apply backpressure and reject data early before memory-intensive processing occurs. It is a processor, so it is not placed inside receivers or limited to metrics."
    },
    {
        id: 96,
        question: "When a Collector's sending queue is full and it cannot export fast enough, what is a likely outcome without proper limits?",
        options: [
            "The data is simply stored indefinitely and at absolutely no additional storage cost",
            "The downstream observability backend automatically detects this and speeds itself up",
            "Existing traces are silently re-parented to different spans without any warning here",
            "Memory grows and telemetry may be dropped as backpressure builds, risking an out-of-memory condition"
        ],
        answer: "Memory grows and telemetry may be dropped as backpressure builds, risking an out-of-memory condition",
        explanation: "When exports lag, queues fill and memory grows; without limits this can drop data and eventually cause an OOM. That is exactly why the memory_limiter and appropriate queue settings are important."
    },
    {
        id: 97,
        question: "What is the purpose of a Schema URL in OpenTelemetry?",
        options: [
            "It points directly to the collector's web-based administration and management dashboard",
            "It defines the network endpoint and the port that the exporter should send its data to",
            "It identifies the version of the semantic conventions that the telemetry conforms to",
            "It securely stores the authentication tokens that are used to reach the target backend"
        ],
        answer: "It identifies the version of the semantic conventions that the telemetry conforms to",
        explanation: "A Schema URL records which semantic-convention schema version the telemetry follows, enabling tools to interpret and transform it correctly as conventions evolve. It is not a dashboard link, endpoint, or token store."
    },
    {
        id: 98,
        question: "Schema files enable which capability as semantic conventions evolve?",
        options: [
            "Automatically scaling the number of running collector instances up and down with load",
            "Translating telemetry between different semantic-convention versions, for example renamed attributes",
            "Encrypting the telemetry data while it is being stored at rest inside the chosen backend",
            "Compressing the OTLP request payloads far more efficiently than before just prior to export"
        ],
        answer: "Translating telemetry between different semantic-convention versions, for example renamed attributes",
        explanation: "Schema files describe how attributes and metrics change between convention versions, allowing telemetry to be transformed (for example, mapping renamed attributes) so consumers stay compatible. They are unrelated to scaling, encryption, or compression."
    },
    {
        id: 99,
        question: "Two services written in different languages fail to join into a single trace. A common fix is to ensure that:",
        options: [
            "Both services use compatible propagators, for example both using W3C Trace Context",
            "Both of the services are rewritten so that they use the exact same programming language",
            "Both of the services share one single span ID across every one of their requests together",
            "Baggage propagation is fully disabled on both of the two participating services entirely"
        ],
        answer: "Both services use compatible propagators, for example both using W3C Trace Context",
        explanation: "Cross-service tracing requires the sender and receiver to use the same propagation format; a mismatch (for example, B3 versus W3C) breaks the trace. Using a common language, a shared span ID, or disabling baggage is not required."
    },
    {
        id: 100,
        question: "You configured a receiver and an exporter but see no data reaching the backend. A good first debugging step is to:",
        options: [
            "Immediately delete the entire service section out of the configuration file altogether now",
            "Permanently remove every single processor from all of the configured pipelines at once",
            "Switch over to a completely different observability vendor and backend storage product",
            "Add a debug exporter and check the Collector's own logs and metrics to see where data flow stops"
        ],
        answer: "Add a debug exporter and check the Collector's own logs and metrics to see where data flow stops",
        explanation: "Adding the debug exporter and inspecting the Collector's self-telemetry helps you confirm whether data is being received and where it is lost. Deleting the service section would disable everything, and removing processors or switching vendors are not systematic first steps."
    }
];

const otcaCorrectAnswers = {
    1:  'C',    2: 'A',     3: 'B',     4: 'D',     5: 'A',     6: 'C',     7: 'B',     8: 'D',     9: 'A',    10: 'C',
    11: 'B',    12: 'D',    13: 'A',    14: 'C',    15: 'B',    16: 'D',    17: 'C',    18: 'A',    19: 'B',    20: 'D',
    21: 'A',    22: 'C',    23: 'D',    24: 'B',    25: 'A',    26: 'C',    27: 'A',    28: 'D',    29: 'B',    30: 'C',
    31: 'D',    32: 'B',    33: 'A',    34: 'C',    35: 'D',    36: 'B',    37: 'D',    38: 'C',    39: 'B',    40: 'A',
    41: 'C',    42: 'A',    43: 'B',    44: 'D',    45: 'A',    46: 'C',    47: 'A',    48: 'B',    49: 'D',    50: 'C',
    51: 'B',    52: 'D',    53: 'A',    54: 'C',    55: 'B',    56: 'D',    57: 'C',    58: 'B',    59: 'A',    60: 'D',
    61: 'A',    62: 'C',    63: 'D',    64: 'B',    65: 'A',    66: 'C',    67: 'A',    68: 'D',    69: 'B',    70: 'C',
    71: 'D',    72: 'B',    73: 'A',    74: 'C',    75: 'B',    76: 'D',    77: 'B',    78: 'C',    79: 'A',    80: 'D',
    81: 'C',    82: 'A',    83: 'B',    84: 'D',    85: 'A',    86: 'C',    87: 'A',    88: 'D',    89: 'B',    90: 'C',
    91: 'B',    92: 'D',    93: 'A',    94: 'C',    95: 'B',    96: 'D',    97: 'C',    98: 'B',    99: 'A',    100: 'D'
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { examInfo: otcaExamInfo, questions: otcaQuestions, correctAnswers: otcaCorrectAnswers, topicMappings: otcaTopicMappings };
}

// Make all variables globally accessible for dynamic loading
window.examInfo = otcaExamInfo;
window.questions = otcaQuestions;
window.correctAnswers = otcaCorrectAnswers;
window.topicMappings = otcaTopicMappings;

// AI Generation Metadata
window.aiGenerated = {
    platform: 'cert-practice-platform',
    generated: '2026-07-24',
    disclaimer: 'This content was generated using AI and should be verified against official OpenTelemetry documentation at https://opentelemetry.io/docs/'
};
