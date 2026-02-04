/**
 * Minimum Spanning Tree Algorithms in TypeScript
 * 
 * Algorithms to find the minimum cost tree that connects all vertices.
 */

// ==================== TYPE DEFINITIONS ====================

interface Edge {
    src: number;
    dest: number;
    weight: number;
}

interface MSTResult {
    edges: Edge[];
    totalWeight: number;
}

// ==================== UNION-FIND (DISJOINT SET UNION) ====================

/**
 * Union-Find with Path Compression and Union by Rank
 * 
 * Time Complexity: O(α(n)) ≈ O(1) per operation (amortized)
 * Space Complexity: O(n)
 * 
 * Strengths:
 *   - Nearly constant time operations
 *   - Efficient for Kruskal's algorithm
 * 
 * Weaknesses:
 *   - Requires initialization of all elements
 */
class UnionFind {
    private parent: number[];
    private rank: number[];
    
    constructor(n: number) {
        this.parent = Array.from({ length: n }, (_, i) => i);
        this.rank = new Array(n).fill(0);
    }
    
    /**
     * Find with path compression
     * 
     * PSEUDOCODE:
     * FIND(x):
     *   if parent[x] ≠ x then
     *     parent[x] ← FIND(parent[x])  // Path compression
     *   end if
     *   return parent[x]
     */
    find(x: number): number {
        if (this.parent[x] !== x) {
            this.parent[x] = this.find(this.parent[x]);
        }
        return this.parent[x];
    }
    
    /**
     * Union by rank
     * 
     * PSEUDOCODE:
     * UNION(x, y):
     *   rootX ← FIND(x)
     *   rootY ← FIND(y)
     *   
     *   if rootX = rootY then
     *     return false  // Already in same set
     *   end if
     *   
     *   if rank[rootX] < rank[rootY] then
     *     parent[rootX] ← rootY
     *   else if rank[rootX] > rank[rootY] then
     *     parent[rootY] ← rootX
     *   else
     *     parent[rootY] ← rootX
     *     rank[rootX] ← rank[rootX] + 1
     *   end if
     *   
     *   return true
     */
    union(x: number, y: number): boolean {
        const rootX = this.find(x);
        const rootY = this.find(y);
        
        if (rootX === rootY) {
            return false;
        }
        
        if (this.rank[rootX] < this.rank[rootY]) {
            this.parent[rootX] = rootY;
        } else if (this.rank[rootX] > this.rank[rootY]) {
            this.parent[rootY] = rootX;
        } else {
            this.parent[rootY] = rootX;
            this.rank[rootX]++;
        }
        
        return true;
    }
    
    /**
     * Check if two elements are in the same set
     */
    connected(x: number, y: number): boolean {
        return this.find(x) === this.find(y);
    }
}

// ==================== KRUSKAL'S ALGORITHM ====================

/**
 * Kruskal's Algorithm
 * 
 * Time Complexity: O(E log E) or O(E log V)
 * Space Complexity: O(V)
 * 
 * Strengths:
 *   - Simple to implement
 *   - Works well for sparse graphs
 *   - Edge-based approach
 * 
 * Weaknesses:
 *   - Need to sort all edges first
 *   - Slightly slower than Prim's for dense graphs
 * 
 * PSEUDOCODE:
 * KRUSKAL(V, edges):
 *   sort edges by weight ascending
 *   uf ← new UnionFind(V)
 *   mst ← []
 *   totalWeight ← 0
 *   
 *   for each edge (u, v, w) in sorted edges do
 *     if uf.FIND(u) ≠ uf.FIND(v) then
 *       mst.append((u, v, w))
 *       totalWeight ← totalWeight + w
 *       uf.UNION(u, v)
 *       if |mst| = V - 1 then
 *         break
 *       end if
 *     end if
 *   end for
 *   
 *   return (mst, totalWeight)
 */
function kruskal(vertices: number, edges: Edge[]): MSTResult {
    // Sort edges by weight
    const sortedEdges = [...edges].sort((a, b) => a.weight - b.weight);
    
    const uf = new UnionFind(vertices);
    const mst: Edge[] = [];
    let totalWeight = 0;
    
    for (const edge of sortedEdges) {
        if (!uf.connected(edge.src, edge.dest)) {
            mst.push(edge);
            totalWeight += edge.weight;
            uf.union(edge.src, edge.dest);
            
            if (mst.length === vertices - 1) {
                break;
            }
        }
    }
    
    return { edges: mst, totalWeight };
}

// ==================== PRIM'S ALGORITHM ====================

