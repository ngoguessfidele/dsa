/**
 * Minimum Spanning Tree Algorithms in JavaScript
 * 
 * This file contains implementations of Kruskal's and Prim's algorithms
 * for finding the Minimum Spanning Tree of a weighted graph.
 */

// ==================== UNION-FIND (DISJOINT SET) ====================

/**
 * Union-Find data structure with path compression and union by rank
 * 
 * Time Complexity: Nearly O(1) amortized for both operations
 * Space Complexity: O(n)
 */
class UnionFind {
    constructor(n) {
        this.parent = new Array(n);
        this.rank = new Array(n);
        
        for (let i = 0; i < n; i++) {
            this.parent[i] = i;
            this.rank[i] = 0;
        }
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
    find(x) {
        if (this.parent[x] !== x) {
            this.parent[x] = this.find(this.parent[x]); // Path compression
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
     *   if rootX = rootY then return false
     *   if rank[rootX] < rank[rootY] then
     *     parent[rootX] ← rootY
     *   else if rank[rootX] > rank[rootY] then
     *     parent[rootY] ← rootX
     *   else
     *     parent[rootY] ← rootX
     *     rank[rootX]++
     *   end if
     *   return true
     */
    union(x, y) {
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
    connected(x, y) {
        return this.find(x) === this.find(y);
    }
}

// ==================== KRUSKAL'S ALGORITHM ====================

/**
 * Kruskal's Algorithm for MST
 * 
 * Time Complexity: O(E log E) or O(E log V)
 * Space Complexity: O(V)
 * 
 * Strengths:
 *   - Simple to implement
 *   - Works well for sparse graphs
 *   - Naturally handles disconnected graphs
 *   - Edge-centric approach
 * 
 * Weaknesses:
 *   - Requires sorting all edges
 *   - Needs Union-Find structure
 *   - Less efficient for dense graphs
 * 
 * PSEUDOCODE:
 * KRUSKAL(vertices, edges):
 *   Sort edges by weight in ascending order
 *   mst ← empty list
 *   uf ← new UnionFind(V)
 *   totalWeight ← 0
 *   
 *   for each edge (u, v, weight) in sorted edges do
 *     if FIND(u) ≠ FIND(v) then
 *       mst.append(edge)
 *       UNION(u, v)
 *       totalWeight ← totalWeight + weight
 *       if |mst| = V - 1 then break
 *     end if
 *   end for
 *   
 *   return (mst, totalWeight)
 */
function kruskal(vertices, edges) {
    // Create vertex to index mapping
    const vertexToIndex = new Map();
    vertices.forEach((v, i) => vertexToIndex.set(v, i));
    
    // Sort edges by weight
    const sortedEdges = [...edges].sort((a, b) => a.weight - b.weight);
    
    const uf = new UnionFind(vertices.length);
    const mst = [];
    let totalWeight = 0;
    
    for (const edge of sortedEdges) {
        const u = vertexToIndex.get(edge.u);
        const v = vertexToIndex.get(edge.v);
        
        if (uf.union(u, v)) {
            mst.push(edge);
            totalWeight += edge.weight;
            
            if (mst.length === vertices.length - 1) {
                break;
            }
        }
    }
    
    return { mst, totalWeight };
}

// ==================== PRIM'S ALGORITHM ====================

/**
 * Priority Queue for Prim's algorithm
 */
class MinPriorityQueue {
    constructor() {
        this.heap = [];
    }

    enqueue(vertex, priority) {
        this.heap.push({ vertex, priority });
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
            if (this.heap[parentIndex].priority <= this.heap[index].priority) {
                break;
            }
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

/**
 * Prim's Algorithm for MST
 * 
 * Time Complexity: O(E log V) with binary heap
 * Space Complexity: O(V)
 * 
 * Strengths:
 *   - Better for dense graphs
 *   - Can start from any vertex
 *   - Naturally builds tree from one vertex
 *   - Good with adjacency matrix
 * 
 * Weaknesses:
 *   - More complex with priority queue
 *   - Not as intuitive as Kruskal's
 *   - Needs graph connectivity
 * 
 * PSEUDOCODE:
 * PRIM(graph, start):
 *   mst ← empty list
 *   visited ← empty set
 *   pq ← new PriorityQueue
 *   totalWeight ← 0
 *   
 *   pq.enqueue((start, 0, null))
 *   
 *   while pq is not empty AND |mst| < V - 1 do
 *     (vertex, weight, parent) ← pq.dequeue()
 *     
 *     if vertex in visited then continue
 *     visited.add(vertex)
 *     
 *     if parent ≠ null then
 *       mst.append((parent, vertex, weight))
 *       totalWeight ← totalWeight + weight
 *     end if
 *     
 *     for each neighbor of vertex do
 *       if neighbor not in visited then
 *         pq.enqueue((neighbor, edge.weight, vertex))
 *       end if
 *     end for
 *   end while
 *   
 *   return (mst, totalWeight)
 */
function prim(adjacencyList, start) {
    const mst = [];
    const visited = new Set();
    const pq = new MinPriorityQueue();
    let totalWeight = 0;
    
    // { vertex, weight, parent }
    pq.enqueue({ vertex: start, parent: null }, 0);
    
    while (!pq.isEmpty()) {
        const { vertex: current, priority: weight } = pq.dequeue();
        const parent = current.parent;
        const vertex = current.vertex;
        
        if (visited.has(vertex)) {
            continue;
        }
        
        visited.add(vertex);
        
        if (parent !== null) {
            mst.push({ u: parent, v: vertex, weight });
            totalWeight += weight;
        }
        
        for (const edge of (adjacencyList.get(vertex) || [])) {
            if (!visited.has(edge.vertex)) {
                pq.enqueue({ vertex: edge.vertex, parent: vertex }, edge.weight);
            }
        }
    }
    
    return { mst, totalWeight };
}

/**
 * Prim's Algorithm (Simple version without priority queue)
 * Time Complexity: O(V^2)
 * Good for dense graphs or when priority queue overhead is not desired
 */
function primSimple(adjacencyList) {
    const vertices = [...adjacencyList.keys()];
    const n = vertices.length;
    
    if (n === 0) return { mst: [], totalWeight: 0 };
    
    const vertexToIndex = new Map();
    vertices.forEach((v, i) => vertexToIndex.set(v, i));
    
    const inMST = new Array(n).fill(false);
    const key = new Array(n).fill(Infinity);
    const parent = new Array(n).fill(-1);
    
    key[0] = 0;
    
    const mst = [];
    let totalWeight = 0;
    
    for (let count = 0; count < n; count++) {
        // Find minimum key vertex not in MST
        let minKey = Infinity;
        let u = -1;
        
        for (let v = 0; v < n; v++) {
            if (!inMST[v] && key[v] < minKey) {
                minKey = key[v];
                u = v;
            }
        }
        
        if (u === -1) break;
        
        inMST[u] = true;
        
        if (parent[u] !== -1) {
            mst.push({
                u: vertices[parent[u]],
                v: vertices[u],
                weight: key[u]
            });
            totalWeight += key[u];
        }
        
        // Update key values of adjacent vertices
        for (const edge of (adjacencyList.get(vertices[u]) || [])) {
            const v = vertexToIndex.get(edge.vertex);
            if (!inMST[v] && edge.weight < key[v]) {
                parent[v] = u;
                key[v] = edge.weight;
            }
        }
    }
    
    return { mst, totalWeight };
}

// ==================== BORUVKA'S ALGORITHM ====================

/**
 * Boruvka's Algorithm for MST
 * 
 * Time Complexity: O(E log V)
 * Space Complexity: O(V)
 * 
 * Strengths:
 *   - Parallelizable
 *   - Good for distributed computing
 *   - Efficient for certain graph types
 * 
 * PSEUDOCODE:
 * BORUVKA(vertices, edges):
 *   components ← V
 *   uf ← new UnionFind(V)
 *   mst ← empty list
 *   totalWeight ← 0
 *   
 *   while components > 1 do
 *     cheapest ← array of size V, all null
 *     
 *     for each edge (u, v, weight) in edges do
 *       setU ← FIND(u)
 *       setV ← FIND(v)
 *       if setU ≠ setV then
 *         if cheapest[setU] = null OR weight < cheapest[setU].weight then
 *           cheapest[setU] ← edge
 *         end if
 *         if cheapest[setV] = null OR weight < cheapest[setV].weight then
 *           cheapest[setV] ← edge
 *         end if
 *       end if
 *     end for
 *     
 *     for each component c do
 *       if cheapest[c] ≠ null then
 *         (u, v, weight) ← cheapest[c]
 *         if UNION(u, v) then
 *           mst.append(edge)
 *           totalWeight ← totalWeight + weight
 *           components--
 *         end if
 *       end if
 *     end for
 *   end while
 *   
 *   return (mst, totalWeight)
 */
function boruvka(vertices, edges) {
    const vertexToIndex = new Map();
    vertices.forEach((v, i) => vertexToIndex.set(v, i));
    
    const n = vertices.length;
    const uf = new UnionFind(n);
    const mst = [];
    let totalWeight = 0;
    let components = n;
    
    while (components > 1) {
        const cheapest = new Array(n).fill(null);
        
        // Find cheapest edge for each component
        for (const edge of edges) {
            const u = vertexToIndex.get(edge.u);
            const v = vertexToIndex.get(edge.v);
            
            const setU = uf.find(u);
            const setV = uf.find(v);
            
            if (setU !== setV) {
                if (cheapest[setU] === null || edge.weight < cheapest[setU].weight) {
                    cheapest[setU] = edge;
                }
                if (cheapest[setV] === null || edge.weight < cheapest[setV].weight) {
                    cheapest[setV] = edge;
                }
            }
        }
        
        // Add cheapest edges to MST
        for (let i = 0; i < n; i++) {
            if (cheapest[i] !== null) {
                const u = vertexToIndex.get(cheapest[i].u);
                const v = vertexToIndex.get(cheapest[i].v);
                
                if (uf.union(u, v)) {
                    mst.push(cheapest[i]);
                    totalWeight += cheapest[i].weight;
                    components--;
                }
            }
        }
    }
    
    return { mst, totalWeight };
}

// ==================== MAIN / DEMO ====================

function main() {
    console.log("=== Minimum Spanning Tree Algorithms Demo ===\n");
    
    // Define graph
    const vertices = ["A", "B", "C", "D", "E", "F"];
    const edges = [
        { u: "A", v: "B", weight: 4 },
        { u: "A", v: "F", weight: 2 },
        { u: "B", v: "C", weight: 6 },
        { u: "B", v: "F", weight: 5 },
        { u: "C", v: "D", weight: 3 },
        { u: "C", v: "F", weight: 1 },
        { u: "D", v: "E", weight: 2 },
        { u: "E", v: "F", weight: 4 }
    ];
    
    console.log("Graph:");
    console.log(`Vertices: ${vertices.join(", ")}`);
    console.log("Edges:");
    edges.forEach(e => console.log(`  ${e.u} -- ${e.v}: ${e.weight}`));
    
    // Kruskal's Algorithm
    console.log("\n--- Kruskal's Algorithm ---");
    const kruskalResult = kruskal(vertices, edges);
    console.log("MST Edges:");
    kruskalResult.mst.forEach(e => console.log(`  ${e.u} -- ${e.v}: ${e.weight}`));
    console.log(`Total Weight: ${kruskalResult.totalWeight}`);
    
    // Prim's Algorithm
    console.log("\n--- Prim's Algorithm ---");
    
    // Build adjacency list
    const adjacencyList = new Map();
    vertices.forEach(v => adjacencyList.set(v, []));
    
    for (const edge of edges) {
        adjacencyList.get(edge.u).push({ vertex: edge.v, weight: edge.weight });
        adjacencyList.get(edge.v).push({ vertex: edge.u, weight: edge.weight });
    }
    
    const primResult = primSimple(adjacencyList);
    console.log("MST Edges:");
    primResult.mst.forEach(e => console.log(`  ${e.u} -- ${e.v}: ${e.weight}`));
    console.log(`Total Weight: ${primResult.totalWeight}`);
    
    // Boruvka's Algorithm
    console.log("\n--- Boruvka's Algorithm ---");
    const boruvkaResult = boruvka(vertices, edges);
    console.log("MST Edges:");
    boruvkaResult.mst.forEach(e => console.log(`  ${e.u} -- ${e.v}: ${e.weight}`));
    console.log(`Total Weight: ${boruvkaResult.totalWeight}`);
}

// Export for use as module
module.exports = {
    UnionFind,
    kruskal,
    prim,
    primSimple,
    boruvka
};

// Run demo if this is the main module
if (require.main === module) {
    main();
}
