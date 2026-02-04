/**
 * Strongly Connected Components Algorithms in TypeScript
 * 
 * Algorithms to find SCCs, bridges, and articulation points in graphs.
 */

// ==================== TYPE DEFINITIONS ====================

interface SCCResult {
    components: number[][];
    componentId: number[];
}

interface BridgesAndAPResult {
    bridges: [number, number][];
    articulationPoints: number[];
}

// ==================== KOSARAJU'S ALGORITHM ====================

/**
 * Kosaraju's Algorithm for finding SCCs
 * 
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 * 
 * Strengths:
 *   - Simple to understand and implement
 *   - Two DFS passes
 * 
 * Weaknesses:
 *   - Requires transpose of graph
 *   - Two passes over the graph
 * 
 * PSEUDOCODE:
 * KOSARAJU(V, adjList):
 *   // Step 1: Fill vertices in stack according to finish times
 *   visited ← false for all vertices
 *   stack ← []
 *   for each vertex v do
 *     if NOT visited[v] then
 *       DFS_FILL(v, visited, stack, adjList)
 *     end if
 *   end for
 *   
 *   // Step 2: Create transpose graph
 *   transpose ← transpose of adjList
 *   
 *   // Step 3: Pop vertices from stack and do DFS on transpose
 *   visited ← false for all vertices
 *   sccs ← []
 *   while stack not empty do
 *     v ← stack.pop()
 *     if NOT visited[v] then
 *       component ← []
 *       DFS_COLLECT(v, visited, component, transpose)
 *       sccs.append(component)
 *     end if
 *   end while
 *   
 *   return sccs
 */
function kosaraju(vertices: number, adjacencyList: Map<number, number[]>): SCCResult {
    const visited: boolean[] = new Array(vertices).fill(false);
    const stack: number[] = [];
    
    // Step 1: Fill vertices in stack according to finish times
    function fillOrder(v: number): void {
        visited[v] = true;
        
        const neighbors = adjacencyList.get(v) || [];
        for (const neighbor of neighbors) {
            if (!visited[neighbor]) {
                fillOrder(neighbor);
            }
        }
        
        stack.push(v);
    }
    
    for (let i = 0; i < vertices; i++) {
        if (!visited[i]) {
            fillOrder(i);
        }
    }
    
    // Step 2: Create transpose graph
    const transpose = new Map<number, number[]>();
    for (let i = 0; i < vertices; i++) {
        transpose.set(i, []);
    }
    
    for (let v = 0; v < vertices; v++) {
        const neighbors = adjacencyList.get(v) || [];
        for (const neighbor of neighbors) {
            transpose.get(neighbor)!.push(v);
        }
    }
    
    // Step 3: Pop vertices and do DFS on transpose
    visited.fill(false);
    const components: number[][] = [];
    const componentId: number[] = new Array(vertices).fill(-1);
    
    function dfsCollect(v: number, component: number[]): void {
        visited[v] = true;
        component.push(v);
        componentId[v] = components.length;
        
        const neighbors = transpose.get(v) || [];
        for (const neighbor of neighbors) {
            if (!visited[neighbor]) {
                dfsCollect(neighbor, component);
            }
        }
    }
    
    while (stack.length > 0) {
        const v = stack.pop()!;
        
        if (!visited[v]) {
            const component: number[] = [];
            dfsCollect(v, component);
            components.push(component);
        }
    }
    
    return { components, componentId };
}

// ==================== TARJAN'S ALGORITHM ====================

/**
 * Tarjan's Algorithm for finding SCCs
 * 
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 * 
 * Strengths:
 *   - Single DFS pass
 *   - Can be extended to find bridges and articulation points
 * 
 * Weaknesses:
 *   - More complex to implement than Kosaraju's
 * 
 * PSEUDOCODE:
 * TARJAN(V, adjList):
 *   index ← 0
 *   stack ← []
 *   indices ← undefined for all
 *   lowlink ← undefined for all
 *   onStack ← false for all
 *   sccs ← []
 *   
 *   STRONGCONNECT(v):
 *     indices[v] ← index
 *     lowlink[v] ← index
 *     index ← index + 1
 *     stack.push(v)
 *     onStack[v] ← true
 *     
 *     for each neighbor w of v do
 *       if indices[w] undefined then
 *         STRONGCONNECT(w)
 *         lowlink[v] ← min(lowlink[v], lowlink[w])
 *       else if onStack[w] then
 *         lowlink[v] ← min(lowlink[v], indices[w])
 *       end if
 *     end for
 *     
 *     if lowlink[v] = indices[v] then
 *       component ← []
 *       repeat
 *         w ← stack.pop()
 *         onStack[w] ← false
 *         component.append(w)
 *       until w = v
 *       sccs.append(component)
 *     end if
 *   
 *   for each vertex v do
 *     if indices[v] undefined then
 *       STRONGCONNECT(v)
 *     end if
 *   end for
 *   
 *   return sccs
 */