/**
 * Prim's Algorithm using adjacency list
 * 
 * Time Complexity: O(E log V) with priority queue
 * Space Complexity: O(V + E)
 * 
 * Strengths:
 *   - Efficient for dense graphs
 *   - Vertex-based approach
 *   - Works incrementally
 * 
 * Weaknesses:
 *   - Requires priority queue for efficiency
 *   - Slower than Kruskal's for sparse graphs
 * 
 * PSEUDOCODE:
 * PRIM(V, adjList, start):
 *   key[] ← ∞ for all vertices
 *   parent[] ← -1 for all vertices
 *   inMST[] ← false for all vertices
 *   key[start] ← 0
 *   
 *   priorityQueue ← [(0, start)]
 *   
 *   while priorityQueue not empty do
 *     (w, u) ← extract minimum from priorityQueue
 *     if inMST[u] then continue
 *     inMST[u] ← true
 *     
 *     for each neighbor (v, weight) of u do
 *       if NOT inMST[v] AND weight < key[v] then
 *         key[v] ← weight
 *         parent[v] ← u
 *         priorityQueue.insert((weight, v))
 *       end if
 *     end for
 *   end while
 *   
 *   return MST from parent array
 */
function prim(vertices: number, adjacencyList: Map<number, [number, number][]>, start: number = 0): MSTResult {
    const key: number[] = new Array(vertices).fill(Infinity);
    const parent: number[] = new Array(vertices).fill(-1);
    const inMST: boolean[] = new Array(vertices).fill(false);
    
    key[start] = 0;
    
    // Simple priority queue using array (for production, use a proper min-heap)
    const pq: [number, number][] = [[0, start]]; // [weight, vertex]
    
    while (pq.length > 0) {
        // Extract minimum (inefficient, use heap in production)
        pq.sort((a, b) => a[0] - b[0]);
        const [, u] = pq.shift()!;
        
        if (inMST[u]) continue;
        inMST[u] = true;
        
        const neighbors = adjacencyList.get(u) || [];
        for (const [v, weight] of neighbors) {
            if (!inMST[v] && weight < key[v]) {
                key[v] = weight;
                parent[v] = u;
                pq.push([weight, v]);
            }
        }
    }
    
    // Build MST edges from parent array
    const mst: Edge[] = [];
    let totalWeight = 0;
    
    for (let v = 0; v < vertices; v++) {
        if (parent[v] !== -1) {
            mst.push({ src: parent[v], dest: v, weight: key[v] });
            totalWeight += key[v];
        }
    }
    
    return { edges: mst, totalWeight };
}

/**
 * Prim's Algorithm using edge list
 */
function primFromEdges(vertices: number, edges: Edge[], start: number = 0): MSTResult {
    // Build adjacency list
    const adjList = new Map<number, [number, number][]>();
    
    for (let i = 0; i < vertices; i++) {
        adjList.set(i, []);
    }
    
    for (const edge of edges) {
        adjList.get(edge.src)!.push([edge.dest, edge.weight]);
        adjList.get(edge.dest)!.push([edge.src, edge.weight]); // Undirected
    }
    
    return prim(vertices, adjList, start);
}

// ==================== BORUVKA'S ALGORITHM ====================

/**
 * Boruvka's Algorithm
 * 
 * Time Complexity: O(E log V)
 * Space Complexity: O(V + E)
 * 
 * Strengths:
 *   - Naturally parallelizable
 *   - Good for distributed computing
 * 
 * Weaknesses:
 *   - More complex to implement
 *   - May not work with multigraphs without modification
 * 
 * PSEUDOCODE:
 * BORUVKA(V, edges):
 *   uf ← new UnionFind(V)
 *   mst ← []
 *   numTrees ← V
 *   
 *   while numTrees > 1 do
 *     cheapest[] ← null for each component
 *     
 *     for each edge (u, v, w) do
 *       rootU ← uf.FIND(u)
 *       rootV ← uf.FIND(v)
 *       
 *       if rootU ≠ rootV then
 *         if cheapest[rootU] = null OR w < cheapest[rootU].weight then
 *           cheapest[rootU] ← (u, v, w)
 *         end if
 *         if cheapest[rootV] = null OR w < cheapest[rootV].weight then
 *           cheapest[rootV] ← (u, v, w)
 *         end if
 *       end if
 *     end for
 *     
 *     for each component do
 *       if cheapest[component] ≠ null then
 *         (u, v, w) ← cheapest[component]
 *         if uf.FIND(u) ≠ uf.FIND(v) then
 *           mst.append((u, v, w))
 *           uf.UNION(u, v)
 *           numTrees ← numTrees - 1
 *         end if
 *       end if
 *     end for
 *   end while
 *   
 *   return mst
 */
function boruvka(vertices: number, edges: Edge[]): MSTResult {
    const uf = new UnionFind(vertices);
    const mst: Edge[] = [];
    let totalWeight = 0;
    let numTrees = vertices;
    
    while (numTrees > 1) {
        // Find cheapest edge for each component
        const cheapest: (Edge | null)[] = new Array(vertices).fill(null);
        
        for (const edge of edges) {
            const rootU = uf.find(edge.src);
            const rootV = uf.find(edge.dest);
            
            if (rootU !== rootV) {
                if (cheapest[rootU] === null || edge.weight < cheapest[rootU]!.weight) {
                    cheapest[rootU] = edge;
                }
                if (cheapest[rootV] === null || edge.weight < cheapest[rootV]!.weight) {
                    cheapest[rootV] = edge;
                }
            }
        }
        
        // Add cheapest edges to MST
        for (let i = 0; i < vertices; i++) {
            if (cheapest[i] !== null) {
                const edge = cheapest[i]!;
                const rootU = uf.find(edge.src);
                const rootV = uf.find(edge.dest);
                
                if (rootU !== rootV) {
                    mst.push(edge);
                    totalWeight += edge.weight;
                    uf.union(rootU, rootV);
                    numTrees--;
                }
            }
        }
    }
    
    return { edges: mst, totalWeight };
}

