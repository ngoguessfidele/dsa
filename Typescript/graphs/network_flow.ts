/**
 * Network Flow Algorithms in TypeScript
 * 
 * Algorithms for maximum flow and related problems.
 */

// ==================== TYPE DEFINITIONS ====================

interface FlowResult {
    maxFlow: number;
    flowGraph: number[][];
}

interface MinCutResult {
    maxFlow: number;
    sourceSet: number[];
    sinkSet: number[];
    cutEdges: [number, number, number][]; // [from, to, capacity]
}

// ==================== FORD-FULKERSON (EDMONDS-KARP) ====================

/**
 * Ford-Fulkerson Algorithm with BFS (Edmonds-Karp)
 * 
 * Time Complexity: O(V * E^2)
 * Space Complexity: O(V^2)
 * 
 * Strengths:
 *   - Guaranteed polynomial time
 *   - Finds augmenting paths efficiently
 * 
 * Weaknesses:
 *   - Slower than Dinic's for large graphs
 * 
 * PSEUDOCODE:
 * EDMONDS_KARP(capacity, source, sink):
 *   V ← number of vertices
 *   flow ← 0
 *   
 *   while true do
 *     // BFS to find augmenting path
 *     parent ← BFS(capacity, source, sink)
 *     
 *     if parent[sink] = -1 then
 *       break  // No augmenting path
 *     end if
 *     
 *     // Find minimum capacity along path
 *     pathFlow ← ∞
 *     v ← sink
 *     while v ≠ source do
 *       u ← parent[v]
 *       pathFlow ← min(pathFlow, capacity[u][v])
 *       v ← u
 *     end while
 *     
 *     // Update capacities
 *     v ← sink
 *     while v ≠ source do
 *       u ← parent[v]
 *       capacity[u][v] ← capacity[u][v] - pathFlow
 *       capacity[v][u] ← capacity[v][u] + pathFlow
 *       v ← u
 *     end while
 *     
 *     flow ← flow + pathFlow
 *   end while
 *   
 *   return flow
 */
function edmondsKarp(capacity: number[][], source: number, sink: number): FlowResult {
    const V = capacity.length;
    
    // Create residual graph
    const residual: number[][] = [];
    for (let i = 0; i < V; i++) {
        residual[i] = [...capacity[i]];
    }
    
    let maxFlow = 0;
    
    // BFS to find augmenting path
    function bfs(): number[] {
        const parent: number[] = new Array(V).fill(-1);
        const visited: boolean[] = new Array(V).fill(false);
        const queue: number[] = [source];
        visited[source] = true;
        
        while (queue.length > 0) {
            const u = queue.shift()!;
            
            for (let v = 0; v < V; v++) {
                if (!visited[v] && residual[u][v] > 0) {
                    visited[v] = true;
                    parent[v] = u;
                    queue.push(v);
                    
                    if (v === sink) {
                        return parent;
                    }
                }
            }
        }
        
        return parent;
    }
    
    while (true) {
        const parent = bfs();
        
        if (parent[sink] === -1) {
            break; // No augmenting path found
        }
        
        // Find minimum capacity along path
        let pathFlow = Infinity;
        let v = sink;
        
        while (v !== source) {
            const u = parent[v];
            pathFlow = Math.min(pathFlow, residual[u][v]);
            v = u;
        }
        
        // Update residual capacities
        v = sink;
        while (v !== source) {
            const u = parent[v];
            residual[u][v] -= pathFlow;
            residual[v][u] += pathFlow;
            v = u;
        }
        
        maxFlow += pathFlow;
    }
    
    // Calculate actual flow graph
    const flowGraph: number[][] = [];
    for (let i = 0; i < V; i++) {
        flowGraph[i] = [];
        for (let j = 0; j < V; j++) {
            flowGraph[i][j] = Math.max(0, capacity[i][j] - residual[i][j]);
        }
    }
    
    return { maxFlow, flowGraph };
}

// ==================== DINIC'S ALGORITHM ====================

