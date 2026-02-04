/**
 * Graph Implementation in JavaScript
 * 
 * This file contains implementations of graph data structure
 * with adjacency list representation and common graph algorithms.
 */

// ==================== GRAPH CLASS ====================

/**
 * Graph using Adjacency List
 * 
 * Strengths:
 *   - Space efficient for sparse graphs O(V + E)
 *   - Efficient iteration over neighbors
 *   - Fast edge insertion
 *   - Good for most real-world graphs
 * 
 * Weaknesses:
 *   - O(V) to check if edge exists
 *   - Slower for dense graphs than adjacency matrix
 *   - Extra memory for edge list structure
 */
class Graph {
    constructor(isDirected = false) {
        this.adjacencyList = new Map();
        this.isDirected = isDirected;
    }

    // ==================== BASIC OPERATIONS ====================

    /**
     * Add a vertex
     * Time Complexity: O(1)
     */
    addVertex(vertex) {
        if (!this.adjacencyList.has(vertex)) {
            this.adjacencyList.set(vertex, []);
        }
    }

    /**
     * Add an edge
     * Time Complexity: O(1)
     * 
     * PSEUDOCODE:
     * ADD_EDGE(u, v, weight):
     *   ADD_VERTEX(u)
     *   ADD_VERTEX(v)
     *   adjacencyList[u].append({vertex: v, weight: weight})
     *   if not directed then
     *     adjacencyList[v].append({vertex: u, weight: weight})
     *   end if
     */
    addEdge(u, v, weight = 1) {
        this.addVertex(u);
        this.addVertex(v);
        
        this.adjacencyList.get(u).push({ vertex: v, weight });
        
        if (!this.isDirected) {
            this.adjacencyList.get(v).push({ vertex: u, weight });
        }
    }

    /**
     * Remove an edge
     * Time Complexity: O(E)
     */
    removeEdge(u, v) {
        if (this.adjacencyList.has(u)) {
            this.adjacencyList.set(
                u,
                this.adjacencyList.get(u).filter(edge => edge.vertex !== v)
            );
        }
        
        if (!this.isDirected && this.adjacencyList.has(v)) {
            this.adjacencyList.set(
                v,
                this.adjacencyList.get(v).filter(edge => edge.vertex !== u)
            );
        }
    }

    /**
     * Remove a vertex
     * Time Complexity: O(V + E)
     */
    removeVertex(vertex) {
        if (!this.adjacencyList.has(vertex)) {
            return;
        }
        
        // Remove all edges to this vertex
        for (const [v, edges] of this.adjacencyList) {
            this.adjacencyList.set(
                v,
                edges.filter(edge => edge.vertex !== vertex)
            );
        }
        
        // Remove the vertex
        this.adjacencyList.delete(vertex);
    }

    /**
     * Check if edge exists
     * Time Complexity: O(E)
     */
    hasEdge(u, v) {
        if (!this.adjacencyList.has(u)) {
            return false;
        }
        return this.adjacencyList.get(u).some(edge => edge.vertex === v);
    }

    /**
     * Get neighbors of a vertex
     * Time Complexity: O(1)
     */
    getNeighbors(vertex) {
        return this.adjacencyList.get(vertex) || [];
    }

    /**
     * Get number of vertices
     */
    getVertexCount() {
        return this.adjacencyList.size;
    }

    /**
     * Get number of edges
     */
    getEdgeCount() {
        let count = 0;
        for (const edges of this.adjacencyList.values()) {
            count += edges.length;
        }
        return this.isDirected ? count : count / 2;
    }

    /**
     * Get all vertices
     */
    getVertices() {
        return [...this.adjacencyList.keys()];
    }

    // ==================== GRAPH TRAVERSALS ====================

    /**
     * Breadth-First Search
     * Time Complexity: O(V + E)
     * Space Complexity: O(V)
     * 
     * PSEUDOCODE:
     * BFS(start):
     *   visited ← empty set
     *   queue ← empty queue
     *   result ← empty list
     *   
     *   queue.enqueue(start)
     *   visited.add(start)
     *   
     *   while queue is not empty do
     *     vertex ← queue.dequeue()
     *     result.append(vertex)
     *     
     *     for each neighbor of vertex do
     *       if neighbor not in visited then
     *         visited.add(neighbor)
     *         queue.enqueue(neighbor)
     *       end if
     *     end for
     *   end while
     *   
     *   return result
     */
    bfs(start) {
        const visited = new Set();
        const queue = [start];
        const result = [];
        
        visited.add(start);
        
        while (queue.length > 0) {
            const vertex = queue.shift();
            result.push(vertex);
            
            for (const edge of this.getNeighbors(vertex)) {
                if (!visited.has(edge.vertex)) {
                    visited.add(edge.vertex);
                    queue.push(edge.vertex);
                }
            }
        }
        
        return result;
    }