function tarjan(vertices: number, adjacencyList: Map<number, number[]>): SCCResult {
    let index = 0;
    const stack: number[] = [];
    const indices: number[] = new Array(vertices).fill(-1);
    const lowlink: number[] = new Array(vertices).fill(-1);
    const onStack: boolean[] = new Array(vertices).fill(false);
    const components: number[][] = [];
    const componentId: number[] = new Array(vertices).fill(-1);
    
    function strongConnect(v: number): void {
        indices[v] = index;
        lowlink[v] = index;
        index++;
        stack.push(v);
        onStack[v] = true;
        
        const neighbors = adjacencyList.get(v) || [];
        for (const w of neighbors) {
            if (indices[w] === -1) {
                // w has not been visited
                strongConnect(w);
                lowlink[v] = Math.min(lowlink[v], lowlink[w]);
            } else if (onStack[w]) {
                // w is in stack and hence in current SCC
                lowlink[v] = Math.min(lowlink[v], indices[w]);
            }
        }
        
        // If v is a root node, pop the stack and generate an SCC
        if (lowlink[v] === indices[v]) {
            const component: number[] = [];
            let w: number;
            
            do {
                w = stack.pop()!;
                onStack[w] = false;
                component.push(w);
                componentId[w] = components.length;
            } while (w !== v);
            
            components.push(component);
        }
    }
    
    for (let v = 0; v < vertices; v++) {
        if (indices[v] === -1) {
            strongConnect(v);
        }
    }
    
    return { components, componentId };
}

// ==================== BRIDGES AND ARTICULATION POINTS ====================

/**
 * Find bridges (cut edges) in an undirected graph
 * 
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 * 
 * PSEUDOCODE:
 * FIND_BRIDGES(V, adjList):
 *   timer ← 0
 *   visited ← false for all
 *   disc ← 0 for all
 *   low ← 0 for all
 *   bridges ← []
 *   
 *   DFS(u, parent):
 *     visited[u] ← true
 *     disc[u] ← low[u] ← timer
 *     timer ← timer + 1
 *     
 *     for each neighbor v of u do
 *       if v = parent then continue
 *       
 *       if visited[v] then
 *         low[u] ← min(low[u], disc[v])
 *       else
 *         DFS(v, u)
 *         low[u] ← min(low[u], low[v])
 *         
 *         if low[v] > disc[u] then
 *           bridges.append((u, v))
 *         end if
 *       end if
 *     end for
 *   
 *   for each vertex v do
 *     if NOT visited[v] then
 *       DFS(v, -1)
 *     end if
 *   end for
 *   
 *   return bridges
 */
function findBridges(vertices: number, adjacencyList: Map<number, number[]>): [number, number][] {
    let timer = 0;
    const visited: boolean[] = new Array(vertices).fill(false);
    const disc: number[] = new Array(vertices).fill(0);
    const low: number[] = new Array(vertices).fill(0);
    const bridges: [number, number][] = [];
    
    function dfs(u: number, parent: number): void {
        visited[u] = true;
        disc[u] = low[u] = timer++;
        
        const neighbors = adjacencyList.get(u) || [];
        for (const v of neighbors) {
            if (v === parent) continue;
            
            if (visited[v]) {
                low[u] = Math.min(low[u], disc[v]);
            } else {
                dfs(v, u);
                low[u] = Math.min(low[u], low[v]);
                
                // If the lowest vertex reachable from v is below u,
                // then (u, v) is a bridge
                if (low[v] > disc[u]) {
                    bridges.push([u, v]);
                }
            }
        }
    }
    
    for (let v = 0; v < vertices; v++) {
        if (!visited[v]) {
            dfs(v, -1);
        }
    }
    
    return bridges;
}

