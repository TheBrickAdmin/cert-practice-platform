// CCA - Cilium Certified Associate v1.0
// AI-generated content - verify against official Cilium documentation (https://docs.cilium.io/)
// Created: 2026-12-13

const ccaExamInfo = {
    id: 'cca-v1.0',
    name: 'CCA - Cilium Certified Associate',
    description: 'Practice exam for the Cilium Certified Associate (CCA) certification covering installation and configuration, Cilium architecture, network policy, service mesh, network observability, Cluster Mesh, eBPF, and BGP and external networking.',
    version: '1.0',
    totalQuestions: 100,
    passingScore: 75,
    topics: [
        'Installation and Configuration',
        'Architecture',
        'Network Policy',
        'Service Mesh',
        'Network Observability',
        'Cluster Mesh',
        'eBPF',
        'BGP and External Networking'
    ],
    difficulty: 'Intermediate',
    lastUpdated: '2026-12-13'
};

// Topic mappings for detailed scoring (question numbers per topic, aligned to official exam weights)
const ccaTopicMappings = {
    'Installation and Configuration': [1,2,3,4,5,6,7,8,9,10],
    'Architecture': [11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],
    'Network Policy': [31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],
    'Service Mesh': [49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],
    'Network Observability': [65,66,67,68,69,70,71,72,73,74],
    'Cluster Mesh': [75,76,77,78,79,80,81,82,83,84],
    'eBPF': [85,86,87,88,89,90,91,92,93,94],
    'BGP and External Networking': [95,96,97,98,99,100]
};

