/**
 * Network Flow Algorithms in JavaScript
 * 
 * This file contains implementations of maximum flow algorithms:
 * - Ford-Fulkerson with BFS (Edmonds-Karp)
 * - Ford-Fulkerson with DFS
 */

// ==================== FORD-FULKERSON (EDMONDS-KARP) ====================

/**
 * Ford-Fulkerson Algorithm using BFS (Edmonds-Karp)
 * 
 * Time Complexity: O(V * E^2)
 * Space Complexity: O(V^2) for capacity matrix
 * 
 * Strengths:
 *   - Guaranteed polynomial time with BFS
 *   - Simple to implement
 *   - Finds augmenting paths efficiently
 *   - Works well in practice
 * 
 * Weaknesses:
 *   - Not optimal for all graph types
 *   - O(V * E^2) can be slow for dense graphs
 *   - Requires capacity matrix
 * 
 * PSEUDOCODE:
 * EDMONDS_KARP(graph, source, sink):
 *   maxFlow ← 0
 *   residual ← copy of capacity graph
 *   
 *   while BFS finds path from source to sink in residual graph do
 *     // Find minimum capacity along the path
 *     pathFlow ← ∞
 *     v ← sink
 *     while v ≠ source do
 *       u ← parent[v]
 *       pathFlow ← min(pathFlow, residual[u][v])
 *       v ← u
 *     end while
 *     
 *     // Update residual capacities
 *     v ← sink
 *     while v ≠ source do
 *       u ← parent[v]
 *       residual[u][v] ← residual[u][v] - pathFlow
 *       residual[v][u] ← residual[v][u] + pathFlow
 *       v ← u
 *     end while
 *     
 *     maxFlow ← maxFlow + pathFlow
 *   end while
 *   
 *   return maxFlow
 */
