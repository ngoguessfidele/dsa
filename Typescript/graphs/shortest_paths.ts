/**
 * Shortest Path Algorithms in TypeScript
 * 
 * Algorithms to find shortest paths between vertices in a graph.
 */

// ==================== TYPE DEFINITIONS ====================

interface Edge {
    dest: number;
    weight: number;
}

interface PathResult {
    distances: number[];
    predecessors: number[];
}

interface AllPairsResult {
    distances: number[][];
    next: number[][];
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
 *   - Finds shortest path to all vertices from source
 * 
 * Weaknesses:
 *   - Does not work with negative edge weights
 *   - Requires priority queue for efficiency
 * 
 * PSEUDOCODE:
 * DIJKSTRA(graph, source):
 *   dist[] ← ∞ for all vertices
 *   prev[] ← -1 for all vertices
 *   dist[source] ← 0
 *   priorityQueue ← [(0, source)]
 *   
 *   while priorityQueue not empty do
 *     (d, u) ← extract minimum
 *     if d > dist[u] then continue  // Skip outdated entries
 *     
 *     for each neighbor (v, weight) of u do
 *       if dist[u] + weight < dist[v] then
 *         dist[v] ← dist[u] + weight
 *         prev[v] ← u
 *         priorityQueue.insert((dist[v], v))
 *       end if
 *     end for
 *   end while
 *   
 *   return (dist, prev)
 */
function dijkstra(vertices: number, adjacencyList: Map<number, Edge[]>, source: number): PathResult {
    const distances: number[] = new Array(vertices).fill(Infinity);
    const predecessors: number[] = new Array(vertices).fill(-1);
    const visited: boolean[] = new Array(vertices).fill(false);
    
    distances[source] = 0;
    
    // Simple priority queue (use min-heap in production)
    const pq: [number, number][] = [[0, source]]; // [distance, vertex]
    
    while (pq.length > 0) {
        // Extract minimum
        pq.sort((a, b) => a[0] - b[0]);
        const [dist, u] = pq.shift()!;
        
        if (visited[u]) continue;
        visited[u] = true;
        
        const neighbors = adjacencyList.get(u) || [];
        for (const { dest: v, weight } of neighbors) {
            if (!visited[v] && distances[u] + weight < distances[v]) {
                distances[v] = distances[u] + weight;
                predecessors[v] = u;
                pq.push([distances[v], v]);
            }
        }
    }
    
    return { distances, predecessors };
}

/**
 * Reconstruct path from predecessors array
 */
function reconstructPath(predecessors: number[], source: number, dest: number): number[] {
    if (predecessors[dest] === -1 && dest !== source) {
        return []; // No path exists
    }
    
    const path: number[] = [];
    let current = dest;
    
    while (current !== -1) {
        path.unshift(current);
        current = predecessors[current];
    }
    
    return path;
}

// ==================== BELLMAN-FORD ALGORITHM ====================

interface BellmanFordResult extends PathResult {
    hasNegativeCycle: boolean;
}

/**
 * Bellman-Ford Algorithm
 * 
 * Time Complexity: O(V * E)
 * Space Complexity: O(V)
 * 
 * Strengths:
 *   - Works with negative edge weights
 *   - Can detect negative cycles
 * 
 * Weaknesses:
 *   - Slower than Dijkstra's for non-negative weights
 * 
 * PSEUDOCODE:
 * BELLMAN_FORD(V, edges, source):
 *   dist[] ← ∞ for all vertices
 *   prev[] ← -1 for all vertices
 *   dist[source] ← 0
 *   
 *   // Relax all edges V-1 times
 *   for i ← 1 to V-1 do
 *     for each edge (u, v, w) do
 *       if dist[u] + w < dist[v] then
 *         dist[v] ← dist[u] + w
 *         prev[v] ← u
 *       end if
 *     end for
 *   end for
 *   
 *   // Check for negative cycle
 *   for each edge (u, v, w) do
 *     if dist[u] + w < dist[v] then
 *       return (null, true)  // Negative cycle detected
 *     end if
 *   end for
 *   
 *   return (dist, prev, false)
 */
function bellmanFord(
    vertices: number, 
    edges: { src: number; dest: number; weight: number }[], 
    source: number
): BellmanFordResult {
    const distances: number[] = new Array(vertices).fill(Infinity);
    const predecessors: number[] = new Array(vertices).fill(-1);
    
    distances[source] = 0;
    
    // Relax all edges V-1 times
    for (let i = 0; i < vertices - 1; i++) {
        let updated = false;
        
        for (const edge of edges) {
            if (distances[edge.src] !== Infinity && 
                distances[edge.src] + edge.weight < distances[edge.dest]) {
                distances[edge.dest] = distances[edge.src] + edge.weight;
                predecessors[edge.dest] = edge.src;
                updated = true;
            }
        }
        
        // Early termination if no updates
        if (!updated) break;
    }
    
    // Check for negative cycle
    let hasNegativeCycle = false;
    for (const edge of edges) {
        if (distances[edge.src] !== Infinity && 
            distances[edge.src] + edge.weight < distances[edge.dest]) {
            hasNegativeCycle = true;
            break;
        }
    }
    
    return { distances, predecessors, hasNegativeCycle };
}

// ==================== FLOYD-WARSHALL ALGORITHM ====================

/**
 * Floyd-Warshall Algorithm
 * 
 * Time Complexity: O(V^3)
 * Space Complexity: O(V^2)
 * 
 * Strengths:
 *   - Finds shortest paths between all pairs
 *   - Works with negative weights (no negative cycles)
 *   - Simple implementation
 * 
 * Weaknesses:
 *   - O(V^3) time complexity
 *   - O(V^2) space for distance matrix
 * 
 * PSEUDOCODE:
 * FLOYD_WARSHALL(V, adjacencyMatrix):
 *   dist ← copy of adjacencyMatrix
 *   next ← initialize for path reconstruction
 *   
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
function floydWarshall(vertices: number, adjacencyMatrix: number[][]): AllPairsResult {
    const INF = Infinity;
    
    // Initialize distance matrix
    const distances: number[][] = [];
    const next: number[][] = [];
    
    for (let i = 0; i < vertices; i++) {
        distances[i] = [];
        next[i] = [];
        for (let j = 0; j < vertices; j++) {
            distances[i][j] = adjacencyMatrix[i][j];
            if (adjacencyMatrix[i][j] !== INF && i !== j) {
                next[i][j] = j;
            } else {
                next[i][j] = -1;
            }
        }
        distances[i][i] = 0;
        next[i][i] = i;
    }
    
    // Floyd-Warshall main algorithm
    for (let k = 0; k < vertices; k++) {
        for (let i = 0; i < vertices; i++) {
            for (let j = 0; j < vertices; j++) {
                if (distances[i][k] !== INF && distances[k][j] !== INF) {
                    if (distances[i][k] + distances[k][j] < distances[i][j]) {
                        distances[i][j] = distances[i][k] + distances[k][j];
                        next[i][j] = next[i][k];
                    }
                }
            }
        }
    }
    
    return { distances, next };
}

/**
 * Reconstruct path from Floyd-Warshall next matrix
 */
function reconstructFloydPath(next: number[][], src: number, dest: number): number[] {
    if (next[src][dest] === -1) {
        return []; // No path
    }
    
    const path: number[] = [src];
    let current = src;
    
    while (current !== dest) {
        current = next[current][dest];
        if (current === -1) return []; // No path
        path.push(current);
    }
    
    return path;
}

/**
 * Check for negative cycles using Floyd-Warshall
 */
function hasNegativeCycleFloyd(distances: number[][]): boolean {
    for (let i = 0; i < distances.length; i++) {
        if (distances[i][i] < 0) {
            return true;
        }
    }
    return false;
}

// ==================== A* ALGORITHM ====================

interface AStarResult {
    path: number[];
    distance: number;
}

/**
 * A* Search Algorithm
 * 
 * Time Complexity: O(E) worst case, but typically much better with good heuristic
 * Space Complexity: O(V)
 * 
 * Strengths:
 *   - Faster than Dijkstra with good heuristic
 *   - Optimal if heuristic is admissible
 *   - Efficient for pathfinding
 * 
 * Weaknesses:
 *   - Requires a heuristic function
 *   - Memory intensive for large graphs
 * 
 * PSEUDOCODE:
 * A_STAR(graph, start, goal, heuristic):
 *   openSet ← {start}
 *   gScore[start] ← 0
 *   fScore[start] ← heuristic(start, goal)
 *   cameFrom ← empty map
 *   
 *   while openSet not empty do
 *     current ← node in openSet with lowest fScore
 *     
 *     if current = goal then
 *       return reconstruct_path(cameFrom, current)
 *     end if
 *     
 *     openSet.remove(current)
 *     
 *     for each neighbor of current do
 *       tentative_gScore ← gScore[current] + distance(current, neighbor)
 *       
 *       if tentative_gScore < gScore[neighbor] then
 *         cameFrom[neighbor] ← current
 *         gScore[neighbor] ← tentative_gScore
 *         fScore[neighbor] ← gScore[neighbor] + heuristic(neighbor, goal)
 *         
 *         if neighbor NOT in openSet then
 *           openSet.add(neighbor)
 *         end if
 *       end if
 *     end for
 *   end while
 *   
 *   return failure  // No path found
 */
function aStar(
    vertices: number,
    adjacencyList: Map<number, Edge[]>,
    start: number,
    goal: number,
    heuristic: (node: number, goal: number) => number
): AStarResult | null {
    const INF = Infinity;
    
    const openSet = new Set<number>([start]);
    const cameFrom = new Map<number, number>();
    
    const gScore: number[] = new Array(vertices).fill(INF);
    const fScore: number[] = new Array(vertices).fill(INF);
    
    gScore[start] = 0;
    fScore[start] = heuristic(start, goal);
    
    while (openSet.size > 0) {
        // Find node with lowest fScore in openSet
        let current = -1;
        let lowestF = INF;
        
        for (const node of openSet) {
            if (fScore[node] < lowestF) {
                lowestF = fScore[node];
                current = node;
            }
        }
        
        if (current === goal) {
            // Reconstruct path
            const path: number[] = [current];
            while (cameFrom.has(current)) {
                current = cameFrom.get(current)!;
                path.unshift(current);
            }
            return { path, distance: gScore[goal] };
        }
        
        openSet.delete(current);
        
        const neighbors = adjacencyList.get(current) || [];
        for (const { dest: neighbor, weight } of neighbors) {
            const tentativeGScore = gScore[current] + weight;
            
            if (tentativeGScore < gScore[neighbor]) {
                cameFrom.set(neighbor, current);
                gScore[neighbor] = tentativeGScore;
                fScore[neighbor] = gScore[neighbor] + heuristic(neighbor, goal);
                
                if (!openSet.has(neighbor)) {
                    openSet.add(neighbor);
                }
            }
        }
    }
    
    return null; // No path found
}

// ==================== SHORTEST PATH IN DAG ====================

/**
 * Shortest path in DAG using topological sort
 * 
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 * 
 * Strengths:
 *   - Linear time complexity
 *   - Works with negative weights (no cycles in DAG)
 * 
 * Weaknesses:
 *   - Only works for DAGs
 * 
 * PSEUDOCODE:
 * SHORTEST_PATH_DAG(V, adjList, source):
 *   topoOrder ← topological_sort(adjList)
 *   dist[] ← ∞ for all vertices
 *   dist[source] ← 0
 *   
 *   for each vertex u in topoOrder do
 *     if dist[u] ≠ ∞ then
 *       for each neighbor (v, w) of u do
 *         if dist[u] + w < dist[v] then
 *           dist[v] ← dist[u] + w
 *         end if
 *       end for
 *     end if
 *   end for
 *   
 *   return dist
 */
function shortestPathDAG(
    vertices: number,
    adjacencyList: Map<number, Edge[]>,
    source: number
): PathResult {
    // Topological sort using DFS
    const visited: boolean[] = new Array(vertices).fill(false);
    const stack: number[] = [];
    
    function topologicalSort(v: number): void {
        visited[v] = true;
        
        const neighbors = adjacencyList.get(v) || [];
        for (const { dest } of neighbors) {
            if (!visited[dest]) {
                topologicalSort(dest);
            }
        }
        
        stack.push(v);
    }
    
    for (let i = 0; i < vertices; i++) {
        if (!visited[i]) {
            topologicalSort(i);
        }
    }
    
    // Initialize distances
    const distances: number[] = new Array(vertices).fill(Infinity);
    const predecessors: number[] = new Array(vertices).fill(-1);
    distances[source] = 0;
    
    // Process vertices in topological order
    while (stack.length > 0) {
        const u = stack.pop()!;
        
        if (distances[u] !== Infinity) {
            const neighbors = adjacencyList.get(u) || [];
            for (const { dest: v, weight } of neighbors) {
                if (distances[u] + weight < distances[v]) {
                    distances[v] = distances[u] + weight;
                    predecessors[v] = u;
                }
            }
        }
    }
    
    return { distances, predecessors };
}

// ==================== K SHORTEST PATHS ====================

/**
 * Find K shortest paths using Yen's Algorithm
 * 
 * Time Complexity: O(K * V * (V log V + E))
 * Space Complexity: O(K * V)
 */
function kShortestPaths(
    vertices: number,
    adjacencyList: Map<number, Edge[]>,
    source: number,
    dest: number,
    k: number
): number[][] {
    const paths: number[][] = [];
    const potentialPaths: { path: number[]; cost: number }[] = [];
    
    // Find the first shortest path
    const firstResult = dijkstra(vertices, adjacencyList, source);
    const firstPath = reconstructPath(firstResult.predecessors, source, dest);
    
    if (firstPath.length === 0) {
        return paths;
    }
    
    paths.push(firstPath);
    
    for (let i = 1; i < k; i++) {
        const lastPath = paths[paths.length - 1];
        
        for (let j = 0; j < lastPath.length - 1; j++) {
            const spurNode = lastPath[j];
            const rootPath = lastPath.slice(0, j + 1);
            
            // Create a modified graph (remove edges used by existing paths)
            const modifiedAdj = new Map<number, Edge[]>();
            for (const [vertex, edges] of adjacencyList) {
                modifiedAdj.set(vertex, [...edges]);
            }
            
            // Remove edges that would lead to previously found paths
            for (const path of paths) {
                if (arraysEqual(path.slice(0, j + 1), rootPath)) {
                    if (j + 1 < path.length) {
                        const edges = modifiedAdj.get(spurNode);
                        if (edges) {
                            const idx = edges.findIndex(e => e.dest === path[j + 1]);
                            if (idx !== -1) {
                                edges.splice(idx, 1);
                            }
                        }
                    }
                }
            }
            
            // Remove root path nodes (except spur node)
            for (let m = 0; m < j; m++) {
                modifiedAdj.delete(rootPath[m]);
            }
            
            // Find spur path
            const spurResult = dijkstra(vertices, modifiedAdj, spurNode);
            const spurPath = reconstructPath(spurResult.predecessors, spurNode, dest);
            
            if (spurPath.length > 0) {
                const totalPath = [...rootPath.slice(0, -1), ...spurPath];
                
                // Calculate cost
                let cost = 0;
                for (let m = 0; m < totalPath.length - 1; m++) {
                    const edges = adjacencyList.get(totalPath[m]) || [];
                    const edge = edges.find(e => e.dest === totalPath[m + 1]);
                    if (edge) cost += edge.weight;
                }
                
                // Add to potential paths if not already present
                const pathStr = totalPath.join(',');
                const exists = potentialPaths.some(p => p.path.join(',') === pathStr);
                
                if (!exists) {
                    potentialPaths.push({ path: totalPath, cost });
                }
            }
        }
        
        if (potentialPaths.length === 0) {
            break;
        }
        
        // Sort and get the best path
        potentialPaths.sort((a, b) => a.cost - b.cost);
        paths.push(potentialPaths.shift()!.path);
    }
    
    return paths;
}

function arraysEqual(a: number[], b: number[]): boolean {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}

// ==================== HELPER FUNCTIONS ====================

/**
 * Build adjacency list from edge list
 */
function buildAdjacencyList(
    vertices: number, 
    edges: { src: number; dest: number; weight: number }[],
    directed: boolean = true
): Map<number, Edge[]> {
    const adjList = new Map<number, Edge[]>();
    
    for (let i = 0; i < vertices; i++) {
        adjList.set(i, []);
    }
    
    for (const edge of edges) {
        adjList.get(edge.src)!.push({ dest: edge.dest, weight: edge.weight });
        if (!directed) {
            adjList.get(edge.dest)!.push({ dest: edge.src, weight: edge.weight });
        }
    }
    
    return adjList;
}

/**
 * Build adjacency matrix
 */
function buildAdjacencyMatrix(
    vertices: number,
    edges: { src: number; dest: number; weight: number }[],
    directed: boolean = true
): number[][] {
    const INF = Infinity;
    const matrix: number[][] = [];
    
    for (let i = 0; i < vertices; i++) {
        matrix[i] = new Array(vertices).fill(INF);
        matrix[i][i] = 0;
    }
    
    for (const edge of edges) {
        matrix[edge.src][edge.dest] = edge.weight;
        if (!directed) {
            matrix[edge.dest][edge.src] = edge.weight;
        }
    }
    
    return matrix;
}

// ==================== MAIN / DEMO ====================

function main(): void {
    console.log("=== Shortest Path Algorithms (TypeScript) ===");
    
    /*
        Example graph:
              10
         0 -------→ 1
         |         /|\ 
       5 |     1 /  | \ 3
         |     /    |  ↘
         ↓   /      |2   2
         3 ←        ↓
         |    4 ←-- 4
         |______↗
            2
    */
    
    const vertices = 5;
    const edges = [
        { src: 0, dest: 1, weight: 10 },
        { src: 0, dest: 3, weight: 5 },
        { src: 1, dest: 2, weight: 1 },
        { src: 1, dest: 3, weight: 2 },
        { src: 2, dest: 4, weight: 4 },
        { src: 3, dest: 1, weight: 3 },
        { src: 3, dest: 2, weight: 9 },
        { src: 3, dest: 4, weight: 2 },
        { src: 4, dest: 0, weight: 7 },
        { src: 4, dest: 2, weight: 6 }
    ];
    
    const adjList = buildAdjacencyList(vertices, edges, true);
    const adjMatrix = buildAdjacencyMatrix(vertices, edges, true);
    
    // Dijkstra's Algorithm
    console.log("\n--- Dijkstra's Algorithm (from vertex 0) ---");
    const dijkstraResult = dijkstra(vertices, adjList, 0);
    console.log("Distances:", dijkstraResult.distances);
    console.log("Path to 2:", reconstructPath(dijkstraResult.predecessors, 0, 2));
    console.log("Path to 4:", reconstructPath(dijkstraResult.predecessors, 0, 4));
    
    // Bellman-Ford Algorithm
    console.log("\n--- Bellman-Ford Algorithm (from vertex 0) ---");
    const bellmanResult = bellmanFord(vertices, edges, 0);
    console.log("Distances:", bellmanResult.distances);
    console.log("Has negative cycle:", bellmanResult.hasNegativeCycle);
    
    // Floyd-Warshall Algorithm
    console.log("\n--- Floyd-Warshall Algorithm ---");
    const floydResult = floydWarshall(vertices, adjMatrix);
    console.log("All-pairs distances:");
    for (let i = 0; i < vertices; i++) {
        const row = floydResult.distances[i].map(d => 
            d === Infinity ? "INF" : d.toString()
        ).join("\t");
        console.log(`  ${i}: [${row}]`);
    }
    console.log("Path from 0 to 2:", reconstructFloydPath(floydResult.next, 0, 2));
    console.log("Has negative cycle:", hasNegativeCycleFloyd(floydResult.distances));
    
    // A* Algorithm
    console.log("\n--- A* Algorithm (0 to 4) ---");
    // Simple heuristic (could be Euclidean distance in real applications)
    const heuristic = (node: number, goal: number): number => {
        // Simple admissible heuristic (actual implementation would use coordinates)
        return 0; // Reduces to Dijkstra with h=0
    };
    const aStarResult = aStar(vertices, adjList, 0, 4, heuristic);
    if (aStarResult) {
        console.log("Path:", aStarResult.path);
        console.log("Distance:", aStarResult.distance);
    }
    
    // DAG shortest path
    console.log("\n--- Shortest Path in DAG ---");
    const dagEdges = [
        { src: 0, dest: 1, weight: 5 },
        { src: 0, dest: 2, weight: 3 },
        { src: 1, dest: 3, weight: 6 },
        { src: 1, dest: 2, weight: 2 },
        { src: 2, dest: 4, weight: 4 },
        { src: 2, dest: 5, weight: 2 },
        { src: 2, dest: 3, weight: 7 },
        { src: 3, dest: 4, weight: -1 },
        { src: 4, dest: 5, weight: -2 }
    ];
    const dagAdjList = buildAdjacencyList(6, dagEdges, true);
    const dagResult = shortestPathDAG(6, dagAdjList, 1);
    console.log("Distances from vertex 1:", dagResult.distances);
    
    // K shortest paths
    console.log("\n--- K Shortest Paths (0 to 4, k=3) ---");
    const kPaths = kShortestPaths(vertices, adjList, 0, 4, 3);
    kPaths.forEach((path, idx) => {
        console.log(`  Path ${idx + 1}: [${path.join(" -> ")}]`);
    });
}

// Export for use as module
export { 
    dijkstra, 
    bellmanFord, 
    floydWarshall, 
    aStar, 
    shortestPathDAG,
    kShortestPaths,
    reconstructPath,
    reconstructFloydPath,
    buildAdjacencyList,
    buildAdjacencyMatrix,
    Edge,
    PathResult,
    AllPairsResult
};

// Run demo
main();