/**
 * Dinic's Algorithm
 * 
 * Time Complexity: O(V^2 * E)
 * Space Complexity: O(V^2)
 * 
 * Strengths:
 *   - Faster than Edmonds-Karp for dense graphs
 *   - O(E * sqrt(V)) for unit capacity graphs
 * 
 * Weaknesses:
 *   - More complex implementation
 * 
 * PSEUDOCODE:
 * DINIC(capacity, source, sink):
 *   V ← number of vertices
 *   flow ← 0
 *   
 *   while BFS_LEVEL(source, sink) do
 *     while true do
 *       pushed ← DFS_PUSH(source, sink, ∞)
 *       if pushed = 0 then break
 *       flow ← flow + pushed
 *     end while
 *   end while
 *   
 *   return flow
 */
function dinic(capacity: number[][], source: number, sink: number): FlowResult {
    const V = capacity.length;
    
    // Create residual graph
    const residual: number[][] = [];
    for (let i = 0; i < V; i++) {
        residual[i] = [...capacity[i]];
    }
    
    let maxFlow = 0;
    const level: number[] = new Array(V);
    
    // BFS to build level graph
    function bfsLevel(): boolean {
        level.fill(-1);
        level[source] = 0;
        const queue: number[] = [source];
        
        while (queue.length > 0) {
            const u = queue.shift()!;
            
            for (let v = 0; v < V; v++) {
                if (level[v] === -1 && residual[u][v] > 0) {
                    level[v] = level[u] + 1;
                    queue.push(v);
                }
            }
        }
        
        return level[sink] !== -1;
    }
    
    // DFS to find blocking flow
    function dfsPush(u: number, pushed: number, iter: number[]): number {
        if (u === sink) {
            return pushed;
        }
        
        for (; iter[u] < V; iter[u]++) {
            const v = iter[u];
            
            if (level[v] === level[u] + 1 && residual[u][v] > 0) {
                const d = dfsPush(v, Math.min(pushed, residual[u][v]), iter);
                
                if (d > 0) {
                    residual[u][v] -= d;
                    residual[v][u] += d;
                    return d;
                }
            }
        }
        
        return 0;
    }
    
    while (bfsLevel()) {
        const iter: number[] = new Array(V).fill(0);
        let pushed: number;
        
        while ((pushed = dfsPush(source, Infinity, iter)) > 0) {
            maxFlow += pushed;
        }
    }
    
    // Calculate actual flow graph
    const flowGraph: number[][] = [];
    for (let i = 0; i < V; i++) {
        flowGraph[i] = [];
        for (let j = 0; j < V; j++) {
            flowGraph[i][j] = Math.max(0, capacity[i][j] - residual[i][j]);
        }
    }
    
    return { maxFlow, flowGraph };
}

// ==================== MIN-CUT ====================

/**
 * Find minimum cut (using max-flow)
 * 
 * By Max-Flow Min-Cut Theorem:
 * Maximum flow = Minimum cut capacity
 * 
 * PSEUDOCODE:
 * MIN_CUT(capacity, source, sink):
 *   maxFlow ← EDMONDS_KARP(capacity, source, sink)
 *   
 *   // BFS from source in residual graph
 *   visited ← BFS_REACHABLE(source, residual)
 *   
 *   sourceSet ← vertices reachable from source
 *   sinkSet ← remaining vertices
 *   cutEdges ← edges crossing from sourceSet to sinkSet
 *   
 *   return (maxFlow, sourceSet, sinkSet, cutEdges)
 */