/**
 * Find articulation points (cut vertices) in an undirected graph
 * 
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 * 
 * PSEUDOCODE:
 * FIND_ARTICULATION_POINTS(V, adjList):
 *   timer ← 0
 *   visited ← false for all
 *   disc ← 0 for all
 *   low ← 0 for all
 *   ap ← set()
 *   
 *   DFS(u, parent):
 *     children ← 0
 *     visited[u] ← true
 *     disc[u] ← low[u] ← timer
 *     timer ← timer + 1
 *     
 *     for each neighbor v of u do
 *       if NOT visited[v] then
 *         children ← children + 1
 *         DFS(v, u)
 *         low[u] ← min(low[u], low[v])
 *         
 *         // u is an articulation point if:
 *         // 1. u is root and has two or more children
 *         // 2. u is not root and low[v] >= disc[u]
 *         if parent = -1 AND children > 1 then
 *           ap.add(u)
 *         end if
 *         if parent ≠ -1 AND low[v] >= disc[u] then
 *           ap.add(u)
 *         end if
 *       else if v ≠ parent then
 *         low[u] ← min(low[u], disc[v])
 *       end if
 *     end for
 *   
 *   for each vertex v do
 *     if NOT visited[v] then
 *       DFS(v, -1)
 *     end if
 *   end for
 *   
 *   return ap
 */
function findArticulationPoints(vertices: number, adjacencyList: Map<number, number[]>): number[] {
    let timer = 0;
    const visited: boolean[] = new Array(vertices).fill(false);
    const disc: number[] = new Array(vertices).fill(0);
    const low: number[] = new Array(vertices).fill(0);
    const ap = new Set<number>();
    
    function dfs(u: number, parent: number): void {
        let children = 0;
        visited[u] = true;
        disc[u] = low[u] = timer++;
        
        const neighbors = adjacencyList.get(u) || [];
        for (const v of neighbors) {
            if (!visited[v]) {
                children++;
                dfs(v, u);
                low[u] = Math.min(low[u], low[v]);
                
                // u is an articulation point in two cases:
                // 1. u is root and has two or more children
                if (parent === -1 && children > 1) {
                    ap.add(u);
                }
                // 2. u is not root and low[v] >= disc[u]
                if (parent !== -1 && low[v] >= disc[u]) {
                    ap.add(u);
                }
            } else if (v !== parent) {
                low[u] = Math.min(low[u], disc[v]);
            }
        }
    }
    
    for (let v = 0; v < vertices; v++) {
        if (!visited[v]) {
            dfs(v, -1);
        }
    }
    
    return Array.from(ap);
}

/**
 * Find both bridges and articulation points
 */
function findBridgesAndAP(vertices: number, adjacencyList: Map<number, number[]>): BridgesAndAPResult {
    let timer = 0;
    const visited: boolean[] = new Array(vertices).fill(false);
    const disc: number[] = new Array(vertices).fill(0);
    const low: number[] = new Array(vertices).fill(0);
    const bridges: [number, number][] = [];
    const ap = new Set<number>();
    
    function dfs(u: number, parent: number): void {
        let children = 0;
        visited[u] = true;
        disc[u] = low[u] = timer++;
        
        const neighbors = adjacencyList.get(u) || [];
        for (const v of neighbors) {
            if (!visited[v]) {
                children++;
                dfs(v, u);
                low[u] = Math.min(low[u], low[v]);
                
                // Check for bridge
                if (low[v] > disc[u]) {
                    bridges.push([u, v]);
                }
                
                // Check for articulation point
                if (parent === -1 && children > 1) {
                    ap.add(u);
                }
                if (parent !== -1 && low[v] >= disc[u]) {
                    ap.add(u);
                }
            } else if (v !== parent) {
                low[u] = Math.min(low[u], disc[v]);
            }
        }
    }
    
    for (let v = 0; v < vertices; v++) {
        if (!visited[v]) {
            dfs(v, -1);
        }
    }
    
    return { 
        bridges, 
        articulationPoints: Array.from(ap) 
    };
}

// ==================== CONDENSATION GRAPH ====================

