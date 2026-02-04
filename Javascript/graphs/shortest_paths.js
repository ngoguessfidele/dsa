/**
 * Shortest Path Algorithms in JavaScript
 * 
 * This file contains implementations of various shortest path algorithms:
 * - Dijkstra's Algorithm
 * - Bellman-Ford Algorithm
 * - Floyd-Warshall Algorithm
 */

// ==================== PRIORITY QUEUE ====================

class MinPriorityQueue {
    constructor() {
        this.heap = [];
    }

    enqueue(element, priority) {
        this.heap.push({ element, priority });
        this._heapifyUp(this.heap.length - 1);
    }

    dequeue() {
        if (this.heap.length === 0) return null;
        
        const min = this.heap[0];
        this.heap[0] = this.heap[this.heap.length - 1];
        this.heap.pop();
        this._heapifyDown(0);
        
        return min;
    }

    _heapifyUp(index) {
        while (index > 0) {
            const parentIndex = Math.floor((index - 1) / 2);
            if (this.heap[parentIndex].priority <= this.heap[index].priority) break;
            [this.heap[parentIndex], this.heap[index]] = [this.heap[index], this.heap[parentIndex]];
            index = parentIndex;
        }
    }

    _heapifyDown(index) {
        while (true) {
            let smallest = index;
            const left = 2 * index + 1;
            const right = 2 * index + 2;
            
            if (left < this.heap.length && this.heap[left].priority < this.heap[smallest].priority) {
                smallest = left;
            }
            if (right < this.heap.length && this.heap[right].priority < this.heap[smallest].priority) {
                smallest = right;
            }
            
            if (smallest === index) break;
            [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
            index = smallest;
        }
    }

    isEmpty() {
        return this.heap.length === 0;
    }
}

// ==================== DIJKSTRA'S ALGORITHM ====================

/**
 * Dijkstra's Algorithm
 * 
 * Time Complexity: O((V + E) log V) with binary heap
 * Space Complexity: O(V)
 * 
 * Strengths:
 *   - Efficient for graphs with non-negative weights
 *   - Gives optimal shortest paths
 *   - Can be used for single-source shortest paths
 *   - Works well with sparse graphs
 * 
 * Weaknesses:
 *   - Cannot handle negative edge weights
 *   - Not optimal for dense graphs
 *   - Priority queue overhead
 * 
 * PSEUDOCODE:
 * DIJKSTRA(graph, source):
 *   dist[v] ← ∞ for all v
 *   dist[source] ← 0
 *   prev[v] ← null for all v
 *   pq ← new PriorityQueue
 *   pq.enqueue(source, 0)
 *   
 *   while pq is not empty do
 *     u ← pq.dequeue()
 *     
 *     for each neighbor v of u do
 *       alt ← dist[u] + weight(u, v)
 *       if alt < dist[v] then
 *         dist[v] ← alt
 *         prev[v] ← u
 *         pq.enqueue(v, alt)
 *       end if
 *     end for
 *   end while
 *   
 *   return (dist, prev)
 */
function dijkstra(adjacencyList, source) {
    const dist = new Map();
    const prev = new Map();
    const visited = new Set();
    const pq = new MinPriorityQueue();
    
    // Initialize distances
    for (const vertex of adjacencyList.keys()) {
        dist.set(vertex, Infinity);
        prev.set(vertex, null);
    }
    
    dist.set(source, 0);
    pq.enqueue(source, 0);
    
    while (!pq.isEmpty()) {
        const { element: u, priority: d } = pq.dequeue();
        
        if (visited.has(u)) {
            continue;
        }
        visited.add(u);
        
        for (const edge of (adjacencyList.get(u) || [])) {
            const v = edge.vertex;
            const alt = dist.get(u) + edge.weight;
            
            if (alt < dist.get(v)) {
                dist.set(v, alt);
                prev.set(v, u);
                pq.enqueue(v, alt);
            }
        }
    }
    
    return { dist, prev };
}

/**
 * Reconstruct path from source to target
 */
function reconstructPath(prev, source, target) {
    const path = [];
    let current = target;
    
    while (current !== null) {
        path.unshift(current);
        if (current === source) {
            break;
        }
        current = prev.get(current);
    }
    
    if (path[0] !== source) {
        return null; // No path exists
    }
    
    return path;
}

// ==================== BELLMAN-FORD ALGORITHM ====================

/**
 * Bellman-Ford Algorithm
 * 
 * Time Complexity: O(V * E)
 * Space Complexity: O(V)
 * 
 * Strengths:
 *   - Handles negative edge weights
 *   - Detects negative cycles
 *   - Simple implementation
 *   - Works with any graph
 * 
 * Weaknesses:
 *   - Slower than Dijkstra O(V * E)
 *   - Not efficient for large sparse graphs
 *   - May need to run V-1 iterations
 * 
 * PSEUDOCODE:
 * BELLMAN_FORD(vertices, edges, source):
 *   dist[v] ← ∞ for all v
 *   dist[source] ← 0
 *   prev[v] ← null for all v
 *   
 *   // Relax edges V-1 times
 *   for i ← 1 to V-1 do
 *     for each edge (u, v, weight) do
 *       if dist[u] + weight < dist[v] then
 *         dist[v] ← dist[u] + weight
 *         prev[v] ← u
 *       end if
 *     end for
 *   end for
 *   
 *   // Check for negative cycles
 *   for each edge (u, v, weight) do
 *     if dist[u] + weight < dist[v] then
 *       return "Negative cycle detected"
 *     end if
 *   end for
 *   
 *   return (dist, prev)
 */
function bellmanFord(vertices, edges, source) {
    const dist = new Map();
    const prev = new Map();
    
    // Initialize distances
    for (const v of vertices) {
        dist.set(v, Infinity);
        prev.set(v, null);
    }
    dist.set(source, 0);
    
    // Relax edges V-1 times
    for (let i = 0; i < vertices.length - 1; i++) {
        let updated = false;
        
        for (const edge of edges) {
            const u = edge.u;
            const v = edge.v;
            const weight = edge.weight;
            
            if (dist.get(u) !== Infinity && dist.get(u) + weight < dist.get(v)) {
                dist.set(v, dist.get(u) + weight);
                prev.set(v, u);
                updated = true;
            }
        }
        
        // Early termination if no updates
        if (!updated) {
            break;
        }
    }
    
    // Check for negative cycles
    for (const edge of edges) {
        const u = edge.u;
        const v = edge.v;
        const weight = edge.weight;
        
        if (dist.get(u) !== Infinity && dist.get(u) + weight < dist.get(v)) {
            return { dist: null, prev: null, hasNegativeCycle: true };
        }
    }
    
    return { dist, prev, hasNegativeCycle: false };
}

// ==================== FLOYD-WARSHALL ALGORITHM ====================

/**
 * Floyd-Warshall Algorithm
 * 
 * Time Complexity: O(V^3)
 * Space Complexity: O(V^2)
 * 
 * Strengths:
 *   - Finds all-pairs shortest paths
 *   - Handles negative edges
 *   - Simple triple-nested loop
 *   - Detects negative cycles
 * 
 * Weaknesses:
 *   - O(V^3) time complexity
 *   - O(V^2) space for distance matrix
 *   - Not efficient for sparse graphs
 *   - Cannot handle negative cycles well
 * 
 * PSEUDOCODE:
 * FLOYD_WARSHALL(vertices, adjacencyMatrix):
 *   dist ← copy of adjacencyMatrix
 *   next ← matrix for path reconstruction
 *   
 *   // Initialize
 *   for each vertex v do
 *     dist[v][v] ← 0
 *   end for
 *   
 *   // Main algorithm
 *   for k ← 0 to V-1 do
 *     for i ← 0 to V-1 do
 *       for j ← 0 to V-1 do
 *         if dist[i][k] + dist[k][j] < dist[i][j] then
 *           dist[i][j] ← dist[i][k] + dist[k][j]
 *           next[i][j] ← next[i][k]
 *         end if
 *       end for
 *     end for
 *   end for
 *   
 *   return (dist, next)
 */
function floydWarshall(vertices, edges) {
    const n = vertices.length;
    const vertexToIndex = new Map();
    vertices.forEach((v, i) => vertexToIndex.set(v, i));
    
    // Initialize distance matrix
    const dist = [];
    const next = [];
    
    for (let i = 0; i < n; i++) {
        dist[i] = new Array(n).fill(Infinity);
        next[i] = new Array(n).fill(null);
        dist[i][i] = 0;
    }
    
    // Fill in edge weights
    for (const edge of edges) {
        const i = vertexToIndex.get(edge.u);
        const j = vertexToIndex.get(edge.v);
        dist[i][j] = edge.weight;
        next[i][j] = j;
    }
    
    // Floyd-Warshall main algorithm
    for (let k = 0; k < n; k++) {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                if (dist[i][k] !== Infinity && dist[k][j] !== Infinity) {
                    if (dist[i][k] + dist[k][j] < dist[i][j]) {
                        dist[i][j] = dist[i][k] + dist[k][j];
                        next[i][j] = next[i][k];
                    }
                }
            }
        }
    }
    
    // Check for negative cycles
    let hasNegativeCycle = false;
    for (let i = 0; i < n; i++) {
        if (dist[i][i] < 0) {
            hasNegativeCycle = true;
            break;
        }
    }
    
    return { dist, next, vertices, vertexToIndex, hasNegativeCycle };
}