function minCut(capacity: number[][], source: number, sink: number): MinCutResult {
    const V = capacity.length;
    
    // Create residual graph
    const residual: number[][] = [];
    for (let i = 0; i < V; i++) {
        residual[i] = [...capacity[i]];
    }
    
    // Run max flow to get residual graph
    // BFS to find augmenting path
    function bfs(): number[] {
        const parent: number[] = new Array(V).fill(-1);
        const visited: boolean[] = new Array(V).fill(false);
        const queue: number[] = [source];
        visited[source] = true;
        
        while (queue.length > 0) {
            const u = queue.shift()!;
            
            for (let v = 0; v < V; v++) {
                if (!visited[v] && residual[u][v] > 0) {
                    visited[v] = true;
                    parent[v] = u;
                    queue.push(v);
                }
            }
        }
        
        return parent;
    }
    
    let maxFlow = 0;
    
    while (true) {
        const parent = bfs();
        
        if (parent[sink] === -1) {
            break;
        }
        
        let pathFlow = Infinity;
        let v = sink;
        
        while (v !== source) {
            const u = parent[v];
            pathFlow = Math.min(pathFlow, residual[u][v]);
            v = u;
        }
        
        v = sink;
        while (v !== source) {
            const u = parent[v];
            residual[u][v] -= pathFlow;
            residual[v][u] += pathFlow;
            v = u;
        }
        
        maxFlow += pathFlow;
    }
    
    // Find vertices reachable from source in residual graph
    const visited: boolean[] = new Array(V).fill(false);
    const queue: number[] = [source];
    visited[source] = true;
    
    while (queue.length > 0) {
        const u = queue.shift()!;
        
        for (let v = 0; v < V; v++) {
            if (!visited[v] && residual[u][v] > 0) {
                visited[v] = true;
                queue.push(v);
            }
        }
    }
    
    const sourceSet: number[] = [];
    const sinkSet: number[] = [];
    const cutEdges: [number, number, number][] = [];
    
    for (let i = 0; i < V; i++) {
        if (visited[i]) {
            sourceSet.push(i);
        } else {
            sinkSet.push(i);
        }
    }
    
    // Find cut edges
    for (const u of sourceSet) {
        for (const v of sinkSet) {
            if (capacity[u][v] > 0) {
                cutEdges.push([u, v, capacity[u][v]]);
            }
        }
    }
    
    return { maxFlow, sourceSet, sinkSet, cutEdges };
}

// ==================== BIPARTITE MATCHING ====================

/**
 * Maximum Bipartite Matching using Max Flow
 * 
 * Time Complexity: O(V * E) using Hungarian algorithm equivalence
 * Space Complexity: O(V^2)
 * 
 * PSEUDOCODE:
 * BIPARTITE_MATCHING(leftSize, rightSize, edges):
 *   // Create flow network
 *   // Source = 0, Left vertices = 1..leftSize
 *   // Right vertices = leftSize+1..leftSize+rightSize
 *   // Sink = leftSize + rightSize + 1
 *   
 *   V ← leftSize + rightSize + 2
 *   capacity ← V x V matrix of zeros
 *   
 *   // Add edges from source to left vertices
 *   for i ← 1 to leftSize do
 *     capacity[0][i] ← 1
 *   end for
 *   
 *   // Add edges between left and right
 *   for each (u, v) in edges do
 *     capacity[u][leftSize + v] ← 1
 *   end for
 *   
 *   // Add edges from right vertices to sink
 *   for i ← 1 to rightSize do
 *     capacity[leftSize + i][V - 1] ← 1
 *   end for
 *   
 *   return MAX_FLOW(capacity, 0, V - 1)
 */
function bipartiteMatching(
    leftSize: number,
    rightSize: number,
    edges: [number, number][] // edges[i] = [leftVertex, rightVertex]
): { matchingSize: number; matching: [number, number][] } {
    const source = 0;
    const sink = leftSize + rightSize + 1;
    const V = sink + 1;
    
    // Create capacity matrix
    const capacity: number[][] = [];
    for (let i = 0; i < V; i++) {
        capacity[i] = new Array(V).fill(0);
    }
    
    // Add edges from source to left vertices (1-indexed in flow network)
    for (let i = 1; i <= leftSize; i++) {
        capacity[source][i] = 1;
    }
    
    // Add edges between left and right vertices
    for (const [u, v] of edges) {
        // u is 0-indexed left vertex, v is 0-indexed right vertex
        capacity[u + 1][leftSize + v + 1] = 1;
    }
    
    // Add edges from right vertices to sink
    for (let i = 1; i <= rightSize; i++) {
        capacity[leftSize + i][sink] = 1;
    }
    
    // Run max flow
    const result = edmondsKarp(capacity, source, sink);
    
    // Extract matching
    const matching: [number, number][] = [];
    for (let u = 1; u <= leftSize; u++) {
        for (let v = leftSize + 1; v <= leftSize + rightSize; v++) {
            if (result.flowGraph[u][v] > 0) {
                matching.push([u - 1, v - leftSize - 1]);
            }
        }
    }
    
    return { matchingSize: result.maxFlow, matching };
}