const ccaQuestions = [
    // ===== Installation and Configuration (Q1-10) =====
    {
        id: 1,
        question: "Which command installs Cilium into the cluster selected by the current kubeconfig context using the Cilium CLI?",
        options: [
            "kubectl cilium deploy --all-nodes",
            "cilium-dbg install --cluster",
            "cilium install",
            "helm cilium init --default"
        ],
        answer: "cilium install",
        explanation: "The Cilium CLI provides 'cilium install', which detects the cluster type and deploys Cilium with sensible defaults (it uses the Helm chart under the hood). 'cilium-dbg' is the in-agent debug tool, and the other commands do not exist."
    },
    {
        id: 2,
        question: "After installing Cilium, which command waits until all Cilium components report ready and then prints a summary of their health?",
        options: [
            "cilium status --wait",
            "cilium health --block",
            "kubectl rollout cilium --watch",
            "cilium sysdump --ready"
        ],
        answer: "cilium status --wait",
        explanation: "'cilium status --wait' blocks until the agent DaemonSet, the operator and any enabled components (such as Hubble Relay) are ready and then prints their status. 'cilium sysdump' collects troubleshooting data and is not a readiness check."
    },
    {
        id: 3,
        question: "You want to validate that pod-to-pod, pod-to-service, policy enforcement and external connectivity all work after an installation. Which Cilium CLI command is designed for this?",
        options: [
            "cilium endpoint verify",
            "cilium policy trace --all",
            "cilium hubble observe --test",
            "cilium connectivity test"
        ],
        answer: "cilium connectivity test",
        explanation: "'cilium connectivity test' deploys test workloads into a dedicated namespace and runs a suite of checks covering pod, service, node, external and policy scenarios. The other commands either do not exist or serve different purposes."
    },
    {
        id: 4,
        question: "When installing Cilium with Helm, which chart repository and chart name are used?",
        options: [
            "https://charts.isovalent.com with chart isovalent/cni",
            "https://helm.cilium.io/ with chart cilium/cilium",
            "https://kubernetes.github.io/cilium with chart k8s/cilium",
            "https://cilium.github.io/charts with chart cilium/agent"
        ],
        answer: "https://helm.cilium.io/ with chart cilium/cilium",
        explanation: "The official Helm repository is https://helm.cilium.io/, and the chart is installed as 'cilium/cilium' after running 'helm repo add cilium https://helm.cilium.io/'. The other repositories and chart names are invented."
    },
    {
        id: 5,
        question: "Where is the running configuration of the Cilium agent stored in a typical Kubernetes installation?",
        options: [
            "In the /etc/cni/net.d/cilium.yaml file, which is edited by hand on each node",
            "In a CiliumConfig custom resource that is created separately on each node",
            "In the cilium-config ConfigMap in the namespace where Cilium is installed",
            "In an etcd key that is managed exclusively by the kube-controller-manager"
        ],
        answer: "In the cilium-config ConfigMap in the namespace where Cilium is installed",
        explanation: "Cilium's agent and operator read their settings from the 'cilium-config' ConfigMap (usually in kube-system). 'cilium config view' shows it and 'cilium config set' changes it. The CNI configuration file in /etc/cni/net.d only tells the runtime to call the Cilium CNI plugin."
    },
    {
        id: 6,
        question: "You install Cilium with kubeProxyReplacement enabled in a cluster that has no kube-proxy. Which additional Helm values are typically required so the agent can reach the Kubernetes API server?",
        options: [
            "ipam.mode and ipam.operator.clusterPoolIPv4PodCIDRList",
            "hubble.relay.enabled and hubble.ui.enabled",
            "k8sServiceHost and k8sServicePort",
            "tunnelProtocol and autoDirectNodeRoutes"
        ],
        answer: "k8sServiceHost and k8sServicePort",
        explanation: "Without kube-proxy, the ClusterIP of the 'kubernetes' Service cannot be resolved until Cilium itself is running, so the agent needs the API server's real address. 'k8sServiceHost' and 'k8sServicePort' provide it. The other values configure IPAM, Hubble and routing."
    },
    {
        id: 7,
        question: "A Cilium agent is misbehaving and the Cilium maintainers ask you for diagnostic information. Which command collects logs, configuration and state from all Cilium components into an archive?",
        options: [
            "cilium status --verbose > out.txt",
            "kubectl logs -n kube-system ds/cilium",
            "cilium bugtool --remote",
            "cilium sysdump"
        ],
        answer: "cilium sysdump",
        explanation: "'cilium sysdump' gathers logs, Kubernetes resources, agent state and BPF map dumps from the whole cluster into a zip archive for troubleshooting. 'kubectl logs' only returns logs from one pod, and 'cilium status' is a summary rather than a full dump."
    },
    {
        id: 8,
        question: "Which Cilium CLI command enables Hubble together with the Hubble UI on an existing installation?",
        options: [
            "cilium hubble enable --ui",
            "cilium observe enable --relay",
            "hubble install --with-ui",
            "cilium config set ui true"
        ],
        answer: "cilium hubble enable --ui",
        explanation: "'cilium hubble enable' turns on Hubble and deploys Hubble Relay. Adding '--ui' also deploys the Hubble UI. With Helm, the equivalent values are hubble.relay.enabled=true and hubble.ui.enabled=true."
    },
    {
        id: 9,
        question: "What is the recommended first step before you upgrade Cilium to a new minor version?",
        options: [
            "Delete every CiliumNetworkPolicy so that it can be re-created after the upgrade",
            "Read the version's upgrade notes and run the pre-flight check to pre-pull images",
            "Uninstall Cilium completely and then reinstall the new version from scratch",
            "Restart all application pods so that they pick up the new datapath immediately"
        ],
        answer: "Read the version's upgrade notes and run the pre-flight check to pre-pull images",
        explanation: "Cilium documents version-specific upgrade notes and provides a pre-flight check that pre-pulls the new image onto every node and validates the configuration, which reduces downtime. Upgrades are done in place one minor version at a time, so deleting policies or reinstalling is not necessary."
    },
    {
        id: 10,
        question: "Which command displays the effective Cilium configuration values currently applied in the cluster?",
        options: [
            "cilium endpoint config",
            "cilium status --config-only",
            "kubectl get ciliumconfig -A",
            "cilium config view"
        ],
        answer: "cilium config view",
        explanation: "'cilium config view' prints the key-value pairs from the cilium-config ConfigMap. There is no CiliumConfig resource, and 'cilium endpoint config' is an agent-level command for a single endpoint's options."
    },

    // ===== Architecture (Q11-30) =====
    {
        id: 11,
        question: "How is the Cilium agent deployed in a Kubernetes cluster?",
        options: [
            "As a Deployment with three replicas spread across control plane nodes",
            "As a DaemonSet so that one agent pod runs on every node",
            "As a static pod defined only on the control plane nodes",
            "As a sidecar container injected into every application pod"
        ],
        answer: "As a DaemonSet so that one agent pod runs on every node",
        explanation: "The cilium-agent runs as a DaemonSet so that every node has a local agent. The agent programs the eBPF datapath, manages endpoints and enforces policy for the pods on that node. Cilium does not use sidecars for networking."
    },
    {
        id: 12,
        question: "Which responsibility belongs to the cilium-operator rather than the per-node agent?",
        options: [
            "Loading eBPF programs onto each pod's network interface",
            "Running the per-node Envoy proxy that handles L7 policy",
            "Answering CNI ADD and DEL calls made by the container runtime",
            "Cluster-wide tasks such as IPAM allocation and garbage collection"
        ],
        answer: "Cluster-wide tasks such as IPAM allocation and garbage collection",
        explanation: "The operator handles tasks that only need to happen once per cluster, such as allocating pod CIDRs to nodes in cluster-pool IPAM and garbage-collecting stale identities and endpoints. Per-node datapath work and CNI calls are handled by the agent and the CNI plugin."
    },
    {
        id: 13,
        question: "If the cilium-operator becomes unavailable for a few minutes, what is the most likely impact?",
        options: [
            "All pod-to-pod traffic in the cluster stops immediately until the operator recovers",
            "Every network policy is removed from the datapath and all traffic is allowed",
            "Existing traffic continues, but cluster-wide tasks like new node CIDR allocation wait",
            "Hubble flows stop being recorded on all nodes because the operator stores them"
        ],
        answer: "Existing traffic continues, but cluster-wide tasks like new node CIDR allocation wait",
        explanation: "The datapath and policy enforcement are run by the agents, so traffic continues during a short operator outage. Operations that depend on the operator, such as IPAM for new nodes or identity garbage collection, are delayed until it recovers. Hubble flows are recorded by the agents."
    },
    {
        id: 14,
        question: "What does Cilium use as the basis for enforcing network policy between pods, instead of relying on IP addresses?",
        options: [
            "The pod's MAC address, which is recorded in the node ARP tables",
            "The container image digest of the pod's main container",
            "Security identities derived from the pod's labels",
            "The name of the node where the pod is scheduled"
        ],
        answer: "Security identities derived from the pod's labels",
        explanation: "Cilium assigns each set of security-relevant labels a numeric security identity. All pods with the same labels share the identity, and policy is enforced by identity, which avoids the problem of pod IPs changing frequently."
    },
    {
        id: 15,
        question: "Two pods in the same namespace have exactly the same set of security-relevant labels. How are their security identities assigned?",
        options: [
            "Each pod gets a unique identity derived from its IP address",
            "Both pods share the same numeric security identity",
            "Identities are only assigned to pods that are selected by a policy",
            "The pod scheduled first gets an identity and the second pod gets none"
        ],
        answer: "Both pods share the same numeric security identity",
        explanation: "Identities are allocated per unique label set, not per pod. Pods with identical security-relevant labels share one identity, which keeps the number of identities and policy map entries small even when a Deployment is scaled out."
    },
    {
        id: 16,
        question: "Which Cilium custom resource represents a single Cilium-managed pod on a node, including its identity, IP addresses and policy state?",
        options: [
            "CiliumIdentity",
            "CiliumNode",
            "CiliumPodNetwork",
            "CiliumEndpoint"
        ],
        answer: "CiliumEndpoint",
        explanation: "A CiliumEndpoint (cep) is created for each managed pod and records its identity, IPs and status. CiliumIdentity represents a label set and identity number, CiliumNode represents a node and its IPAM state, and CiliumPodNetwork does not exist."
    },
    {
        id: 17,
        question: "What is the default IPAM mode in a standard Cilium installation?",
        options: [
            "Cluster scope (cluster-pool), where the operator hands out per-node pod CIDRs",
            "Kubernetes host scope, where pod CIDRs come only from the Node resource",
            "AWS ENI mode, where pod IPs are allocated from elastic network interfaces",
            "Static mode, where an administrator assigns a fixed IP to every single pod"
        ],
        answer: "Cluster scope (cluster-pool), where the operator hands out per-node pod CIDRs",
        explanation: "The default IPAM mode is cluster-pool. The operator allocates per-node pod CIDRs from the configured cluster pool and records them in CiliumNode resources. Kubernetes host-scope, ENI and Azure modes are options for specific environments, and there is no static mode."
    },
    {
        id: 18,
        question: "In which IPAM mode does Cilium read each node's pod CIDR from the podCIDR field of the Kubernetes Node object?",
        options: [
            "multi-pool",
            "kubernetes",
            "cluster-pool",
            "crd"
        ],
        answer: "kubernetes",
        explanation: "In 'kubernetes' (host-scope) IPAM mode, Cilium uses the podCIDR that the kube-controller-manager assigned to the Node object. In cluster-pool and multi-pool, the Cilium operator allocates the CIDRs, and in crd mode an external operator fills in the CiliumNode resource."
    },
    {
        id: 19,
        question: "What is the default routing mode in a standard Cilium installation?",
        options: [
            "Native routing, which relies on the underlying network to route pod IPs",
            "IPVS mode, which load-balances every packet through kernel IPVS tables",
            "Host-gateway mode, which installs a static route for every pod on every node",
            "Encapsulation using VXLAN tunnels between nodes"
        ],
        answer: "Encapsulation using VXLAN tunnels between nodes",
        explanation: "By default Cilium uses encapsulation (VXLAN) between nodes, which works on almost any network because only node-to-node IP connectivity is required. Native routing must be configured explicitly with routingMode=native."
    },
    {
        id: 20,
        question: "You set routingMode=native. Which additional setting tells Cilium which destination CIDR can be reached without masquerading?",
        options: [
            "ipv4NativeRoutingCIDR",
            "tunnelProtocol",
            "clusterPoolIPv4MaskSize",
            "egressMasqueradeInterfaces"
        ],
        answer: "ipv4NativeRoutingCIDR",
        explanation: "In native routing mode, 'ipv4NativeRoutingCIDR' defines the CIDR that is routable in the network, so traffic to it is not masqueraded. 'tunnelProtocol' only applies to encapsulation, and the mask size controls how large each node's pod CIDR is."
    },
    {
        id: 21,
        question: "Which UDP port does Cilium use by default for VXLAN encapsulation between nodes?",
        options: [
            "4789",
            "6081",
            "8472",
            "51871"
        ],
        answer: "8472",
        explanation: "Cilium uses UDP 8472 for VXLAN by default (the Linux kernel default, not IANA's 4789). Geneve uses UDP 6081, and 51871 is the port Cilium uses for WireGuard. Firewalls between nodes must allow the chosen tunnel port."
    },
    {
        id: 22,
        question: "Which statement best describes how Cilium's kube-proxy replacement handles Kubernetes Services?",
        options: [
            "It generates iptables rules more efficiently than kube-proxy and applies them in batches",
            "It forwards every service connection to the cilium-operator, which picks a backend",
            "It deploys an Envoy proxy in each pod that rewrites service traffic to backends",
            "It implements service load balancing with eBPF programs and maps instead of iptables or IPVS"
        ],
        answer: "It implements service load balancing with eBPF programs and maps instead of iptables or IPVS",
        explanation: "With kube-proxy replacement, Cilium stores services and backends in eBPF maps and translates traffic in its eBPF programs. This avoids long iptables chains and makes lookups constant-time. Envoy is used for L7 features, not basic service load balancing."
    },
    {
        id: 23,
        question: "What does Cilium's socket-based load balancing (socket-LB) do for traffic from a pod to a ClusterIP Service?",
        options: [
            "It selects a backend when the connection is set up, so packets are sent directly to the backend IP",
            "It intercepts each packet at the node's physical NIC and rewrites the destination address there",
            "It routes all of the ClusterIP traffic through a central load balancer node in the cluster",
            "It sends a DNS response that contains the backend pod's IP instead of the ClusterIP"
        ],
        answer: "It selects a backend when the connection is set up, so packets are sent directly to the backend IP",
        explanation: "Socket-LB attaches eBPF programs to socket hooks such as connect() and sendmsg(). The service address is translated to a backend address once, at connection time, so no per-packet NAT is needed. Rewriting at the NIC describes per-packet NAT."
    },
    {
        id: 24,
        question: "Which load balancing algorithm can Cilium use so that backend selection stays consistent across nodes and changes as little as possible when backends are added or removed?",
        options: [
            "Round robin",
            "Least connections",
            "Weighted random",
            "Maglev consistent hashing"
        ],
        answer: "Maglev consistent hashing",
        explanation: "Cilium supports Maglev consistent hashing (loadBalancer.algorithm=maglev). Every node computes the same lookup table, so a flow maps to the same backend on any node, and only a small share of flows move when the backend set changes. The default algorithm is random."
    },
    {
        id: 25,
        question: "Which two methods does Cilium offer for transparent encryption of pod-to-pod traffic between nodes?",
        options: [
            "IPsec and WireGuard",
            "TLS and SSH tunnelling",
            "MACsec and OpenVPN",
            "Kerberos and IPsec"
        ],
        answer: "IPsec and WireGuard",
        explanation: "Cilium supports transparent encryption with either IPsec or WireGuard. Both encrypt traffic between nodes without any changes to the applications. TLS is used for application-level and mutual authentication scenarios, not for transparent node-to-node encryption."
    },
    {
        id: 26,
        question: "Which component runs the Hubble server that observes flows on each node?",
        options: [
            "The Hubble Relay Deployment",
            "The Cilium agent on each node",
            "The cilium-operator",
            "The Hubble UI backend"
        ],
        answer: "The Cilium agent on each node",
        explanation: "The Hubble server is embedded in the cilium-agent and reads events from the eBPF datapath on that node. Hubble Relay connects to all of these per-node servers to give a cluster-wide view, and Hubble UI consumes data from Relay."
    },
    {
        id: 27,
        question: "Which program does Cilium use to handle L7 traffic, such as HTTP-aware network policies?",
        options: [
            "NGINX, deployed as a sidecar in each application pod",
            "HAProxy, running inside the cilium-operator Deployment",
            "Envoy, running per node in the agent or as its own DaemonSet",
            "CoreDNS, extended with a Cilium plugin for HTTP inspection"
        ],
        answer: "Envoy, running per node in the agent or as its own DaemonSet",
        explanation: "Cilium uses Envoy as its L7 proxy. Traffic that needs L7 processing is redirected by eBPF to a per-node Envoy, which can run embedded in the agent or as the separate cilium-envoy DaemonSet (the default in recent versions). No sidecars are needed."
    },
    {
        id: 28,
        question: "Which reserved identity represents traffic from outside the cluster, such as a public internet address?",
        options: [
            "reserved:host",
            "reserved:remote-node",
            "reserved:health",
            "reserved:world"
        ],
        answer: "reserved:world",
        explanation: "'reserved:world' (identity 2) represents any endpoint outside the cluster that does not match a more specific CIDR identity. 'host' is the local node, 'remote-node' is other cluster nodes, and 'health' is Cilium's health-check endpoints."
    },
    {
        id: 29,
        question: "What is the role of the cilium-cni plugin binary installed on each node?",
        options: [
            "It continuously replicates Kubernetes Service objects into etcd so that other clusters in the mesh can read them",
            "It runs as a Hubble client and streams flow events from the node to a remote Prometheus endpoint for storage",
            "Called by the container runtime on pod create and delete, it asks the local agent to set up or remove networking",
            "It compiles user-supplied network policies into iptables rules and saves them under /etc/sysconfig on each node"
        ],
        answer: "Called by the container runtime on pod create and delete, it asks the local agent to set up or remove networking",
        explanation: "The CNI plugin implements the CNI specification. On ADD and DEL calls it talks to the local agent's API to allocate an IP, create the veth pair and endpoint, and later remove them. Service replication, flow export and iptables generation are not its job."
    },
    {
        id: 30,
        question: "What does the Cilium Bandwidth Manager do?",
        options: [
            "It reserves a fixed share of node CPU and memory for the Cilium agent pods",
            "It enforces pod egress rate limits using eBPF and EDT-based scheduling",
            "It limits how many Hubble flows each node keeps in its in-memory ring buffer",
            "It throttles the rate at which the operator allocates new security identities"
        ],
        answer: "It enforces pod egress rate limits using eBPF and EDT-based scheduling",
        explanation: "The Bandwidth Manager implements the 'kubernetes.io/egress-bandwidth' pod annotation with eBPF and EDT timestamps together with the fq qdisc. This is more efficient than the token bucket filter used by the traditional bandwidth CNI plugin."
    },

    // ===== Network Policy (Q31-48) =====
    {
        id: 31,
        question: "In the default policy enforcement mode, what happens to traffic for a pod that is not selected by any network policy?",
        options: [
            "All ingress traffic is denied but egress traffic is allowed",
            "Only traffic from pods in the same namespace is allowed",
            "All traffic is denied until a policy explicitly allows it",
            "All ingress and egress traffic is allowed"
        ],
        answer: "All ingress and egress traffic is allowed",
        explanation: "In 'default' enforcement mode, a pod that no policy selects is not restricted. As soon as a policy with ingress rules selects it, ingress becomes default-deny except for what is allowed, and the same applies separately for egress."
    },
    {
        id: 32,
        question: "A CiliumNetworkPolicy selects a pod and contains only an ingress section. What happens to that pod's egress traffic?",
        options: [
            "All egress traffic is denied because the pod is now selected",
            "Egress remains allowed because no egress rules select the pod",
            "Only DNS egress traffic is allowed automatically by Cilium",
            "Egress is allowed only to pods matched in the ingress rules"
        ],
        answer: "Egress remains allowed because no egress rules select the pod",
        explanation: "Default deny is applied per direction. A policy with only ingress rules puts the pod's ingress into default-deny but leaves egress unaffected. To restrict egress, a policy must contain egress rules (or an explicit default-deny for egress)."
    },
    {
        id: 33,
        question: "Which policy enforcement mode applies default-deny to all endpoints, even those that no policy selects?",
        options: [
            "default",
            "never",
            "always",
            "strict-audit"
        ],
        answer: "always",
        explanation: "With policyEnforcementMode 'always', every endpoint is default-deny and only explicitly allowed traffic passes. 'never' disables policy enforcement altogether, 'default' only enforces on selected endpoints, and 'strict-audit' is not a valid mode."
    },
    {
        id: 34,
        question: "What is the main difference between a CiliumNetworkPolicy and a CiliumClusterwideNetworkPolicy?",
        options: [
            "A CiliumClusterwideNetworkPolicy is not namespaced and can select endpoints across all namespaces and nodes",
            "A CiliumClusterwideNetworkPolicy can only contain L3 rules, while the namespaced one supports L7 rules",
            "A CiliumNetworkPolicy is enforced by the operator, while the clusterwide variant is enforced by Envoy",
            "A CiliumClusterwideNetworkPolicy only applies to traffic between clusters connected by Cluster Mesh"
        ],
        answer: "A CiliumClusterwideNetworkPolicy is not namespaced and can select endpoints across all namespaces and nodes",
        explanation: "CiliumNetworkPolicy is namespaced and selects endpoints in its own namespace. CiliumClusterwideNetworkPolicy is cluster-scoped and can also select nodes with a nodeSelector for host policies. Both support the same rule types, including L7."
    },
    {
        id: 35,
        question: "Which field in a CiliumNetworkPolicy chooses the pods that the policy applies to?",
        options: [
            "podSelector",
            "endpointSelector",
            "targetRef",
            "workloadSelector"
        ],
        answer: "endpointSelector",
        explanation: "CiliumNetworkPolicy uses 'endpointSelector' to select the pods the rules apply to. 'podSelector' is the equivalent field in a standard Kubernetes NetworkPolicy, and 'targetRef' and 'workloadSelector' are used by other projects."
    },
    {
        id: 36,
        question: "A policy contains both an ingress rule that allows traffic from a client and an ingressDeny rule that matches the same client. What happens?",
        options: [
            "The rule from whichever policy was created most recently wins",
            "The allow rule wins because allow rules are evaluated first",
            "Both rules are rejected and the policy fails to import",
            "Traffic is denied, because deny rules take precedence over allow"
        ],
        answer: "Traffic is denied, because deny rules take precedence over allow",
        explanation: "Cilium's deny policies always take precedence over allow policies, whatever their order or which policy they are in. This makes deny rules useful for guardrails that namespace-level allow policies cannot override."
    },
    {
        id: 37,
        question: "A pod must be allowed to reach api.example.com, whose IP addresses change often. Which policy construct is best suited for this?",
        options: [
            "toFQDNs with a matching DNS rule, so the DNS proxy can learn the resolved IPs",
            "toCIDR with the addresses that the domain resolves to when the policy is written",
            "toEntities: world, combined with a comment that names the intended domain",
            "toServices that point at an ExternalName Service whose name is set to the domain"
        ],
        answer: "toFQDNs with a matching DNS rule, so the DNS proxy can learn the resolved IPs",
        explanation: "toFQDNs rules allow traffic to IPs learned from DNS responses. They need an L7 DNS rule (for example to kube-dns on port 53) so that Cilium's DNS proxy can see the lookups. Static CIDRs go stale, and 'world' is far too broad."
    },
    {
        id: 38,
        question: "Which egress rule is needed alongside a toFQDNs rule for the FQDN policy to work?",
        options: [
            "An egress rule that allows all traffic to the reserved:host entity on every port",
            "A toEntities rule that allows the cluster entity on every TCP port",
            "A toEndpoints rule to kube-dns on port 53 with a dns rule such as matchPattern \"*\"",
            "An egress rule that allows ICMP to the domain so that reachability can be checked"
        ],
        answer: "A toEndpoints rule to kube-dns on port 53 with a dns rule such as matchPattern \"*\"",
        explanation: "FQDN policies depend on Cilium intercepting DNS traffic. An egress rule to the DNS server with 'rules: dns: - matchPattern: \"*\"' redirects lookups through the DNS proxy, which records name-to-IP mappings for toFQDNs to use."
    },
    {
        id: 39,
        question: "In a CiliumNetworkPolicy, which entity matches the Kubernetes API server whether it runs inside or outside the cluster?",
        options: [
            "kube-apiserver",
            "cluster",
            "remote-node",
            "init"
        ],
        answer: "kube-apiserver",
        explanation: "The 'kube-apiserver' entity matches the API server endpoints. 'cluster' covers all endpoints inside the cluster, 'remote-node' covers other nodes, and 'init' covers endpoints whose identity has not yet been resolved."
    },
    {
        id: 40,
        question: "You want to allow pods labelled app=frontend in the namespace 'web' to reach your backend pods in another namespace. How do you match that namespace in fromEndpoints?",
        options: [
            "Add a top-level 'namespace: web' field to the rule",
            "Add the label k8s:io.kubernetes.pod.namespace: web to the selector",
            "Use the selector ns=web, which Cilium adds to every pod",
            "Namespaces cannot be selected, so a clusterwide policy is required"
        ],
        answer: "Add the label k8s:io.kubernetes.pod.namespace: web to the selector",
        explanation: "Cilium attaches the label 'io.kubernetes.pod.namespace' to every endpoint. Adding 'k8s:io.kubernetes.pod.namespace: web' to the matchLabels selects pods from that namespace. Without it, a namespaced policy's fromEndpoints only matches pods in its own namespace."
    },
    {
        id: 41,
        question: "Which policy allows only HTTP GET requests to paths beginning with /public on port 80 of a backend?",
        options: [
            "An ingress rule with toPorts on port 80 and an icmps section that lists GET",
            "An ingress rule with fromCIDRSet that lists /public as the excluded path",
            "An ingress rule on port 80 with rules.http matching method GET and path /public.*",
            "An ingressDeny rule on port 80 with an http section that lists every other method"
        ],
        answer: "An ingress rule on port 80 with rules.http matching method GET and path /public.*",
        explanation: "L7 HTTP policies go under toPorts.rules.http, where you match method, path (a regular expression) and headers. Envoy then enforces the rule and rejects requests that do not match, typically with HTTP 403. CIDR and ICMP sections are L3/L4 constructs."
    },
    {
        id: 42,
        question: "A request is blocked by an L7 HTTP rule in a CiliumNetworkPolicy. What does the client typically see?",
        options: [
            "The TCP connection is silently dropped and eventually times out",
            "An ICMP host unreachable message is returned",
            "The request is redirected to a Cilium error page with status 302",
            "An HTTP 403 Access Denied response from the proxy"
        ],
        answer: "An HTTP 403 Access Denied response from the proxy",
        explanation: "L7 policy is enforced by Envoy, which has already accepted the TCP connection, so it answers a denied request with HTTP 403. L3/L4 denies, in contrast, cause packets to be dropped in the eBPF datapath, which leads to timeouts."
    },
    {
        id: 43,
        question: "You want to allow egress to 10.0.0.0/8 except the 10.96.0.0/12 range. Which construct expresses this?",
        options: [
            "toCIDRSet with cidr 10.0.0.0/8 and except [10.96.0.0/12]",
            "toCIDR with the entry 10.0.0.0/8-10.96.0.0/12",
            "toEntities with world and a separate toCIDR deny list",
            "toFQDNs with matchPattern 10.*.*.* excluding 10.96.*"
        ],
        answer: "toCIDRSet with cidr 10.0.0.0/8 and except [10.96.0.0/12]",
        explanation: "toCIDRSet accepts a 'cidr' together with an 'except' list of sub-ranges to exclude. 'toCIDR' only takes a plain list of prefixes, and toFQDNs works with DNS names, not IP ranges."
    },
    {
        id: 44,
        question: "Which command, run inside a Cilium agent pod, lists the endpoints on that node together with their identities and policy enforcement status?",
        options: [
            "cilium-dbg identity watch",
            "cilium-dbg endpoint list",
            "cilium-dbg bpf ct flush",
            "cilium-dbg service list --policy"
        ],
        answer: "cilium-dbg endpoint list",
        explanation: "'cilium-dbg endpoint list' shows each endpoint's ID, ingress and egress policy enforcement state, identity, labels and IPs. 'bpf ct flush' clears connection tracking entries, and 'service list' shows load balancer services."
    },
    {
        id: 45,
        question: "What is the purpose of policy audit mode in Cilium?",
        options: [
            "To record every change made to a policy object in the Kubernetes audit log",
            "To require an approval workflow before new policies are enforced",
            "To report traffic that would be denied as AUDIT verdicts without dropping it",
            "To export every policy as a signed bundle for compliance reporting"
        ],
        answer: "To report traffic that would be denied as AUDIT verdicts without dropping it",
        explanation: "With policy audit mode, Cilium evaluates policies but does not drop traffic that would be denied. Hubble shows those flows with the AUDIT verdict instead. This lets you roll out policies safely and check them against real traffic first."
    },
    {
        id: 46,
        question: "Which label lets a CiliumNetworkPolicy select pods by the Kubernetes ServiceAccount they run as?",
        options: [
            "k8s:serviceaccount.kubernetes.io/name",
            "k8s:io.kubernetes.pod.serviceaccount",
            "k8s:cilium.io/account",
            "k8s:io.cilium.k8s.policy.serviceaccount"
        ],
        answer: "k8s:io.cilium.k8s.policy.serviceaccount",
        explanation: "Cilium adds the label 'io.cilium.k8s.policy.serviceaccount' to each endpoint, so selectors can match pods by ServiceAccount. This is useful when several workloads share labels but use different ServiceAccounts. The other labels are not set by Cilium."
    },
    {
        id: 47,
        question: "Does Cilium enforce standard Kubernetes NetworkPolicy resources (networking.k8s.io/v1)?",
        options: [
            "No, only CiliumNetworkPolicy resources are enforced",
            "Yes, it is enforced alongside Cilium's own policy types",
            "Only after they are converted with the cilium policy import command",
            "Only for egress rules, while ingress requires CiliumNetworkPolicy"
        ],
        answer: "Yes, it is enforced alongside Cilium's own policy types",
        explanation: "Cilium fully supports Kubernetes NetworkPolicy and enforces it together with CiliumNetworkPolicy and CiliumClusterwideNetworkPolicy. The Cilium resources add features such as L7 rules, entities, FQDNs and deny rules."
    },
    {
        id: 48,
        question: "Which policy feature applies network policy to the Kubernetes nodes themselves (the host network namespace), not just to pods?",
        options: [
            "Egress gateway policies selected with an egressGateway field",
            "Namespaced CiliumNetworkPolicies with hostNetwork: true",
            "Kubernetes NetworkPolicy with an ipBlock for node IPs",
            "Host policies with a nodeSelector in a clusterwide policy"
        ],
        answer: "Host policies with a nodeSelector in a clusterwide policy",
        explanation: "Host firewall policies are written as CiliumClusterwideNetworkPolicy with a 'nodeSelector' and require the host firewall feature to be enabled. Kubernetes NetworkPolicy and namespaced CiliumNetworkPolicy cannot select the host endpoint."
    },

    // ===== Service Mesh (Q49-64) =====
    {
        id: 49,
        question: "How does Cilium Service Mesh mainly differ from traditional sidecar-based service meshes?",
        options: [
            "It requires a sidecar proxy in every pod but uses a lighter proxy than Envoy",
            "It does L3/L4 work in eBPF and uses a shared per-node Envoy instead of sidecars",
            "It only supports L4 features and cannot inspect or route HTTP traffic",
            "It runs all proxies centrally on dedicated gateway nodes outside the cluster"
        ],
        answer: "It does L3/L4 work in eBPF and uses a shared per-node Envoy instead of sidecars",
        explanation: "Cilium Service Mesh is sidecarless. L3/L4 features are handled in eBPF, and L7 features use a per-node Envoy. This reduces resource use and latency compared with injecting a proxy into every pod, while still supporting HTTP routing and policy."
    },
    {
        id: 50,
        question: "Which Helm value enables Cilium's built-in Kubernetes Ingress controller?",
        options: [
            "ingress.cilium.enabled=true",
            "envoy.ingress=true",
            "serviceMesh.ingress=on",
            "ingressController.enabled=true"
        ],
        answer: "ingressController.enabled=true",
        explanation: "Setting 'ingressController.enabled=true' turns on Cilium's Ingress controller, which serves Ingress resources with ingressClassName 'cilium'. It requires kube-proxy replacement (or the equivalent features) and uses the per-node Envoy for L7 processing."
    },
    {
        id: 51,
        question: "What is the difference between the 'dedicated' and 'shared' load balancer modes of the Cilium Ingress controller?",
        options: [
            "Dedicated creates a LoadBalancer Service per Ingress, while shared uses one LoadBalancer Service for all Ingresses",
            "Dedicated runs a separate Envoy Deployment per Ingress, while shared runs Envoy inside the cilium-operator",
            "Dedicated only supports TLS passthrough, while shared only supports TLS termination at the Envoy proxy",
            "Dedicated is for IPv6 traffic only, while shared mode handles both the IPv4 and IPv6 address families"
        ],
        answer: "Dedicated creates a LoadBalancer Service per Ingress, while shared uses one LoadBalancer Service for all Ingresses",
        explanation: "In 'dedicated' mode, each Ingress gets its own LoadBalancer Service and IP. In 'shared' mode (the default), all Ingresses share one LoadBalancer Service, which saves IP addresses. Either way, Envoy runs per node rather than per Ingress."
    },
    {
        id: 52,
        question: "What must be in place before you enable Cilium's Gateway API support with gatewayAPI.enabled=true?",
        options: [
            "Istio must be installed so that Cilium can reuse its control plane",
            "Hubble Relay must be running so that routes can be validated",
            "The Gateway API CRDs must be installed in the cluster",
            "Cluster Mesh must be enabled to distribute Gateway objects"
        ],
        answer: "The Gateway API CRDs must be installed in the cluster",
        explanation: "Cilium implements the Gateway API but does not ship its CRDs. GatewayClass, Gateway, HTTPRoute and the other required CRDs must be installed before Cilium starts with Gateway API enabled. Kube-proxy replacement is also a prerequisite."
    },
    {
        id: 53,
        question: "Which Gateway API resource defines how HTTP requests that reach a Gateway are matched and forwarded to backend Services?",
        options: [
            "HTTPRoute",
            "GatewayClass",
            "ReferenceGrant",
            "BackendTLSPolicy"
        ],
        answer: "HTTPRoute",
        explanation: "An HTTPRoute attaches to a Gateway and defines match conditions (host, path, headers, method) along with backendRefs and filters. GatewayClass names the implementation (for example 'cilium'), and ReferenceGrant allows references across namespaces."
    },
    {
        id: 54,
        question: "With Cilium's Gateway API implementation, how do you send 90% of traffic to service v1 and 10% to service v2?",
        options: [
            "Create two Gateways and set the replica counts of the Deployments to 9 and 1",
            "Annotate both Services with service.cilium.io/weight set to 90 and 10",
            "Use a CiliumNetworkPolicy with a percentage field in the toServices rule",
            "List both Services as backendRefs in one HTTPRoute rule with weights 90 and 10"
        ],
        answer: "List both Services as backendRefs in one HTTPRoute rule with weights 90 and 10",
        explanation: "The Gateway API supports weighted traffic splitting natively: each backendRef in an HTTPRoute rule can have a 'weight'. This is the standard way to do canary releases. Network policies do not split traffic, and changing replica counts only approximates the split."
    },
    {
        id: 55,
        question: "Which GatewayClass controllerName does Cilium's Gateway API implementation use?",
        options: [
            "io.cilium/gateway-controller",
            "gateway.envoyproxy.io/cilium",
            "networking.k8s.io/cilium",
            "cilium.io/ingress-controller"
        ],
        answer: "io.cilium/gateway-controller",
        explanation: "Cilium creates or uses a GatewayClass named 'cilium' with controllerName 'io.cilium/gateway-controller'. Gateways that reference this class are handled by Cilium. The other controller names are made up."
    },
    {
        id: 56,
        question: "How does Cilium's mutual authentication feature verify workload identities?",
        options: [
            "Through Kubernetes ServiceAccount tokens that each application sends in HTTP headers",
            "Through SPIFFE identities issued by SPIRE, with the handshake performed by the agents",
            "Through static TLS certificates that an administrator copies into each pod as a Secret",
            "Through IPsec security associations that are negotiated by the cilium-operator"
        ],
        answer: "Through SPIFFE identities issued by SPIRE, with the handshake performed by the agents",
        explanation: "Cilium's mutual authentication uses SPIFFE identities, typically issued by a SPIRE server deployed with Cilium. The agents perform the mTLS handshake out of band on behalf of the workloads, so applications need no changes or sidecars."
    },
    {
        id: 57,
        question: "Mutual authentication is enabled in the cluster. How do you require it for traffic from a particular client to a backend?",
        options: [
            "Annotate the backend pod with cilium.io/mtls: strict",
            "Set authentication.mode: required in the CiliumNetworkPolicy rule",
            "Create a PeerAuthentication resource in the backend namespace",
            "Add a TLS section to the backend's Kubernetes Service"
        ],
        answer: "Set authentication.mode: required in the CiliumNetworkPolicy rule",
        explanation: "Mutual authentication is requested per policy rule with 'authentication: mode: required' in a CiliumNetworkPolicy. Traffic matching that rule is only allowed after both identities are authenticated. PeerAuthentication is an Istio resource."
    },
    {
        id: 58,
        question: "Which Cilium custom resource lets you supply raw Envoy configuration, such as listeners and clusters, for advanced L7 traffic management?",
        options: [
            "CiliumEnvoyConfig",
            "CiliumProxyPolicy",
            "CiliumL7Route",
            "EnvoyFilter"
        ],
        answer: "CiliumEnvoyConfig",
        explanation: "CiliumEnvoyConfig (namespaced) and CiliumClusterwideEnvoyConfig let you define Envoy resources and redirect selected services to them. Cilium uses them internally for Ingress and Gateway API as well. EnvoyFilter is an Istio resource."
    },
    {
        id: 59,
        question: "Which features does Cilium Service Mesh provide without requiring sidecars?",
        options: [
            "Only L3 connectivity, while L7 routing requires installing an extra mesh",
            "Only Ingress, while service-to-service policy requires sidecar injection",
            "Only TLS encryption, while observability requires the Istio telemetry stack",
            "Traffic management, L7 policy, encryption, mutual auth and observability"
        ],
        answer: "Traffic management, L7 policy, encryption, mutual auth and observability",
        explanation: "Cilium Service Mesh covers the main service mesh capabilities, such as Ingress and Gateway API traffic management, L7-aware policy, transparent encryption, mutual authentication and Hubble observability, without injecting sidecars."
    },
    {
        id: 60,
        question: "Why does enabling the Cilium Ingress controller or Gateway API normally require kube-proxy replacement?",
        options: [
            "Because these features depend on Cilium's eBPF service handling to steer traffic to the per-node Envoy",
            "Because kube-proxy blocks every connection to the TCP ports 80 and 443 on all of the cluster nodes",
            "Because Ingress resources can only be stored in the kvstore when kube-proxy is uninstalled",
            "Because Hubble cannot record L7 flows while kube-proxy is running anywhere in the cluster"
        ],
        answer: "Because these features depend on Cilium's eBPF service handling to steer traffic to the per-node Envoy",
        explanation: "Cilium's Ingress and Gateway API implementations rely on its eBPF load balancing (kube-proxy replacement) to redirect traffic for the generated Services into Envoy. Kube-proxy does not block ports, and Hubble works whether kube-proxy is present or not."
    },
    {
        id: 61,
        question: "Which Gateway API route type would you use to route gRPC calls by service and method name?",
        options: [
            "GRPCRoute",
            "TCPRoute",
            "UDPRoute",
            "TLSRoute"
        ],
        answer: "GRPCRoute",
        explanation: "GRPCRoute matches gRPC requests on service and method and routes them to backends. Cilium supports it along with HTTPRoute and TLSRoute. TCPRoute and UDPRoute work at L4 and cannot see gRPC method names."
    },
    {
        id: 62,
        question: "A team wants L7 load balancing of gRPC requests across the backends of a regular ClusterIP Service, instead of per-connection balancing. Which Cilium feature can do this?",
        options: [
            "Setting sessionAffinity: ClientIP on the Service",
            "Enabling Maglev hashing for the Service",
            "Annotating the Service with service.cilium.io/lb-l7: enabled",
            "Switching the cluster's routing mode from tunnel to native routing"
        ],
        answer: "Annotating the Service with service.cilium.io/lb-l7: enabled",
        explanation: "The 'service.cilium.io/lb-l7' annotation (with Envoy configured for L7 load balancing) sends Service traffic through Envoy, which balances individual HTTP/2 or gRPC requests. Maglev and session affinity work per connection, so long-lived gRPC connections stay on one backend."
    },
    {
        id: 63,
        question: "Which statement about transparent encryption in Cilium Service Mesh is correct?",
        options: [
            "Applications must load a Cilium client library to encrypt their traffic",
            "Encryption is only applied to traffic that passes through an Ingress",
            "Encryption needs a sidecar so that the keys can be stored in each pod",
            "IPsec or WireGuard encrypt traffic between nodes with no application changes"
        ],
        answer: "IPsec or WireGuard encrypt traffic between nodes with no application changes",
        explanation: "Transparent encryption is done in the datapath with IPsec or WireGuard, so applications are not aware of it and do not need libraries or sidecars. It covers pod-to-pod traffic between nodes, and node-to-node traffic optionally."
    },
    {
        id: 64,
        question: "How can Cilium work together with Istio in the same cluster?",
        options: [
            "Cilium can act as the CNI and enforce L3/L4 policy while Istio provides its mesh features on top",
            "Cilium and Istio can never run in the same cluster because they both replace kube-proxy entirely",
            "Istio must be configured as the CNI and Cilium can then only be used to run the Hubble UI",
            "Cilium automatically uninstalls Istio sidecars whenever it detects them on any running pod"
        ],
        answer: "Cilium can act as the CNI and enforce L3/L4 policy while Istio provides its mesh features on top",
        explanation: "Cilium is commonly used as the CNI under Istio, providing networking, L3/L4 policy and observability, while Istio provides its own mesh features. Some care is needed (for example around socket-LB and mTLS-encrypted traffic), but the two can coexist."
    },

    // ===== Network Observability (Q65-74) =====
    {
        id: 65,
        question: "What is Hubble in the Cilium ecosystem?",
        options: [
            "A networking and security observability platform built on Cilium and eBPF",
            "A replacement for CoreDNS that adds DNS-based policy enforcement",
            "A metrics database that stores Prometheus data for Cilium clusters",
            "A tool for generating CiliumNetworkPolicies from Git repositories"
        ],
        answer: "A networking and security observability platform built on Cilium and eBPF",
        explanation: "Hubble uses data from Cilium's eBPF datapath to provide visibility into network flows, service dependencies, DNS, HTTP and policy verdicts. It is made up of the Hubble server (in the agent), Hubble Relay, Hubble UI and the hubble CLI."
    },
    {
        id: 66,
        question: "What is the purpose of Hubble Relay?",
        options: [
            "It forwards Hubble metrics to an external Prometheus remote-write endpoint",
            "It replays historical flows from disk so that past incidents can be analysed",
            "It connects to the Hubble server on every node and gives one cluster-wide API",
            "It relays DNS requests from pods to the upstream resolver to capture lookups"
        ],
        answer: "It connects to the Hubble server on every node and gives one cluster-wide API",
        explanation: "Each agent's Hubble server only sees flows on its own node. Hubble Relay connects to all of them and exposes one API, so the hubble CLI and Hubble UI can query flows across the whole cluster."
    },
    {
        id: 67,
        question: "Which command shows only dropped flows for pods in the 'payments' namespace and keeps streaming new events?",
        options: [
            "cilium endpoint list --namespace payments --dropped --follow",
            "hubble flows list --namespace payments --status error",
            "kubectl logs -n payments --all-containers --dropped -f",
            "hubble observe --namespace payments --verdict DROPPED --follow"
        ],
        answer: "hubble observe --namespace payments --verdict DROPPED --follow",
        explanation: "'hubble observe' supports filters such as --namespace, --pod, --verdict, --protocol and --port, and '--follow' streams new flows as they arrive. Filtering on DROPPED is one of the quickest ways to find traffic blocked by policy."
    },
    {
        id: 68,
        question: "How can you access Hubble Relay from your workstation with the hubble CLI without exposing it outside the cluster?",
        options: [
            "Run cilium hubble port-forward and point the hubble CLI at localhost",
            "Edit the Hubble Relay Service so it uses a NodePort on port 80",
            "SSH to a node and read the flow files from /var/log/hubble",
            "Install the hubble CLI inside every pod that you want to observe"
        ],
        answer: "Run cilium hubble port-forward and point the hubble CLI at localhost",
        explanation: "'cilium hubble port-forward' forwards a local port (4245 by default) to the Hubble Relay Service, and the hubble CLI connects to localhost:4245 by default. Flows are kept in an in-memory ring buffer, not in log files."
    },
    {
        id: 69,
        question: "Which Hubble verdict shows that a flow was blocked, for example by network policy?",
        options: [
            "FORWARDED",
            "DROPPED",
            "TRANSLATED",
            "REDIRECTED"
        ],
        answer: "DROPPED",
        explanation: "DROPPED means the packet was dropped, usually with a reason such as 'Policy denied'. FORWARDED means it was passed on, TRANSLATED shows address translation such as service load balancing, and REDIRECTED shows redirection to a proxy."
    },
    {
        id: 70,
        question: "Hubble shows L3/L4 flows for a service, but no HTTP method, path or status codes. What is the most likely reason?",
        options: [
            "Hubble only supports HTTP/2 and the service uses HTTP/1.1",
            "Hubble UI must be deployed before HTTP fields can be recorded",
            "No L7 policy rule redirects that traffic through the Envoy proxy",
            "The service must be annotated as global before its L7 data is visible"
        ],
        answer: "No L7 policy rule redirects that traffic through the Envoy proxy",
        explanation: "HTTP-level data comes from Envoy, so Hubble only sees it when the traffic is redirected to the proxy by an L7 rule in a network policy. Without that, Hubble shows L3/L4 information only. Hubble UI is just a frontend and does not change what is recorded."
    },
    {
        id: 71,
        question: "How can you make Hubble metrics such as DNS, drop and HTTP statistics available to Prometheus?",
        options: [
            "Enable the hubble.metrics.enabled Helm value with the metrics you want",
            "Run hubble observe -o prometheus on every node through a cron job",
            "Install the Prometheus Node Exporter with a Hubble plugin on each node",
            "Hubble metrics are pushed to Prometheus automatically without any configuration"
        ],
        answer: "Enable the hubble.metrics.enabled Helm value with the metrics you want",
        explanation: "Setting 'hubble.metrics.enabled' to a list such as '{dns,drop,tcp,flow,http}' makes each agent expose Hubble metrics on a metrics endpoint that Prometheus can scrape. They are off until you configure them."
    },
    {
        id: 72,
        question: "What does the Hubble UI service map mainly provide?",
        options: [
            "An editor for writing and applying Helm values to the Cilium installation",
            "A graph of service dependencies and the flows between them, including verdicts",
            "A dashboard of CPU and memory usage for each node in the cluster",
            "A log viewer that shows application stdout from every pod in a namespace"
        ],
        answer: "A graph of service dependencies and the flows between them, including verdicts",
        explanation: "Hubble UI automatically builds a service dependency map for a namespace from observed flows, with details such as protocols, L7 information and whether flows were forwarded or dropped. It is not a resource monitoring or log tool."
    },
    {
        id: 73,
        question: "Where does each Hubble server keep the flows it observes by default?",
        options: [
            "In the cluster's etcd under the /hubble prefix",
            "In a PersistentVolume attached to Hubble Relay",
            "In the cilium-operator's memory for the whole cluster",
            "In a fixed-size ring buffer held in memory on each node"
        ],
        answer: "In a fixed-size ring buffer held in memory on each node",
        explanation: "Each Hubble server keeps recent flows in an in-memory ring buffer of configurable size, so older flows are overwritten. For long-term storage, flows can be exported, for example with the Hubble exporter, or turned into metrics."
    },
    {
        id: 74,
        question: "Which command checks that the hubble CLI can reach Hubble and shows how many flows are currently buffered?",
        options: [
            "hubble status",
            "hubble version --server",
            "cilium hubble list",
            "hubble config check"
        ],
        answer: "hubble status",
        explanation: "'hubble status' connects to the configured Hubble server or Relay and reports health, current and maximum flow counts, and the number of connected nodes. It is a quick way to check connectivity before running 'hubble observe'."
    },

    // ===== Cluster Mesh (Q75-84) =====
    {
        id: 75,
        question: "What is the main purpose of Cilium Cluster Mesh?",
        options: [
            "To merge several clusters into one shared Kubernetes control plane",
            "To copy etcd backups between clusters for disaster recovery purposes",
            "To connect clusters for cross-cluster pod traffic, global services and policy",
            "To replace the Kubernetes scheduler with a scheduler that works across clusters"
        ],
        answer: "To connect clusters for cross-cluster pod traffic, global services and policy",
        explanation: "Cluster Mesh links the networking of several independent clusters. Pods can reach each other across clusters, services can be load-balanced globally and policies can reference identities in other clusters, while each cluster keeps its own control plane."
    },
    {
        id: 76,
        question: "Which requirement must be met before clusters can be connected with Cluster Mesh?",
        options: [
            "All clusters must share the same pod CIDR so that IPs stay consistent",
            "Unique cluster names and cluster IDs, plus non-overlapping pod CIDRs",
            "All clusters must run in the same cloud provider region and VPC",
            "The clusters must use kube-proxy rather than Cilium's kube-proxy replacement"
        ],
        answer: "Unique cluster names and cluster IDs, plus non-overlapping pod CIDRs",
        explanation: "Every cluster needs a unique 'cluster.name' and 'cluster.id', and pod CIDRs must not overlap so that pod IPs are unique across the mesh. Nodes must be able to reach each other, but the clusters can be in different regions or clouds."
    },
    {
        id: 77,
        question: "Which component exposes a cluster's state, such as identities, endpoints and services, to the other clusters in a Cluster Mesh?",
        options: [
            "Hubble Relay",
            "cilium-operator",
            "kube-apiserver",
            "clustermesh-apiserver"
        ],
        answer: "clustermesh-apiserver",
        explanation: "The clustermesh-apiserver runs an etcd instance populated with the cluster's Cilium state. Agents in remote clusters connect to it, usually through a LoadBalancer or NodePort Service. This avoids exposing the Kubernetes API server to other clusters."
    },
    {
        id: 78,
        question: "Which pair of Cilium CLI commands first enables Cluster Mesh in a cluster and then connects two clusters?",
        options: [
            "cilium mesh init, then cilium mesh join --token <token>",
            "cilium install --mesh, then kubectl apply -f clustermesh.yaml",
            "cilium clustermesh enable, then cilium clustermesh connect",
            "cilium clustermesh start, then cilium clustermesh peer --remote"
        ],
        answer: "cilium clustermesh enable, then cilium clustermesh connect",
        explanation: "'cilium clustermesh enable' deploys the clustermesh-apiserver in a cluster. 'cilium clustermesh connect --context <c1> --destination-context <c2>' then exchanges certificates and endpoints between the clusters. 'cilium clustermesh status' checks the result."
    },
    {
        id: 79,
        question: "How do you make a Kubernetes Service a global service that load-balances across matching backends in all connected clusters?",
        options: [
            "Set spec.type: Global on the Service object in every connected cluster",
            "Create a CiliumGlobalService resource in the kube-system namespace",
            "Same name and namespace in each cluster, plus service.cilium.io/global: \"true\"",
            "List the Service in a ClusterMeshServices ConfigMap in kube-system"
        ],
        answer: "Same name and namespace in each cluster, plus service.cilium.io/global: \"true\"",
        explanation: "Global services are matched by name and namespace across clusters and need the 'service.cilium.io/global: \"true\"' annotation. Cilium then merges backends from all clusters into the service's load-balancing set."
    },
    {
        id: 80,
        question: "Which annotation makes a global service prefer backends in the local cluster and fall back to remote backends only when none are available locally?",
        options: [
            "service.cilium.io/shared: \"false\"",
            "service.cilium.io/affinity: \"local\"",
            "service.cilium.io/topology: \"zone\"",
            "service.cilium.io/failover: \"remote\""
        ],
        answer: "service.cilium.io/affinity: \"local\"",
        explanation: "'service.cilium.io/affinity: \"local\"' prefers local backends and only uses remote ones when no healthy local backends exist, which is useful for failover. 'shared: \"false\"' stops a cluster's backends from being shared with other clusters."
    },
    {
        id: 81,
        question: "What does the annotation service.cilium.io/shared: \"false\" do on a global service in one cluster?",
        options: [
            "It stops the service from being treated as a global service in every cluster",
            "It deletes the remote copies of the service from all of the other clusters",
            "Other clusters stop receiving its local backends, but it can still use remote ones",
            "It shares only the service's DNS name with other clusters, not its endpoints"
        ],
        answer: "Other clusters stop receiving its local backends, but it can still use remote ones",
        explanation: "With 'shared: \"false\"', the local backends are not advertised to the rest of the mesh, but clients in that cluster can still reach backends in other clusters through the global service. The service stays global."
    },
    {
        id: 82,
        question: "How can a CiliumNetworkPolicy allow traffic only from pods in a specific remote cluster of the Cluster Mesh?",
        options: [
            "Match the label io.cilium.k8s.policy.cluster with the remote cluster's name in the selector",
            "Use toCIDR with the remote cluster's node CIDR, because pod identities are not shared",
            "Use the remote-node entity, which matches all of the pods in any remote cluster",
            "Cross-cluster traffic cannot be controlled with policy, only with firewall rules"
        ],
        answer: "Match the label io.cilium.k8s.policy.cluster with the remote cluster's name in the selector",
        explanation: "Identities are shared across the mesh, and each endpoint carries the label 'io.cilium.k8s.policy.cluster'. Matching it in fromEndpoints or toEndpoints limits a rule to pods in a given cluster. 'remote-node' refers to nodes, not pods."
    },
    {
        id: 83,
        question: "What does KVStoreMesh add to a Cluster Mesh deployment?",
        options: [
            "It replaces the etcd kvstore with a SQL database for storing all identities",
            "It caches remote cluster state locally, so agents only connect to their own cluster",
            "It encrypts all pod traffic between the clusters using WireGuard tunnels",
            "It automatically assigns unique cluster IDs when new clusters join the mesh"
        ],
        answer: "It caches remote cluster state locally, so agents only connect to their own cluster",
        explanation: "With KVStoreMesh, the clustermesh-apiserver in each cluster syncs remote cluster state into its local etcd, and agents only connect locally. This improves scalability and resilience because agents no longer connect directly to every remote cluster."
    },
    {
        id: 84,
        question: "Which command shows whether Cluster Mesh is enabled and whether all nodes are connected to the remote clusters?",
        options: [
            "cilium status --clusters",
            "kubectl get clustermesh -A",
            "cilium clustermesh status",
            "hubble observe --cluster all"
        ],
        answer: "cilium clustermesh status",
        explanation: "'cilium clustermesh status' reports the clustermesh-apiserver deployment and Service, and how many nodes are connected to each remote cluster. Adding '--wait' blocks until the connections are ready. There is no 'clustermesh' Kubernetes resource."
    },

    // ===== eBPF (Q85-94) =====
    {
        id: 85,
        question: "What is eBPF?",
        options: [
            "A userspace packet processing framework that bypasses the kernel by polling the NIC directly",
            "A Kubernetes API extension for defining custom networking resources in a declarative way",
            "A way to run sandboxed programs in the Linux kernel without changing kernel source or loading modules",
            "A file format for packaging kernel modules so that they can be signed and distributed to nodes"
        ],
        answer: "A way to run sandboxed programs in the Linux kernel without changing kernel source or loading modules",
        explanation: "eBPF lets verified programs run safely in the kernel when events happen, such as packet arrival, system calls or function entry. Kernel-bypass frameworks such as DPDK work differently, and eBPF is not a Kubernetes API or a module format."
    },
    {
        id: 86,
        question: "Which part of the kernel checks that an eBPF program is safe to run before loading it, for example that it terminates and does not access arbitrary memory?",
        options: [
            "The JIT compiler",
            "The eBPF verifier",
            "The kernel module loader",
            "The seccomp filter"
        ],
        answer: "The eBPF verifier",
        explanation: "The verifier analyses every eBPF program before it is loaded. It checks that loops are bounded, memory accesses are valid and only allowed helpers are called, and it rejects unsafe programs. The JIT compiler then turns verified bytecode into native machine code."
    },
    {
        id: 87,
        question: "What are eBPF maps mainly used for?",
        options: [
            "Mapping container images to the nodes that have cached them",
            "Mapping virtual memory pages of eBPF programs to physical memory",
            "Translating Kubernetes labels into iptables chain names",
            "Storing and sharing data between eBPF programs and userspace"
        ],
        answer: "Storing and sharing data between eBPF programs and userspace",
        explanation: "eBPF maps are kernel data structures (hash tables, arrays, LRU maps, LPM tries and others) that eBPF programs and userspace can read and write. Cilium uses them for policy, services, connection tracking, endpoints and more, and the agent updates them as the cluster changes."
    },
    {
        id: 88,
        question: "Which eBPF hook processes packets earliest, directly in the network driver before the kernel allocates a socket buffer?",
        options: [
            "tc ingress",
            "cgroup/connect4",
            "XDP (eXpress Data Path)",
            "kprobe on tcp_sendmsg"
        ],
        answer: "XDP (eXpress Data Path)",
        explanation: "XDP programs run in the driver when a packet is received, before an sk_buff is allocated, which makes XDP ideal for fast dropping and load balancing. tc hooks run later in the stack, cgroup hooks run at the socket layer, and kprobes trace kernel functions."
    },
    {
        id: 89,
        question: "Why does Cilium's eBPF-based datapath scale better than large iptables rule sets?",
        options: [
            "eBPF looks up state in hash maps in near-constant time, while iptables walks rules one by one",
            "eBPF runs entirely in userspace, so it avoids kernel context switches for every single packet",
            "eBPF compresses packets before they are forwarded, which reduces the bandwidth that is used",
            "eBPF stores all of its rules on disk, which avoids memory limits on very large clusters"
        ],
        answer: "eBPF looks up state in hash maps in near-constant time, while iptables walks rules one by one",
        explanation: "iptables evaluates rules in sequence, so cost grows with the number of services and policies, and updates often rewrite whole tables. Cilium's eBPF programs use hash map lookups that stay fast as the cluster grows, and maps can be updated incrementally. eBPF runs in the kernel."
    },
    {
        id: 90,
        question: "Why does Cilium pin eBPF maps in the BPF filesystem (/sys/fs/bpf)?",
        options: [
            "So that the operator can copy the maps to other nodes over NFS",
            "So that maps and their state survive restarts of the Cilium agent",
            "So that maps are written to disk, which reduces memory use",
            "So that applications can modify policies by editing the files"
        ],
        answer: "So that maps and their state survive restarts of the Cilium agent",
        explanation: "Pinning maps in bpffs keeps them alive independently of the process that created them. When the agent restarts or upgrades, it can reattach to existing maps (connection tracking, services, policy), so the datapath keeps working without interrupting traffic. bpffs lives in memory."
    },
    {
        id: 91,
        question: "Where does Cilium attach eBPF programs to apply policy and forwarding for each pod's traffic?",
        options: [
            "Only to the node's physical NIC with XDP, since pods share it",
            "To the tc hooks of each pod's host-side veth interface, among other places",
            "Inside the application binary, through an LD_PRELOAD library",
            "To the kube-proxy process, using uprobes on its iptables calls"
        ],
        answer: "To the tc hooks of each pod's host-side veth interface, among other places",
        explanation: "Cilium attaches eBPF programs to the tc (or tcx) hooks on the host side of each pod's veth (lxc) interface, as well as to host and tunnel devices, socket hooks and optionally XDP on physical devices. This lets it enforce policy per endpoint without changing the application."
    },
    {
        id: 92,
        question: "What is an eBPF tail call?",
        options: [
            "A system call that userspace uses to read the last entries of a map",
            "A request that the kernel sends to the agent when a map is full",
            "A debugging feature that prints the last instructions run by a program",
            "A jump from one eBPF program to another without returning to the caller"
        ],
        answer: "A jump from one eBPF program to another without returning to the caller",
        explanation: "Tail calls let an eBPF program pass control to another program stored in a program array map, reusing the same stack frame. Cilium uses them to split large datapath logic into smaller programs that each pass the verifier and can be swapped independently."
    },
    {
        id: 93,
        question: "Which tool is commonly used to inspect loaded eBPF programs and maps on a Linux node?",
        options: [
            "bpftool",
            "ebpfctl",
            "iptables-save",
            "tcpdump -bpf"
        ],
        answer: "bpftool",
        explanation: "bpftool is the standard kernel tool for listing and inspecting eBPF programs, maps and links ('bpftool prog show', 'bpftool map dump'). Cilium also offers 'cilium-dbg bpf ...' commands that show its own maps in a readable format."
    },
    {
        id: 94,
        question: "What do eBPF helper functions provide?",
        options: [
            "A way for eBPF programs to call any arbitrary function anywhere in the kernel",
            "Userspace libraries that convert Helm values into eBPF bytecode during installation",
            "Defined kernel functions that programs may call, for example to access maps or modify packets",
            "Optional kernel modules that have to be loaded before each eBPF program can run"
        ],
        answer: "Defined kernel functions that programs may call, for example to access maps or modify packets",
        explanation: "eBPF programs cannot call arbitrary kernel functions. Instead they use a defined set of helper functions, such as bpf_map_lookup_elem, bpf_redirect and bpf_skb_store_bytes. The verifier checks which helpers each program type may use."
    },

    // ===== BGP and External Networking (Q95-100) =====
    {
        id: 95,
        question: "What does the Cilium BGP Control Plane allow you to do?",
        options: [
            "Replace the Kubernetes API server with a BGP route reflector",
            "Advertise pod CIDRs and Service IPs to external routers over BGP",
            "Run BGP between pods to replace Kubernetes service discovery",
            "Encrypt pod traffic using keys exchanged through BGP sessions"
        ],
        answer: "Advertise pod CIDRs and Service IPs to external routers over BGP",
        explanation: "With bgpControlPlane.enabled=true, Cilium agents peer with upstream routers and advertise routes for pod CIDRs, LoadBalancer IPs and other Service IPs. This makes cluster workloads reachable from the external network without extra tools."
    },
    {
        id: 96,
        question: "In the BGP Control Plane v2 API, which resource defines which nodes run BGP and which peers they connect to?",
        options: [
            "CiliumBGPAdvertisement",
            "CiliumLoadBalancerIPPool",
            "CiliumL2AnnouncementPolicy",
            "CiliumBGPClusterConfig"
        ],
        answer: "CiliumBGPClusterConfig",
        explanation: "CiliumBGPClusterConfig selects nodes with a nodeSelector and defines BGP instances and their peers. CiliumBGPPeerConfig holds peer settings such as timers and address families, and CiliumBGPAdvertisement defines which routes are advertised. The older CiliumBGPPeeringPolicy is the deprecated v1 API."
    },
    {
        id: 97,
        question: "A Service of type LoadBalancer on a bare-metal cluster stays in <pending>. Which Cilium feature can assign it an external IP address?",
        options: [
            "LB IPAM with a CiliumLoadBalancerIPPool",
            "Cluster-pool IPAM run by the operator",
            "The Hubble Relay Service",
            "Socket-based load balancing"
        ],
        answer: "LB IPAM with a CiliumLoadBalancerIPPool",
        explanation: "Cilium's LB IPAM assigns IPs to LoadBalancer Services from the ranges defined in CiliumLoadBalancerIPPool resources. The IPs can then be announced with BGP or L2 announcements. Cluster-pool IPAM only allocates pod IPs."
    },
    {
        id: 98,
        question: "On a flat layer 2 network with no BGP-capable router, how can Cilium make LoadBalancer IPs reachable from other hosts on the same subnet?",
        options: [
            "By enabling native routing so the IPs are added to the routing table of every host",
            "By using Cluster Mesh to advertise the IPs to the other hosts on the subnet",
            "By using L2 announcements, where a selected node answers ARP requests for the IP",
            "By configuring each client to use the cilium-operator as its default gateway"
        ],
        answer: "By using L2 announcements, where a selected node answers ARP requests for the IP",
        explanation: "With L2 announcements (configured with CiliumL2AnnouncementPolicy), one node is elected per Service and answers ARP (or NDP) requests for its IP, so clients on the same L2 segment send traffic there. It works without BGP, much like MetalLB's L2 mode."
    },
    {
        id: 99,
        question: "An external firewall only allows traffic from known source IPs. How can Cilium make pods in a namespace leave the cluster with a fixed, predictable source IP?",
        options: [
            "Annotate each pod with a static IP address that is taken from the node subnet",
            "Use a CiliumEgressGatewayPolicy to route their traffic through a gateway node's fixed IP",
            "Turn off masquerading so that the pods use their own pod IPs as the source address",
            "Run the pods with hostNetwork enabled, pinned to one dedicated node in the cluster"
        ],
        answer: "Use a CiliumEgressGatewayPolicy to route their traffic through a gateway node's fixed IP",
        explanation: "The Egress Gateway feature uses CiliumEgressGatewayPolicy to route selected pods' traffic to external destinations through specific gateway nodes, where it is masqueraded to a defined egress IP. It requires BPF masquerading and kube-proxy replacement."
    },
    {
        id: 100,
        question: "Which Cilium BGP v2 resource controls which prefixes are advertised, such as pod CIDRs or LoadBalancer IPs selected by Service labels?",
        options: [
            "CiliumBGPPeerConfig",
            "CiliumBGPNodeConfigOverride",
            "CiliumBGPClusterConfig",
            "CiliumBGPAdvertisement"
        ],
        answer: "CiliumBGPAdvertisement",
        explanation: "CiliumBGPAdvertisement defines what is advertised (for example PodCIDR or Service addresses selected by labels) along with attributes such as communities. A CiliumBGPPeerConfig selects advertisements by label, CiliumBGPClusterConfig defines instances and peers, and CiliumBGPNodeConfigOverride sets per-node values such as the router ID."
    }
];