// ==================== SECOND BEST MST ====================

/**
 * Find second-best MST
 * 
 * Time Complexity: O(V^2)
 * Space Complexity: O(V^2)
 * 
 * PSEUDOCODE:
 * SECOND_BEST_MST(V, edges):
 *   mstResult ← KRUSKAL(V, edges)
 *   mstEdges ← set of MST edges
 *   secondBest ← ∞
 *   
 *   for each edge in mstEdges do
 *     // Try MST without this edge
 *     newMST ← KRUSKAL(V, edges - edge)
 *     if newMST is valid AND newMST.weight < secondBest then
 *       secondBest ← newMST.weight
 *       secondBestMST ← newMST
 *     end if
 *   end for
 *   
 *   return secondBestMST
 */
function secondBestMST(vertices: number, edges: Edge[]): MSTResult | null {
    const firstMST = kruskal(vertices, edges);
    
    if (firstMST.edges.length !== vertices - 1) {
        return null; // Graph is not connected
    }
    
    let secondBest: MSTResult | null = null;
    let secondBestWeight = Infinity;
    
    // Try removing each MST edge and find new MST
    for (let i = 0; i < firstMST.edges.length; i++) {
        const excludedEdge = firstMST.edges[i];
        
        // Filter out the excluded edge
        const filteredEdges = edges.filter(
            e => !(e.src === excludedEdge.src && 
                   e.dest === excludedEdge.dest && 
                   e.weight === excludedEdge.weight)
        );
        
        const newMST = kruskal(vertices, filteredEdges);
        
        // Check if valid MST and better than current second best
        if (newMST.edges.length === vertices - 1 && 
            newMST.totalWeight < secondBestWeight) {
            secondBestWeight = newMST.totalWeight;
            secondBest = newMST;
        }
    }
    
    return secondBest;
}

// ==================== HELPER FUNCTIONS ====================

/**
 * Check if graph is connected using MST edges
 */
function isConnected(vertices: number, edges: Edge[]): boolean {
    const result = kruskal(vertices, edges);
    return result.edges.length === vertices - 1;
}

/**
 * Print MST result
 */
function printMST(result: MSTResult, name: string): void {
    console.log(`\n${name}:`);
    console.log("Edges in MST:");
    for (const edge of result.edges) {
        console.log(`  ${edge.src} -- ${edge.dest} (weight: ${edge.weight})`);
    }
    console.log(`Total weight: ${result.totalWeight}`);
}

// ==================== MAIN / DEMO ====================

function main(): void {
    console.log("=== Minimum Spanning Tree Algorithms (TypeScript) ===");
    
    /*
        Example graph:
           2    3
        0----1----2
        |   /\    |
       6|  8  \5  |7
        | /    \  |
        3-------4
            9
    */
    
    const vertices = 5;
    const edges: Edge[] = [
        { src: 0, dest: 1, weight: 2 },
        { src: 0, dest: 3, weight: 6 },
        { src: 1, dest: 2, weight: 3 },
        { src: 1, dest: 3, weight: 8 },
        { src: 1, dest: 4, weight: 5 },
        { src: 2, dest: 4, weight: 7 },
        { src: 3, dest: 4, weight: 9 }
    ];
    
    console.log("\nOriginal Graph Edges:");
    for (const edge of edges) {
        console.log(`  ${edge.src} -- ${edge.dest} (weight: ${edge.weight})`);
    }
    
    // Kruskal's Algorithm
    const kruskalResult = kruskal(vertices, edges);
    printMST(kruskalResult, "Kruskal's Algorithm");
    
    // Prim's Algorithm
    const primResult = primFromEdges(vertices, edges);
    printMST(primResult, "Prim's Algorithm");
    
    // Boruvka's Algorithm
    const boruvkaResult = boruvka(vertices, edges);
    printMST(boruvkaResult, "Boruvka's Algorithm");
    
    // Second-best MST
    console.log("\n--- Second-Best MST ---");
    const secondMST = secondBestMST(vertices, edges);
    if (secondMST) {
        printMST(secondMST, "Second-Best MST");
    } else {
        console.log("Could not find second-best MST");
    }
    
    // Union-Find demo
    console.log("\n--- Union-Find Demo ---");
    const uf = new UnionFind(6);
    console.log("Union(0, 1):", uf.union(0, 1));
    console.log("Union(2, 3):", uf.union(2, 3));
    console.log("Union(1, 3):", uf.union(1, 3));
    console.log("Connected(0, 3):", uf.connected(0, 3));
    console.log("Connected(0, 4):", uf.connected(0, 4));
}

// Export for use as module
export { UnionFind, kruskal, prim, primFromEdges, boruvka, secondBestMST, Edge, MSTResult };

// Run demo
main();