// ==================== HOPCROFT-KARP (FASTER BIPARTITE MATCHING) ====================

/**
 * Hopcroft-Karp Algorithm for Maximum Bipartite Matching
 * 
 * Time Complexity: O(E * sqrt(V))
 * Space Complexity: O(V)
 * 
 * PSEUDOCODE:
 * HOPCROFT_KARP(leftSize, rightSize, adjList):
 *   matchLeft ← -1 for all
 *   matchRight ← -1 for all
 *   matching ← 0
 *   
 *   while BFS_AUGMENT() do
 *     for each u in left vertices do
 *       if matchLeft[u] = -1 then
 *         if DFS_AUGMENT(u) then
 *           matching ← matching + 1
 *         end if
 *       end if
 *     end for
 *   end while
 *   
 *   return matching
 */
function hopcroftKarp(
    leftSize: number,
    rightSize: number,
    adjList: number[][] // adjList[i] = list of right vertices connected to left vertex i
): { matchingSize: number; matchLeft: number[]; matchRight: number[] } {
    const INF = Infinity;
    
    const matchLeft: number[] = new Array(leftSize).fill(-1);
    const matchRight: number[] = new Array(rightSize).fill(-1);
    const dist: number[] = new Array(leftSize + 1);
    
    // BFS to find augmenting paths
    function bfs(): boolean {
        const queue: number[] = [];
        
        for (let u = 0; u < leftSize; u++) {
            if (matchLeft[u] === -1) {
                dist[u] = 0;
                queue.push(u);
            } else {
                dist[u] = INF;
            }
        }
        
        dist[leftSize] = INF; // NIL node
        
        while (queue.length > 0) {
            const u = queue.shift()!;
            
            if (dist[u] < dist[leftSize]) {
                for (const v of adjList[u]) {
                    const pairV = matchRight[v];
                    const nextU = pairV === -1 ? leftSize : pairV;
                    
                    if (dist[nextU] === INF) {
                        dist[nextU] = dist[u] + 1;
                        if (nextU !== leftSize) {
                            queue.push(nextU);
                        }
                    }
                }
            }
        }
        
        return dist[leftSize] !== INF;
    }
    
    // DFS to find and apply augmenting path
    function dfs(u: number): boolean {
        if (u === leftSize) {
            return true; // NIL node
        }
        
        for (const v of adjList[u]) {
            const pairV = matchRight[v];
            const nextU = pairV === -1 ? leftSize : pairV;
            
            if (dist[nextU] === dist[u] + 1) {
                if (dfs(nextU)) {
                    matchRight[v] = u;
                    matchLeft[u] = v;
                    return true;
                }
            }
        }
        
        dist[u] = INF;
        return false;
    }
    
    let matching = 0;
    
    while (bfs()) {
        for (let u = 0; u < leftSize; u++) {
            if (matchLeft[u] === -1) {
                if (dfs(u)) {
                    matching++;
                }
            }
        }
    }
    
    return { matchingSize: matching, matchLeft, matchRight };
}

// ==================== HELPER FUNCTIONS ====================

/**
 * Create capacity matrix from edge list
 */
function buildCapacityMatrix(
    vertices: number,
    edges: { from: number; to: number; capacity: number }[]
): number[][] {
    const capacity: number[][] = [];
    
    for (let i = 0; i < vertices; i++) {
        capacity[i] = new Array(vertices).fill(0);
    }
    
    for (const edge of edges) {
        capacity[edge.from][edge.to] = edge.capacity;
    }
    
    return capacity;
}

/**
 * Print flow network
 */