/**
 * Reconstruct path for Floyd-Warshall
 */
function floydWarshallPath(result, source, target) {
    const { next, vertexToIndex, vertices } = result;
    const i = vertexToIndex.get(source);
    const j = vertexToIndex.get(target);
    
    if (next[i][j] === null) {
        return null;
    }
    
    const path = [source];
    let current = i;
    
    while (current !== j) {
        current = next[current][j];
        path.push(vertices[current]);
    }
    
    return path;
}

// ==================== A* ALGORITHM ====================

/**
 * A* Algorithm
 * 
 * Time Complexity: O(E log V) in best case
 * Space Complexity: O(V)
 * 
 * Strengths:
 *   - Optimal with admissible heuristic
 *   - More efficient than Dijkstra with good heuristic
 *   - Widely used in pathfinding
 * 
 * Weaknesses:
 *   - Requires good heuristic function
 *   - Memory intensive
 *   - Heuristic must be admissible for optimality
 * 
 * PSEUDOCODE:
 * A_STAR(graph, source, target, heuristic):
 *   openSet ← new PriorityQueue
 *   openSet.enqueue(source, heuristic(source))
 *   gScore[source] ← 0
 *   fScore[source] ← heuristic(source)
 *   
 *   while openSet is not empty do
 *     current ← openSet.dequeue()
 *     if current = target then
 *       return reconstructPath(cameFrom, current)
 *     end if
 *     
 *     for each neighbor of current do
 *       tentative_gScore ← gScore[current] + weight(current, neighbor)
 *       if tentative_gScore < gScore[neighbor] then
 *         cameFrom[neighbor] ← current
 *         gScore[neighbor] ← tentative_gScore
 *         fScore[neighbor] ← tentative_gScore + heuristic(neighbor)
 *         openSet.enqueue(neighbor, fScore[neighbor])
 *       end if
 *     end for
 *   end while
 *   
 *   return null // No path found
 */
