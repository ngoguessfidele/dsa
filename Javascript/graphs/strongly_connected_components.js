/**
 * Strongly Connected Components Algorithms in JavaScript
 * 
 * This file contains implementations of algorithms to find
 * Strongly Connected Components (SCCs) in directed graphs.
 */

// ==================== KOSARAJU'S ALGORITHM ====================

/**
 * Kosaraju's Algorithm for finding SCCs
 * 
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 * 
 * Strengths:
 *   - Simple and intuitive
 *   - Two-pass DFS
 *   - Easy to understand
 *   - Linear time complexity
 * 
 * Weaknesses:
 *   - Requires two DFS passes
 *   - Needs to compute transpose graph
 *   - Uses more memory for transpose
 * 
 * PSEUDOCODE:
 * KOSARAJU(graph):
 *   // Pass 1: Fill stack with finish times
 *   stack ← empty stack
 *   visited ← empty set
 *   for each vertex v do
 *     if v not in visited then
 *       DFS_FILL(v, visited, stack)
 *     end if
 *   end for
 *   
 *   // Create transpose graph
 *   transpose ← TRANSPOSE(graph)
 *   
 *   // Pass 2: Process vertices in order of finish times
 *   visited ← empty set
 *   sccs ← empty list
 *   while stack is not empty do
 *     v ← stack.pop()
 *     if v not in visited then
 *       component ← empty list
 *       DFS_COLLECT(transpose, v, visited, component)
 *       sccs.append(component)
 *     end if
 *   end while
 *   
 *   return sccs
 */