function printFlowNetwork(capacity: number[][], flow: number[][]): void {
    const V = capacity.length;
    
    console.log("Edge flows (capacity/flow):");
    for (let i = 0; i < V; i++) {
        for (let j = 0; j < V; j++) {
            if (capacity[i][j] > 0) {
                console.log(`  ${i} -> ${j}: ${capacity[i][j]}/${flow[i][j]}`);
            }
        }
    }
}

// ==================== MAIN / DEMO ====================

function main(): void {
    console.log("=== Network Flow Algorithms (TypeScript) ===");
    
    /*
        Flow network:
              10
           0 ----→ 1
           |      /|\ 
         10↓   4/  |10  \9
           |  /    |     ↘
           ↓/      ↓      3
           2 ----→ 4 ----→
              9       10
    */
    
    const vertices = 5;
    const edges = [
        { from: 0, to: 1, capacity: 10 },
        { from: 0, to: 2, capacity: 10 },
        { from: 1, to: 2, capacity: 4 },
        { from: 1, to: 3, capacity: 9 },
        { from: 1, to: 4, capacity: 10 },
        { from: 2, to: 4, capacity: 9 },
        { from: 4, to: 3, capacity: 10 }
    ];
    
    const capacity = buildCapacityMatrix(vertices, edges);
    
    // Edmonds-Karp Algorithm
    console.log("\n--- Edmonds-Karp Algorithm ---");
    const ekResult = edmondsKarp(capacity, 0, 3);
    console.log("Maximum Flow:", ekResult.maxFlow);
    printFlowNetwork(capacity, ekResult.flowGraph);
    
    // Dinic's Algorithm
    console.log("\n--- Dinic's Algorithm ---");
    const dinicResult = dinic(capacity, 0, 3);
    console.log("Maximum Flow:", dinicResult.maxFlow);
    
    // Min-Cut
    console.log("\n--- Minimum Cut ---");
    const minCutResult = minCut(capacity, 0, 3);
    console.log("Max Flow (= Min Cut):", minCutResult.maxFlow);
    console.log("Source Set:", minCutResult.sourceSet.join(", "));
    console.log("Sink Set:", minCutResult.sinkSet.join(", "));
    console.log("Cut Edges:");
    minCutResult.cutEdges.forEach(([u, v, cap]) => {
        console.log(`  ${u} -> ${v} (capacity: ${cap})`);
    });
    
    // Bipartite Matching
    console.log("\n--- Bipartite Matching ---");
    /*
        Left:  0, 1, 2
        Right: 0, 1, 2
        Edges: (0,0), (0,1), (1,0), (1,2), (2,1), (2,2)
    */
    const bipartiteEdges: [number, number][] = [
        [0, 0], [0, 1],
        [1, 0], [1, 2],
        [2, 1], [2, 2]
    ];
    
    const matchResult = bipartiteMatching(3, 3, bipartiteEdges);
    console.log("Maximum Matching Size:", matchResult.matchingSize);
    console.log("Matching:");
    matchResult.matching.forEach(([l, r]) => {
        console.log(`  Left ${l} <-> Right ${r}`);
    });
    
    // Hopcroft-Karp
    console.log("\n--- Hopcroft-Karp Algorithm ---");
    const adjList: number[][] = [
        [0, 1],    // Left 0 connects to Right 0, 1
        [0, 2],    // Left 1 connects to Right 0, 2
        [1, 2]     // Left 2 connects to Right 1, 2
    ];
    
    const hkResult = hopcroftKarp(3, 3, adjList);
    console.log("Maximum Matching Size:", hkResult.matchingSize);
    console.log("Matching (left -> right):");
    for (let i = 0; i < 3; i++) {
        if (hkResult.matchLeft[i] !== -1) {
            console.log(`  Left ${i} <-> Right ${hkResult.matchLeft[i]}`);
        }
    }
}

// Export for use as module
export {
    edmondsKarp,
    dinic,
    minCut,
    bipartiteMatching,
    hopcroftKarp,
    buildCapacityMatrix,
    FlowResult,
    MinCutResult
};

// Run demo
main();