    /**
     * Depth-First Search (Iterative)
     * Time Complexity: O(V + E)
     * Space Complexity: O(V)
     * 
     * PSEUDOCODE:
     * DFS(start):
     *   visited ← empty set
     *   stack ← empty stack
     *   result ← empty list
     *   
     *   stack.push(start)
     *   
     *   while stack is not empty do
     *     vertex ← stack.pop()
     *     
     *     if vertex not in visited then
     *       visited.add(vertex)
     *       result.append(vertex)
     *       
     *       for each neighbor of vertex do
     *         if neighbor not in visited then
     *           stack.push(neighbor)
     *         end if
     *       end for
     *     end if
     *   end while
     *   
     *   return result
     */
    dfs(start) {
        const visited = new Set();
        const stack = [start];
        const result = [];
        
        while (stack.length > 0) {
            const vertex = stack.pop();
            
            if (!visited.has(vertex)) {
                visited.add(vertex);
                result.push(vertex);
                
                for (const edge of this.getNeighbors(vertex)) {
                    if (!visited.has(edge.vertex)) {
                        stack.push(edge.vertex);
                    }
                }
            }
        }
        
        return result;
    }

    /**
     * DFS Recursive
     * Time Complexity: O(V + E)
     * Space Complexity: O(V)
     */
    dfsRecursive(start, visited = new Set(), result = []) {
        visited.add(start);
        result.push(start);
        
        for (const edge of this.getNeighbors(start)) {
            if (!visited.has(edge.vertex)) {
                this.dfsRecursive(edge.vertex, visited, result);
            }
        }
        
        return result;
    }

    // ==================== PATH FINDING ====================

    /**
     * Find path between two vertices using BFS
     * Time Complexity: O(V + E)
     * Space Complexity: O(V)
     */
    findPath(start, end) {
        if (start === end) {
            return [start];
        }
        
        const visited = new Set();
        const queue = [[start]];
        
        visited.add(start);
        
        while (queue.length > 0) {
            const path = queue.shift();
            const vertex = path[path.length - 1];
            
            for (const edge of this.getNeighbors(vertex)) {
                if (!visited.has(edge.vertex)) {
                    const newPath = [...path, edge.vertex];
                    
                    if (edge.vertex === end) {
                        return newPath;
                    }
                    
                    visited.add(edge.vertex);
                    queue.push(newPath);
                }
            }
        }
        
        return null; // No path found
    }

    /**
     * Check if path exists between two vertices
     */
    hasPath(start, end) {
        return this.findPath(start, end) !== null;
    }

    // ==================== CYCLE DETECTION ====================

    /**
     * Detect cycle in graph
     * Time Complexity: O(V + E)
     * Space Complexity: O(V)
     * 
     * PSEUDOCODE:
     * HAS_CYCLE_DIRECTED():
     *   white ← all vertices (unvisited)
     *   gray ← empty set (currently visiting)
     *   black ← empty set (visited)
     *   
     *   for each vertex v in white do
     *     if DFS_CYCLE(v) then return true
     *   end for
     *   return false
     */
    hasCycle() {
        if (this.isDirected) {
            return this._hasCycleDirected();
        } else {
            return this._hasCycleUndirected();
        }
    }

    _hasCycleDirected() {
        const white = new Set(this.getVertices()); // Unvisited
        const gray = new Set(); // Currently visiting
        const black = new Set(); // Visited
        
        const dfs = (vertex) => {
            white.delete(vertex);
            gray.add(vertex);
            
            for (const edge of this.getNeighbors(vertex)) {
                if (black.has(edge.vertex)) {
                    continue;
                }
                if (gray.has(edge.vertex)) {
                    return true; // Back edge found
                }
                if (dfs(edge.vertex)) {
                    return true;
                }
            }
            
            gray.delete(vertex);
            black.add(vertex);
            return false;
        };
        
        for (const vertex of this.getVertices()) {
            if (white.has(vertex)) {
                if (dfs(vertex)) {
                    return true;
                }
            }
        }
        
        return false;
    }