const ccaCorrectAnswers = {
    1: 'C',     2: 'A',     3: 'D',     4: 'B',     5: 'C',     6: 'C',     7: 'D',     8: 'A',     9: 'B',     10: 'D',
    11: 'B',    12: 'D',    13: 'C',    14: 'C',    15: 'B',    16: 'D',    17: 'A',    18: 'B',    19: 'D',    20: 'A',
    21: 'C',    22: 'D',    23: 'A',    24: 'D',    25: 'A',    26: 'B',    27: 'C',    28: 'D',    29: 'C',    30: 'B',
    31: 'D',    32: 'B',    33: 'C',    34: 'A',    35: 'B',    36: 'D',    37: 'A',    38: 'C',    39: 'A',    40: 'B',
    41: 'C',    42: 'D',    43: 'A',    44: 'B',    45: 'C',    46: 'D',    47: 'B',    48: 'D',    49: 'B',    50: 'D',
    51: 'A',    52: 'C',    53: 'A',    54: 'D',    55: 'A',    56: 'B',    57: 'B',    58: 'A',    59: 'D',    60: 'A',
    61: 'A',    62: 'C',    63: 'D',    64: 'A',    65: 'A',    66: 'C',    67: 'D',    68: 'A',    69: 'B',    70: 'C',
    71: 'A',    72: 'B',    73: 'D',    74: 'A',    75: 'C',    76: 'B',    77: 'D',    78: 'C',    79: 'C',    80: 'B',
    81: 'C',    82: 'A',    83: 'B',    84: 'C',    85: 'C',    86: 'B',    87: 'D',    88: 'C',    89: 'A',    90: 'B',
    91: 'B',    92: 'D',    93: 'A',    94: 'C',    95: 'B',    96: 'D',    97: 'A',    98: 'C',    99: 'B',    100: 'D'
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { examInfo: ccaExamInfo, questions: ccaQuestions, correctAnswers: ccaCorrectAnswers, topicMappings: ccaTopicMappings };
}

// Make all variables globally accessible for dynamic loading
window.examInfo = ccaExamInfo;
window.questions = ccaQuestions;
window.correctAnswers = ccaCorrectAnswers;
window.topicMappings = ccaTopicMappings;

// AI Generation Metadata
window.aiGenerated = {
    platform: 'cert-practice-platform',
    generated: '2026-12-13',
    disclaimer: 'This content was generated using AI and should be verified against official Cilium documentation at https://docs.cilium.io/'
};