function kosaraju(adjacencyList) {
    const vertices = [...adjacencyList.keys()];
    const stack = [];
    const visited = new Set();
    
    // DFS to fill stack with finish times
    function dfs1(vertex) {
        visited.add(vertex);
        
        for (const edge of (adjacencyList.get(vertex) || [])) {
            if (!visited.has(edge.vertex)) {
                dfs1(edge.vertex);
            }
        }
        
        stack.push(vertex);
    }
    
    // Pass 1: Fill stack
    for (const vertex of vertices) {
        if (!visited.has(vertex)) {
            dfs1(vertex);
        }
    }
    
    // Create transpose graph
    const transpose = new Map();
    for (const vertex of vertices) {
        transpose.set(vertex, []);
    }
    
    for (const [u, edges] of adjacencyList) {
        for (const edge of edges) {
            transpose.get(edge.vertex).push({ vertex: u, weight: edge.weight || 1 });
        }
    }
    
    // DFS on transpose graph
    function dfs2(vertex, component) {
        visited.add(vertex);
        component.push(vertex);
        
        for (const edge of (transpose.get(vertex) || [])) {
            if (!visited.has(edge.vertex)) {
                dfs2(edge.vertex, component);
            }
        }
    }
    
    // Pass 2: Find SCCs
    visited.clear();
    const sccs = [];
    
    while (stack.length > 0) {
        const vertex = stack.pop();
        
        if (!visited.has(vertex)) {
            const component = [];
            dfs2(vertex, component);
            sccs.push(component);
        }
    }
    
    return sccs;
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
 *   - More efficient than Kosaraju
 *   - No need for transpose graph
 *   - Finds SCCs in reverse topological order
 * 
 * Weaknesses:
 *   - More complex to understand
 *   - Uses low-link values
 *   - Stack management required
 * 
 * PSEUDOCODE:
 * TARJAN(graph):
 *   index ← 0
 *   stack ← empty stack
 *   indices ← empty map
 *   lowlinks ← empty map
 *   onStack ← empty set
 *   sccs ← empty list
 *   
 *   for each vertex v do
 *     if v not in indices then
 *       STRONGCONNECT(v)
 *     end if
 *   end for
 *   
 *   return sccs
 * 
 * STRONGCONNECT(v):
 *   indices[v] ← index
 *   lowlinks[v] ← index
 *   index++
 *   stack.push(v)
 *   onStack.add(v)
 *   
 *   for each neighbor w of v do
 *     if w not in indices then
 *       STRONGCONNECT(w)
 *       lowlinks[v] ← min(lowlinks[v], lowlinks[w])
 *     else if w in onStack then
 *       lowlinks[v] ← min(lowlinks[v], indices[w])
 *     end if
 *   end for
 *   
 *   // If v is a root node, pop stack and create SCC
 *   if lowlinks[v] = indices[v] then
 *     component ← empty list
 *     repeat
 *       w ← stack.pop()
 *       onStack.remove(w)
 *       component.append(w)
 *     until w = v
 *     sccs.append(component)
 *   end if
 */
function tarjan(adjacencyList) {
    let index = 0;
    const stack = [];
    const indices = new Map();
    const lowlinks = new Map();
    const onStack = new Set();
    const sccs = [];
    
    function strongConnect(v) {
        indices.set(v, index);
        lowlinks.set(v, index);
        index++;
        stack.push(v);
        onStack.add(v);
        
        for (const edge of (adjacencyList.get(v) || [])) {
            const w = edge.vertex;
            
            if (!indices.has(w)) {
                // Successor w has not yet been visited
                strongConnect(w);
                lowlinks.set(v, Math.min(lowlinks.get(v), lowlinks.get(w)));
            } else if (onStack.has(w)) {
                // Successor w is on stack and hence in current SCC
                lowlinks.set(v, Math.min(lowlinks.get(v), indices.get(w)));
            }
        }
        
        // If v is a root node, pop stack and create SCC
        if (lowlinks.get(v) === indices.get(v)) {
            const component = [];
            let w;
            
            do {
                w = stack.pop();
                onStack.delete(w);
                component.push(w);
            } while (w !== v);
            
            sccs.push(component);
        }
    }
    
    for (const vertex of adjacencyList.keys()) {
        if (!indices.has(vertex)) {
            strongConnect(vertex);
        }
    }
    
    return sccs;
}

// ==================== CONDENSATION GRAPH ====================

/**
 * Build condensation graph (DAG of SCCs)
 * 
 * Time Complexity: O(V + E)
 * Space Complexity: O(V + E)
 * 
 * PSEUDOCODE:
 * BUILD_CONDENSATION(graph, sccs):
 *   // Map each vertex to its SCC index
 *   vertexToSCC ← empty map
 *   for i ← 0 to |sccs|-1 do
 *     for each vertex v in sccs[i] do
 *       vertexToSCC[v] ← i
 *     end for
 *   end for
 *   
 *   // Build condensation graph
 *   condensation ← new graph with |sccs| vertices
 *   for each edge (u, v) in original graph do
 *     sccU ← vertexToSCC[u]
 *     sccV ← vertexToSCC[v]
 *     if sccU ≠ sccV then
 *       condensation.addEdge(sccU, sccV)
 *     end if
 *   end for
 *   
 *   return condensation
 */
function buildCondensation(adjacencyList, sccs) {
    // Map each vertex to its SCC index
    const vertexToSCC = new Map();
    for (let i = 0; i < sccs.length; i++) {
        for (const vertex of sccs[i]) {
            vertexToSCC.set(vertex, i);
        }
    }
    
    // Build condensation graph
    const condensation = new Map();
    for (let i = 0; i < sccs.length; i++) {
        condensation.set(i, []);
    }
    
    const addedEdges = new Set();
    
    for (const [u, edges] of adjacencyList) {
        for (const edge of edges) {
            const v = edge.vertex;
            const sccU = vertexToSCC.get(u);
            const sccV = vertexToSCC.get(v);
            
            if (sccU !== sccV) {
                const edgeKey = `${sccU}-${sccV}`;
                if (!addedEdges.has(edgeKey)) {
                    addedEdges.add(edgeKey);
                    condensation.get(sccU).push({ vertex: sccV, weight: 1 });
                }
            }
        }
    }
    
    return { condensation, vertexToSCC };
}

// ==================== BRIDGE FINDING (UNDIRECTED GRAPHS) ====================

/**
 * Find bridges in an undirected graph
 * A bridge is an edge whose removal disconnects the graph
 * 
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 * 
 * PSEUDOCODE:
 * FIND_BRIDGES(graph):
 *   time ← 0
 *   disc ← empty map
 *   low ← empty map
 *   parent ← empty map
 *   bridges ← empty list
 *   
 *   for each vertex v do
 *     if v not in disc then
 *       DFS_BRIDGE(v)
 *     end if
 *   end for
 *   
 *   return bridges
 */
function findBridges(adjacencyList) {
    let time = 0;
    const disc = new Map();
    const low = new Map();
    const parent = new Map();
    const bridges = [];
    
    function dfs(u) {
        disc.set(u, time);
        low.set(u, time);
        time++;
        
        for (const edge of (adjacencyList.get(u) || [])) {
            const v = edge.vertex;
            
            if (!disc.has(v)) {
                parent.set(v, u);
                dfs(v);
                
                low.set(u, Math.min(low.get(u), low.get(v)));
                
                // If low value of v is greater than discovery time of u,
                // then u-v is a bridge
                if (low.get(v) > disc.get(u)) {
                    bridges.push({ u, v });
                }
            } else if (v !== parent.get(u)) {
                low.set(u, Math.min(low.get(u), disc.get(v)));
            }
        }
    }
    
    for (const vertex of adjacencyList.keys()) {
        if (!disc.has(vertex)) {
            dfs(vertex);
        }
    }
    
    return bridges;
}

// ==================== ARTICULATION POINTS ====================

/**
 * Find articulation points (cut vertices) in an undirected graph
 * An articulation point is a vertex whose removal disconnects the graph
 * 
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 * 
 * PSEUDOCODE:
 * FIND_ARTICULATION_POINTS(graph):
 *   time ← 0
 *   disc ← empty map
 *   low ← empty map
 *   parent ← empty map
 *   ap ← empty set
 *   
 *   for each vertex v do
 *     if v not in disc then
 *       DFS_AP(v)
 *     end if
 *   end for
 *   
 *   return ap
 */
function findArticulationPoints(adjacencyList) {
    let time = 0;
    const disc = new Map();
    const low = new Map();
    const parent = new Map();
    const ap = new Set();
    
    function dfs(u) {
        let children = 0;
        disc.set(u, time);
        low.set(u, time);
        time++;
        
        for (const edge of (adjacencyList.get(u) || [])) {
            const v = edge.vertex;
            
            if (!disc.has(v)) {
                children++;
                parent.set(v, u);
                dfs(v);
                
                low.set(u, Math.min(low.get(u), low.get(v)));
                
                // u is an AP if:
                // 1. u is root and has 2+ children
                // 2. u is not root and low[v] >= disc[u]
                if (!parent.has(u) && children > 1) {
                    ap.add(u);
                }
                if (parent.has(u) && low.get(v) >= disc.get(u)) {
                    ap.add(u);
                }
            } else if (v !== parent.get(u)) {
                low.set(u, Math.min(low.get(u), disc.get(v)));
            }
        }
    }
    
    for (const vertex of adjacencyList.keys()) {
        if (!disc.has(vertex)) {
            dfs(vertex);
        }
    }
    
    return [...ap];
}

// ==================== MAIN / DEMO ====================

function main() {
    console.log("=== Strongly Connected Components Demo ===\n");
    
    // Create directed graph
    const adjacencyList = new Map();
    const vertices = [0, 1, 2, 3, 4, 5, 6, 7];
    vertices.forEach(v => adjacencyList.set(v, []));
    
    // Add edges (directed)
    const edges = [
        [0, 1], [1, 2], [2, 0],  // SCC: {0, 1, 2}
        [2, 3], [3, 4], [4, 3],  // SCC: {3, 4}
        [4, 5], [5, 6], [6, 5],  // SCC: {5, 6}
        [6, 7]                    // SCC: {7}
    ];
    
    for (const [u, v] of edges) {
        adjacencyList.get(u).push({ vertex: v, weight: 1 });
    }
    
    console.log("Directed Graph:");
    for (const [v, neighbors] of adjacencyList) {
        const ns = neighbors.map(n => n.vertex).join(", ");
        console.log(`  ${v}: [${ns}]`);
    }
    
    // Kosaraju's Algorithm
    console.log("\n--- Kosaraju's Algorithm ---");
    const kosarajuSCCs = kosaraju(adjacencyList);
    console.log(`Found ${kosarajuSCCs.length} SCCs:`);
    kosarajuSCCs.forEach((scc, i) => {
        console.log(`  SCC ${i + 1}: {${scc.join(", ")}}`);
    });
    
    // Tarjan's Algorithm
    console.log("\n--- Tarjan's Algorithm ---");
    const tarjanSCCs = tarjan(adjacencyList);
    console.log(`Found ${tarjanSCCs.length} SCCs:`);
    tarjanSCCs.forEach((scc, i) => {
        console.log(`  SCC ${i + 1}: {${scc.join(", ")}}`);
    });
    
    // Condensation Graph
    console.log("\n--- Condensation Graph ---");
    const { condensation, vertexToSCC } = buildCondensation(adjacencyList, tarjanSCCs);
    console.log("Condensation (DAG of SCCs):");
    for (const [scc, neighbors] of condensation) {
        const ns = neighbors.map(n => n.vertex).join(", ");
        console.log(`  SCC ${scc}: [${ns || "none"}]`);
    }
    
    // Bridges (for undirected graph)
    console.log("\n--- Bridges (Undirected Graph) ---");
    const undirectedAdjList = new Map();
    const undirectedVertices = [0, 1, 2, 3, 4];
    undirectedVertices.forEach(v => undirectedAdjList.set(v, []));
    
    const undirectedEdges = [
        [0, 1], [1, 2], [2, 0],  // Cycle
        [1, 3],                   // Bridge
        [3, 4]                    // Bridge
    ];
    
    for (const [u, v] of undirectedEdges) {
        undirectedAdjList.get(u).push({ vertex: v, weight: 1 });
        undirectedAdjList.get(v).push({ vertex: u, weight: 1 });
    }
    
    console.log("Undirected Graph:");
    for (const [v, neighbors] of undirectedAdjList) {
        const ns = neighbors.map(n => n.vertex).join(", ");
        console.log(`  ${v}: [${ns}]`);
    }
    
    const bridges = findBridges(undirectedAdjList);
    console.log("\nBridges found:");
    bridges.forEach(b => console.log(`  ${b.u} -- ${b.v}`));
    
    // Articulation Points
    console.log("\n--- Articulation Points ---");
    const articulationPoints = findArticulationPoints(undirectedAdjList);
    console.log(`Articulation points: [${articulationPoints.join(", ")}]`);
}

// Export for use as module
module.exports = {
    kosaraju,
    tarjan,
    buildCondensation,
    findBridges,
    findArticulationPoints
};

// Run demo if this is the main module
if (require.main === module) {
    main();
}