/**
 * Build condensation graph (DAG of SCCs)
 * 
 * Time Complexity: O(V + E)
 * Space Complexity: O(V + E)
 * 
 * PSEUDOCODE:
 * BUILD_CONDENSATION(V, adjList, sccs, componentId):
 *   numComponents ← |sccs|
 *   condensation ← empty adjacency list
 *   
 *   for each vertex u do
 *     for each neighbor v of u do
 *       cu ← componentId[u]
 *       cv ← componentId[v]
 *       if cu ≠ cv then
 *         condensation[cu].add(cv)
 *       end if
 *     end for
 *   end for
 *   
 *   return condensation
 */
function buildCondensationGraph(
    vertices: number,
    adjacencyList: Map<number, number[]>,
    componentId: number[],
    numComponents: number
): Map<number, Set<number>> {
    const condensation = new Map<number, Set<number>>();
    
    for (let i = 0; i < numComponents; i++) {
        condensation.set(i, new Set());
    }
    
    for (let u = 0; u < vertices; u++) {
        const neighbors = adjacencyList.get(u) || [];
        for (const v of neighbors) {
            const cu = componentId[u];
            const cv = componentId[v];
            
            if (cu !== cv) {
                condensation.get(cu)!.add(cv);
            }
        }
    }
    
    return condensation;
}

// ==================== 2-SAT (Using SCCs) ====================

/**
 * Solve 2-SAT problem using SCCs
 * 
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 * 
 * PSEUDOCODE:
 * SOLVE_2SAT(n, clauses):
 *   // Build implication graph
 *   // For clause (a OR b), add edges: !a -> b and !b -> a
 *   adjList ← build implication graph from clauses
 *   
 *   sccs ← TARJAN(2n, adjList)
 *   
 *   // Check satisfiability
 *   for i ← 0 to n-1 do
 *     if componentId[i] = componentId[i + n] then
 *       return (false, null)  // Unsatisfiable
 *     end if
 *   end for
 *   
 *   // Assign values
 *   assignment ← []
 *   for i ← 0 to n-1 do
 *     // Variable is true if !x comes before x in reverse topological order
 *     assignment[i] ← componentId[i] > componentId[i + n]
 *   end for
 *   
 *   return (true, assignment)
 */
function solve2SAT(
    numVariables: number,
    clauses: [number, number][] // Each clause is (a, b) meaning (a OR b)
): { satisfiable: boolean; assignment: boolean[] | null } {
    // Variables 0 to n-1 represent x_i
    // Variables n to 2n-1 represent !x_i
    const n = numVariables;
    const vertices = 2 * n;
    
    // Build implication graph
    const adjList = new Map<number, number[]>();
    for (let i = 0; i < vertices; i++) {
        adjList.set(i, []);
    }
    
    // Helper to get negation index
    const neg = (x: number): number => (x < n) ? x + n : x - n;
    
    // For clause (a OR b), add: !a -> b and !b -> a
    for (const [a, b] of clauses) {
        adjList.get(neg(a))!.push(b);
        adjList.get(neg(b))!.push(a);
    }
    
    // Find SCCs
    const result = tarjan(vertices, adjList);
    
    // Check satisfiability
    for (let i = 0; i < n; i++) {
        if (result.componentId[i] === result.componentId[i + n]) {
            return { satisfiable: false, assignment: null };
        }
    }
    
    // Assign values
    const assignment: boolean[] = [];
    for (let i = 0; i < n; i++) {
        // Variable is true if !x comes before x in reverse topological order
        // Since Tarjan returns SCCs in reverse topological order,
        // lower component ID means it comes later
        assignment[i] = result.componentId[i] > result.componentId[i + n];
    }
    
    return { satisfiable: true, assignment };
}

// ==================== HELPER FUNCTIONS ====================

/**
 * Check if a directed graph is strongly connected
 */
function isStronglyConnected(vertices: number, adjacencyList: Map<number, number[]>): boolean {
    const result = kosaraju(vertices, adjacencyList);
    return result.components.length === 1;
}

/**
 * Count the number of SCCs
 */
function countSCCs(vertices: number, adjacencyList: Map<number, number[]>): number {
    const result = tarjan(vertices, adjacencyList);
    return result.components.length;
}

/**
 * Build adjacency list for directed graph
 */
function buildDirectedAdjList(vertices: number, edges: [number, number][]): Map<number, number[]> {
    const adjList = new Map<number, number[]>();
    
    for (let i = 0; i < vertices; i++) {
        adjList.set(i, []);
    }
    
    for (const [src, dest] of edges) {
        adjList.get(src)!.push(dest);
    }
    
    return adjList;
}