function aStar(adjacencyList, source, target, heuristic) {
    const gScore = new Map();
    const fScore = new Map();
    const cameFrom = new Map();
    const visited = new Set();
    const pq = new MinPriorityQueue();
    
    // Initialize
    for (const vertex of adjacencyList.keys()) {
        gScore.set(vertex, Infinity);
        fScore.set(vertex, Infinity);
    }
    
    gScore.set(source, 0);
    fScore.set(source, heuristic(source, target));
    pq.enqueue(source, fScore.get(source));
    
    while (!pq.isEmpty()) {
        const { element: current } = pq.dequeue();
        
        if (current === target) {
            // Reconstruct path
            const path = [current];
            let node = current;
            while (cameFrom.has(node)) {
                node = cameFrom.get(node);
                path.unshift(node);
            }
            return { path, distance: gScore.get(target) };
        }
        
        if (visited.has(current)) {
            continue;
        }
        visited.add(current);
        
        for (const edge of (adjacencyList.get(current) || [])) {
            const neighbor = edge.vertex;
            const tentativeGScore = gScore.get(current) + edge.weight;
            
            if (tentativeGScore < gScore.get(neighbor)) {
                cameFrom.set(neighbor, current);
                gScore.set(neighbor, tentativeGScore);
                fScore.set(neighbor, tentativeGScore + heuristic(neighbor, target));
                pq.enqueue(neighbor, fScore.get(neighbor));
            }
        }
    }
    
    return null; // No path found
}