function edmondsKarp(capacity, source, sink) {
    const n = capacity.length;
    
    // Create residual capacity matrix
    const residual = capacity.map(row => [...row]);
    
    let maxFlow = 0;
    const parent = new Array(n);
    
    // BFS to find augmenting path
    function bfs() {
        const visited = new Array(n).fill(false);
        const queue = [source];
        visited[source] = true;
        parent.fill(-1);
        
        while (queue.length > 0) {
            const u = queue.shift();
            
            for (let v = 0; v < n; v++) {
                if (!visited[v] && residual[u][v] > 0) {
                    queue.push(v);
                    parent[v] = u;
                    visited[v] = true;
                    
                    if (v === sink) {
                        return true;
                    }
                }
            }
        }
        
        return false;
    }
    
    // Find augmenting paths and update flow
    while (bfs()) {
        // Find minimum residual capacity along the path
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
    
    return { maxFlow, residual };
}

// ==================== FORD-FULKERSON (DFS) ====================

/**
 * Ford-Fulkerson Algorithm using DFS
 * 
 * Time Complexity: O(E * maxFlow) - can be exponential for irrational capacities
 * Space Complexity: O(V^2) for capacity matrix
 * 
 * PSEUDOCODE:
 * FORD_FULKERSON_DFS(graph, source, sink):
 *   maxFlow ← 0
 *   residual ← copy of capacity graph
 *   
 *   while DFS finds path from source to sink in residual graph do
 *     pathFlow ← minimum capacity along path
 *     update residual capacities
 *     maxFlow ← maxFlow + pathFlow
 *   end while
 *   
 *   return maxFlow
 */
function fordFulkersonDFS(capacity, source, sink) {
    const n = capacity.length;
    const residual = capacity.map(row => [...row]);
    
    let maxFlow = 0;
    
    function dfs(u, minCap, visited) {
        if (u === sink) {
            return minCap;
        }
        
        visited[u] = true;
        
        for (let v = 0; v < n; v++) {
            if (!visited[v] && residual[u][v] > 0) {
                const flow = dfs(v, Math.min(minCap, residual[u][v]), visited);
                
                if (flow > 0) {
                    residual[u][v] -= flow;
                    residual[v][u] += flow;
                    return flow;
                }
            }
        }
        
        return 0;
    }
    
    let pathFlow;
    do {
        const visited = new Array(n).fill(false);
        pathFlow = dfs(source, Infinity, visited);
        maxFlow += pathFlow;
    } while (pathFlow > 0);
    
    return { maxFlow, residual };
}

// ==================== DINIC'S ALGORITHM ====================

/**
 * Dinic's Algorithm
 * 
 * Time Complexity: O(V^2 * E)
 * Space Complexity: O(V^2) for capacity matrix
 * 
 * Strengths:
 *   - Better worst-case complexity than Edmonds-Karp
 *   - Uses level graph for efficiency
 *   - Good for unit capacity graphs O(E * sqrt(V))
 *   - Practical and efficient
 * 
 * Weaknesses:
 *   - More complex implementation
 *   - Multiple BFS/DFS phases
 *   - Requires level tracking
 * 
 * PSEUDOCODE:
 * DINIC(graph, source, sink):
 *   maxFlow ← 0
 *   
 *   while BFS can build level graph from source to sink do
 *     while flow ← DFS(source, ∞) > 0 do
 *       maxFlow ← maxFlow + flow
 *     end while
 *   end while
 *   
 *   return maxFlow
 */
function dinic(capacity, source, sink) {
    const n = capacity.length;
    const residual = capacity.map(row => [...row]);
    const level = new Array(n);
    
    // BFS to build level graph
    function bfs() {
        level.fill(-1);
        level[source] = 0;
        const queue = [source];
        
        while (queue.length > 0) {
            const u = queue.shift();
            
            for (let v = 0; v < n; v++) {
                if (level[v] === -1 && residual[u][v] > 0) {
                    level[v] = level[u] + 1;
                    queue.push(v);
                }
            }
        }
        
        return level[sink] !== -1;
    }
    
    // DFS to send flow along level graph
    function dfs(u, pushed) {
        if (u === sink || pushed === 0) {
            return pushed;
        }
        
        for (let v = 0; v < n; v++) {
            if (level[v] === level[u] + 1 && residual[u][v] > 0) {
                const flow = dfs(v, Math.min(pushed, residual[u][v]));
                
                if (flow > 0) {
                    residual[u][v] -= flow;
                    residual[v][u] += flow;
                    return flow;
                }
            }
        }
        
        return 0;
    }
    
    let maxFlow = 0;
    
    while (bfs()) {
        let flow;
        while ((flow = dfs(source, Infinity)) > 0) {
            maxFlow += flow;
        }
    }
    
    return { maxFlow, residual };
}

// ==================== MIN CUT ====================

/**
 * Find minimum cut using max flow
 * 
 * After running max flow, vertices reachable from source
 * in residual graph form one partition (S), rest form (T)
 * 
 * PSEUDOCODE:
 * MIN_CUT(capacity, source, sink):
 *   Run max flow to get residual graph
 *   Find all vertices reachable from source in residual graph
 *   Cut edges are those from reachable to non-reachable vertices
 */
function minCut(capacity, source, sink) {
    const { maxFlow, residual } = edmondsKarp(capacity, source, sink);
    const n = capacity.length;
    
    // BFS to find vertices reachable from source in residual graph
    const reachable = new Array(n).fill(false);
    const queue = [source];
    reachable[source] = true;
    
    while (queue.length > 0) {
        const u = queue.shift();
        
        for (let v = 0; v < n; v++) {
            if (!reachable[v] && residual[u][v] > 0) {
                reachable[v] = true;
                queue.push(v);
            }
        }
    }
    
    // Find cut edges
    const cutEdges = [];
    for (let u = 0; u < n; u++) {
        for (let v = 0; v < n; v++) {
            if (reachable[u] && !reachable[v] && capacity[u][v] > 0) {
                cutEdges.push({ u, v, capacity: capacity[u][v] });
            }
        }
    }
    
    return { maxFlow, cutEdges, sourcePartition: reachable };
}

// ==================== BIPARTITE MATCHING ====================

/**
 * Maximum Bipartite Matching using Max Flow
 * 
 * Time Complexity: O(V * E)
 * Space Complexity: O(V^2)
 * 
 * PSEUDOCODE:
 * BIPARTITE_MATCHING(leftSet, rightSet, edges):
 *   Create super-source connected to all left vertices
 *   Create super-sink connected from all right vertices
 *   All edges have capacity 1
 *   Run max flow from source to sink
 *   Maximum matching = max flow value
 */
function bipartiteMatching(leftSize, rightSize, edges) {
    // Create flow network
    // Vertices: 0 = source, 1..leftSize = left set, 
    //          leftSize+1..leftSize+rightSize = right set
    //          leftSize+rightSize+1 = sink
    const source = 0;
    const sink = leftSize + rightSize + 1;
    const n = sink + 1;
    
    // Initialize capacity matrix
    const capacity = Array.from({ length: n }, () => new Array(n).fill(0));
    
    // Source to left vertices
    for (let i = 1; i <= leftSize; i++) {
        capacity[source][i] = 1;
    }
    
    // Left to right edges
    for (const [left, right] of edges) {
        const leftVertex = left + 1;
        const rightVertex = leftSize + right + 1;
        capacity[leftVertex][rightVertex] = 1;
    }
    
    // Right vertices to sink
    for (let i = 1; i <= rightSize; i++) {
        capacity[leftSize + i][sink] = 1;
    }
    
    const { maxFlow, residual } = edmondsKarp(capacity, source, sink);
    
    // Extract matching
    const matching = [];
    for (let left = 1; left <= leftSize; left++) {
        for (let right = leftSize + 1; right <= leftSize + rightSize; right++) {
            // Edge is in matching if capacity was used (residual < original)
            if (capacity[left][right] > 0 && residual[left][right] === 0) {
                matching.push([left - 1, right - leftSize - 1]);
            }
        }
    }
    
    return { maxMatching: maxFlow, matching };
}

// ==================== MAIN / DEMO ====================

function main() {
    console.log("=== Network Flow Algorithms Demo ===\n");
    
    // Create flow network
    // Vertices: 0 = source, 1-4 = intermediate, 5 = sink
    const capacity = [
        //0   1   2   3   4   5
        [0, 16, 13,  0,  0,  0],  // 0 (source)
        [0,  0, 10, 12,  0,  0],  // 1
        [0,  4,  0,  0, 14,  0],  // 2
        [0,  0,  9,  0,  0, 20],  // 3
        [0,  0,  0,  7,  0,  4],  // 4
        [0,  0,  0,  0,  0,  0]   // 5 (sink)
    ];
    
    const source = 0;
    const sink = 5;
    
    console.log("Flow Network (Capacity Matrix):");
    console.log("    0   1   2   3   4   5");
    for (let i = 0; i < capacity.length; i++) {
        console.log(`${i}: [${capacity[i].map(c => c.toString().padStart(2)).join(", ")}]`);
    }
    
    // Edmonds-Karp (Ford-Fulkerson with BFS)
    console.log("\n--- Edmonds-Karp Algorithm ---");
    const ekResult = edmondsKarp(capacity, source, sink);
    console.log(`Maximum Flow: ${ekResult.maxFlow}`);
    
    // Ford-Fulkerson with DFS
    console.log("\n--- Ford-Fulkerson (DFS) ---");
    const ffResult = fordFulkersonDFS(capacity, source, sink);
    console.log(`Maximum Flow: ${ffResult.maxFlow}`);
    
    // Dinic's Algorithm
    console.log("\n--- Dinic's Algorithm ---");
    const dinicResult = dinic(capacity, source, sink);
    console.log(`Maximum Flow: ${dinicResult.maxFlow}`);
    
    // Min Cut
    console.log("\n--- Minimum Cut ---");
    const cutResult = minCut(capacity, source, sink);
    console.log(`Max Flow = Min Cut = ${cutResult.maxFlow}`);
    console.log("Cut edges:");
    cutResult.cutEdges.forEach(e => {
        console.log(`  ${e.u} -> ${e.v} (capacity: ${e.capacity})`);
    });
    
    // Source partition
    const sourceVertices = cutResult.sourcePartition
        .map((inSource, i) => inSource ? i : -1)
        .filter(i => i >= 0);
    console.log(`Source partition: {${sourceVertices.join(", ")}}`);
    
    // Bipartite Matching
    console.log("\n--- Bipartite Matching ---");
    // Left: 3 workers (0, 1, 2)
    // Right: 3 jobs (0, 1, 2)
    // Edges: which worker can do which job
    const leftSize = 3;
    const rightSize = 3;
    const edges = [
        [0, 0], [0, 1],        // Worker 0 can do jobs 0, 1
        [1, 0], [1, 2],        // Worker 1 can do jobs 0, 2
        [2, 1], [2, 2]         // Worker 2 can do jobs 1, 2
    ];
    
    console.log(`Workers: 0, 1, 2`);
    console.log(`Jobs: 0, 1, 2`);
    console.log(`Possible assignments:`);
    edges.forEach(([w, j]) => console.log(`  Worker ${w} -> Job ${j}`));
    
    const matchResult = bipartiteMatching(leftSize, rightSize, edges);
    console.log(`\nMaximum Matching: ${matchResult.maxMatching}`);
    console.log("Assignments:");
    matchResult.matching.forEach(([w, j]) => {
        console.log(`  Worker ${w} -> Job ${j}`);
    });
}

// Export for use as module
module.exports = {
    edmondsKarp,
    fordFulkersonDFS,
    dinic,
    minCut,
    bipartiteMatching
};

// Run demo if this is the main module
if (require.main === module) {
    main();
}