/**
 * Build adjacency list for undirected graph
 */
function buildUndirectedAdjList(vertices: number, edges: [number, number][]): Map<number, number[]> {
    const adjList = new Map<number, number[]>();
    
    for (let i = 0; i < vertices; i++) {
        adjList.set(i, []);
    }
    
    for (const [u, v] of edges) {
        adjList.get(u)!.push(v);
        adjList.get(v)!.push(u);
    }
    
    return adjList;
}

// ==================== MAIN / DEMO ====================

function main(): void {
    console.log("=== Strongly Connected Components (TypeScript) ===");
    
    /*
        Directed graph for SCC:
           0 → 1 → 2
           ↑   ↓   ↓
           3 ← 4   5
               ↑   ↓
               7 ← 6
    */
    
    const directedEdges: [number, number][] = [
        [0, 1], [1, 2], [1, 4], [2, 5],
        [3, 0], [4, 3], [5, 6], [6, 7], [7, 4]
    ];
    
    const directedAdj = buildDirectedAdjList(8, directedEdges);
    
    // Kosaraju's Algorithm
    console.log("\n--- Kosaraju's Algorithm ---");
    const kosarajuResult = kosaraju(8, directedAdj);
    console.log("SCCs found:", kosarajuResult.components.length);
    kosarajuResult.components.forEach((scc, idx) => {
        console.log(`  SCC ${idx + 1}: [${scc.join(", ")}]`);
    });
    
    // Tarjan's Algorithm
    console.log("\n--- Tarjan's Algorithm ---");
    const tarjanResult = tarjan(8, directedAdj);
    console.log("SCCs found:", tarjanResult.components.length);
    tarjanResult.components.forEach((scc, idx) => {
        console.log(`  SCC ${idx + 1}: [${scc.join(", ")}]`);
    });
    
    /*
        Undirected graph for bridges and articulation points:
           0---1---2
           |   |
           3---4---5
    */
    
    console.log("\n--- Bridges and Articulation Points ---");
    
    const undirectedEdges: [number, number][] = [
        [0, 1], [1, 2], [0, 3], [1, 4], [3, 4], [4, 5]
    ];
    
    const undirectedAdj = buildUndirectedAdjList(6, undirectedEdges);
    
    const bridgesAndAP = findBridgesAndAP(6, undirectedAdj);
    
    console.log("Bridges:");
    bridgesAndAP.bridges.forEach(([u, v]) => {
        console.log(`  ${u} -- ${v}`);
    });
    
    console.log("Articulation Points:", bridgesAndAP.articulationPoints.join(", "));
    
    // Condensation graph
    console.log("\n--- Condensation Graph ---");
    const condensation = buildCondensationGraph(
        8, 
        directedAdj, 
        tarjanResult.componentId, 
        tarjanResult.components.length
    );
    
    console.log("Condensation graph edges:");
    for (const [src, dests] of condensation) {
        if (dests.size > 0) {
            console.log(`  SCC ${src} → [${Array.from(dests).join(", ")}]`);
        }
    }
    
    // 2-SAT example
    console.log("\n--- 2-SAT Problem ---");
    // Variables: x0, x1, x2
    // Clauses: (x0 OR !x1), (!x0 OR x2), (x1 OR x2)
    // Represented as: 0=x0, 1=x1, 2=x2, 3=!x0, 4=!x1, 5=!x2
    const satResult = solve2SAT(3, [
        [0, 4], // x0 OR !x1
        [3, 2], // !x0 OR x2
        [1, 2]  // x1 OR x2
    ]);
    
    console.log("Satisfiable:", satResult.satisfiable);
    if (satResult.assignment) {
        console.log("Assignment:", satResult.assignment.map((v, i) => `x${i}=${v}`).join(", "));
    }
    
    // Utility functions
    console.log("\n--- Utility Functions ---");
    console.log("Is strongly connected:", isStronglyConnected(8, directedAdj));
    console.log("Number of SCCs:", countSCCs(8, directedAdj));
}

// Export for use as module
export {
    kosaraju,
    tarjan,
    findBridges,
    findArticulationPoints,
    findBridgesAndAP,
    buildCondensationGraph,
    solve2SAT,
    isStronglyConnected,
    countSCCs,
    buildDirectedAdjList,
    buildUndirectedAdjList,
    SCCResult,
    BridgesAndAPResult
};

// Run demo
main();