// ==================== MAIN / DEMO ====================

function main() {
    console.log("=== Shortest Path Algorithms Demo ===\n");
    
    // Build graph
    const vertices = ["A", "B", "C", "D", "E"];
    const edges = [
        { u: "A", v: "B", weight: 4 },
        { u: "A", v: "C", weight: 2 },
        { u: "B", v: "C", weight: 1 },
        { u: "B", v: "D", weight: 5 },
        { u: "C", v: "D", weight: 8 },
        { u: "C", v: "E", weight: 10 },
        { u: "D", v: "E", weight: 2 }
    ];
    
    // Build adjacency list
    const adjacencyList = new Map();
    vertices.forEach(v => adjacencyList.set(v, []));
    
    for (const edge of edges) {
        adjacencyList.get(edge.u).push({ vertex: edge.v, weight: edge.weight });
        // For undirected graph, add reverse edge
        adjacencyList.get(edge.v).push({ vertex: edge.u, weight: edge.weight });
    }
    
    console.log("Graph:");
    for (const [v, neighbors] of adjacencyList) {
        const ns = neighbors.map(n => `${n.vertex}(${n.weight})`).join(", ");
        console.log(`  ${v}: [${ns}]`);
    }
    
    // Dijkstra's Algorithm
    console.log("\n--- Dijkstra's Algorithm ---");
    const dijkstraResult = dijkstra(adjacencyList, "A");
    console.log("Distances from A:");
    for (const [v, d] of dijkstraResult.dist) {
        console.log(`  A -> ${v}: ${d}`);
    }
    
    const pathToE = reconstructPath(dijkstraResult.prev, "A", "E");
    console.log(`Path A -> E: ${pathToE ? pathToE.join(" -> ") : "No path"}`);
    
    // Bellman-Ford Algorithm
    console.log("\n--- Bellman-Ford Algorithm ---");
    // Create directed edges for Bellman-Ford
    const directedEdges = [];
    for (const edge of edges) {
        directedEdges.push(edge);
        directedEdges.push({ u: edge.v, v: edge.u, weight: edge.weight });
    }
    
    const bellmanResult = bellmanFord(vertices, directedEdges, "A");
    if (bellmanResult.hasNegativeCycle) {
        console.log("Negative cycle detected!");
    } else {
        console.log("Distances from A:");
        for (const [v, d] of bellmanResult.dist) {
            console.log(`  A -> ${v}: ${d}`);
        }
    }
    
    // Floyd-Warshall Algorithm
    console.log("\n--- Floyd-Warshall Algorithm ---");
    const floydResult = floydWarshall(vertices, directedEdges);
    
    console.log("All-pairs shortest distances:");
    console.log("    " + vertices.join("   "));
    for (let i = 0; i < vertices.length; i++) {
        const row = floydResult.dist[i].map(d => 
            d === Infinity ? "∞" : d.toString().padStart(2)
        ).join("  ");
        console.log(`${vertices[i]}: ${row}`);
    }
    
    const fwPath = floydWarshallPath(floydResult, "A", "E");
    console.log(`Path A -> E: ${fwPath ? fwPath.join(" -> ") : "No path"}`);
    
    // A* Algorithm (using Manhattan distance heuristic as example)
    console.log("\n--- A* Algorithm ---");
    // Simple heuristic (returns 0, making it equivalent to Dijkstra)
    const heuristic = (current, target) => 0;
    
    const aStarResult = aStar(adjacencyList, "A", "E", heuristic);
    if (aStarResult) {
        console.log(`Path A -> E: ${aStarResult.path.join(" -> ")}`);
        console.log(`Distance: ${aStarResult.distance}`);
    } else {
        console.log("No path found");
    }
}

// Export for use as module
module.exports = {
    dijkstra,
    reconstructPath,
    bellmanFord,
    floydWarshall,
    floydWarshallPath,
    aStar
};

// Run demo if this is the main module
if (require.main === module) {
    main();
}