    _hasCycleUndirected() {
        const visited = new Set();
        
        const dfs = (vertex, parent) => {
            visited.add(vertex);
            
            for (const edge of this.getNeighbors(vertex)) {
                if (!visited.has(edge.vertex)) {
                    if (dfs(edge.vertex, vertex)) {
                        return true;
                    }
                } else if (edge.vertex !== parent) {
                    return true; // Back edge found
                }
            }
            
            return false;
        };
        
        for (const vertex of this.getVertices()) {
            if (!visited.has(vertex)) {
                if (dfs(vertex, null)) {
                    return true;
                }
            }
        }
        
        return false;
    }

    // ==================== TOPOLOGICAL SORT ====================

    /**
     * Topological Sort (Kahn's Algorithm)
     * Time Complexity: O(V + E)
     * Space Complexity: O(V)
     * 
     * PSEUDOCODE:
     * TOPOLOGICAL_SORT():
     *   inDegree ← compute in-degree for all vertices
     *   queue ← vertices with in-degree 0
     *   result ← empty list
     *   
     *   while queue is not empty do
     *     vertex ← queue.dequeue()
     *     result.append(vertex)
     *     
     *     for each neighbor of vertex do
     *       inDegree[neighbor]--
     *       if inDegree[neighbor] = 0 then
     *         queue.enqueue(neighbor)
     *       end if
     *     end for
     *   end while
     *   
     *   if length(result) ≠ V then return null // Cycle detected
     *   return result
     */
    topologicalSort() {
        if (!this.isDirected) {
            throw new Error("Topological sort requires a directed graph");
        }
        
        // Calculate in-degree
        const inDegree = new Map();
        for (const vertex of this.getVertices()) {
            inDegree.set(vertex, 0);
        }
        
        for (const [vertex, edges] of this.adjacencyList) {
            for (const edge of edges) {
                inDegree.set(edge.vertex, inDegree.get(edge.vertex) + 1);
            }
        }
        
        // Initialize queue with vertices having in-degree 0
        const queue = [];
        for (const [vertex, degree] of inDegree) {
            if (degree === 0) {
                queue.push(vertex);
            }
        }
        
        const result = [];
        
        while (queue.length > 0) {
            const vertex = queue.shift();
            result.push(vertex);
            
            for (const edge of this.getNeighbors(vertex)) {
                inDegree.set(edge.vertex, inDegree.get(edge.vertex) - 1);
                if (inDegree.get(edge.vertex) === 0) {
                    queue.push(edge.vertex);
                }
            }
        }
        
        // Check for cycle
        if (result.length !== this.getVertexCount()) {
            return null; // Cycle detected
        }
        
        return result;
    }

    // ==================== CONNECTED COMPONENTS ====================

    /**
     * Find connected components (undirected graph)
     * Time Complexity: O(V + E)
     * Space Complexity: O(V)
     */
    getConnectedComponents() {
        if (this.isDirected) {
            throw new Error("Use getSCCs for directed graphs");
        }
        
        const visited = new Set();
        const components = [];
        
        for (const vertex of this.getVertices()) {
            if (!visited.has(vertex)) {
                const component = [];
                this._dfsComponent(vertex, visited, component);
                components.push(component);
            }
        }
        
        return components;
    }

    _dfsComponent(vertex, visited, component) {
        visited.add(vertex);
        component.push(vertex);
        
        for (const edge of this.getNeighbors(vertex)) {
            if (!visited.has(edge.vertex)) {
                this._dfsComponent(edge.vertex, visited, component);
            }
        }
    }

    /**
     * Check if graph is connected
     */
    isConnected() {
        if (this.getVertexCount() === 0) {
            return true;
        }
        
        const start = this.getVertices()[0];
        const visited = this.bfs(start);
        
        return visited.length === this.getVertexCount();
    }

    // ==================== UTILITY ====================

    /**
     * Print graph
     */
    print() {
        for (const [vertex, edges] of this.adjacencyList) {
            const neighbors = edges.map(e => 
                e.weight !== 1 ? `${e.vertex}(${e.weight})` : `${e.vertex}`
            ).join(", ");
            console.log(`${vertex} -> [${neighbors}]`);
        }
    }

    /**
     * Get degree of vertex
     */
    getDegree(vertex) {
        return this.getNeighbors(vertex).length;
    }

    /**
     * Check if graph is bipartite
     * Time Complexity: O(V + E)
     */
    isBipartite() {
        const color = new Map();
        
        for (const start of this.getVertices()) {
            if (color.has(start)) {
                continue;
            }
            
            const queue = [start];
            color.set(start, 0);
            
            while (queue.length > 0) {
                const vertex = queue.shift();
                
                for (const edge of this.getNeighbors(vertex)) {
                    if (!color.has(edge.vertex)) {
                        color.set(edge.vertex, 1 - color.get(vertex));
                        queue.push(edge.vertex);
                    } else if (color.get(edge.vertex) === color.get(vertex)) {
                        return false;
                    }
                }
            }
        }
        
        return true;
    }
}

// ==================== MAIN / DEMO ====================

function main() {
    console.log("=== Graph Demo ===\n");
    
    // Undirected Graph
    console.log("--- Undirected Graph ---");
    const undirectedGraph = new Graph(false);
    
    undirectedGraph.addEdge("A", "B");
    undirectedGraph.addEdge("A", "C");
    undirectedGraph.addEdge("B", "D");
    undirectedGraph.addEdge("C", "D");
    undirectedGraph.addEdge("D", "E");
    
    console.log("Graph structure:");
    undirectedGraph.print();
    
    console.log(`\nVertices: ${undirectedGraph.getVertices().join(", ")}`);
    console.log(`Edges: ${undirectedGraph.getEdgeCount()}`);
    console.log(`Is connected: ${undirectedGraph.isConnected()}`);
    console.log(`Has cycle: ${undirectedGraph.hasCycle()}`);
    console.log(`Is bipartite: ${undirectedGraph.isBipartite()}`);
    
    console.log(`\nBFS from A: ${undirectedGraph.bfs("A").join(" -> ")}`);
    console.log(`DFS from A: ${undirectedGraph.dfs("A").join(" -> ")}`);
    
    const path = undirectedGraph.findPath("A", "E");
    console.log(`Path from A to E: ${path ? path.join(" -> ") : "No path"}`);
    
    // Directed Graph
    console.log("\n--- Directed Graph ---");
    const directedGraph = new Graph(true);
    
    directedGraph.addEdge("A", "B");
    directedGraph.addEdge("A", "C");
    directedGraph.addEdge("B", "D");
    directedGraph.addEdge("C", "D");
    directedGraph.addEdge("D", "E");
    
    console.log("Graph structure:");
    directedGraph.print();
    
    console.log(`\nHas cycle: ${directedGraph.hasCycle()}`);
    console.log(`Topological sort: ${directedGraph.topologicalSort().join(" -> ")}`);
    
    // Weighted Graph
    console.log("\n--- Weighted Graph ---");
    const weightedGraph = new Graph(false);
    
    weightedGraph.addEdge("A", "B", 4);
    weightedGraph.addEdge("A", "C", 2);
    weightedGraph.addEdge("B", "C", 1);
    weightedGraph.addEdge("B", "D", 5);
    weightedGraph.addEdge("C", "D", 8);
    
    console.log("Graph structure:");
    weightedGraph.print();
    
    // Connected Components
    console.log("\n--- Connected Components ---");
    const disconnectedGraph = new Graph(false);
    
    disconnectedGraph.addEdge(1, 2);
    disconnectedGraph.addEdge(2, 3);
    disconnectedGraph.addEdge(4, 5);
    disconnectedGraph.addEdge(6, 7);
    disconnectedGraph.addEdge(7, 8);
    
    console.log("Graph structure:");
    disconnectedGraph.print();
    
    const components = disconnectedGraph.getConnectedComponents();
    console.log(`\nNumber of components: ${components.length}`);
    components.forEach((comp, i) => {
        console.log(`  Component ${i + 1}: ${comp.join(", ")}`);
    });
}

// Export for use as module
module.exports = {
    Graph
};

// Run demo if this is the main module
if (require.main === module) {
    main();
}
