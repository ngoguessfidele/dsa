/**
 * Graph Implementation in TypeScript
 * 
 * Graph data structure with adjacency list representation.
 */

// ==================== GRAPH CLASS ====================

/**
 * Graph (Adjacency List)
 * 
 * Time Complexities:
 *   - Add Vertex: O(1)
 *   - Add Edge: O(1)
 *   - Remove Edge: O(E)
 *   - BFS/DFS: O(V + E)
 * 
 * Space Complexity: O(V + E)
 * 
 * Strengths:
 *   - Efficient for sparse graphs
 *   - Easy to iterate over neighbors
 * 
 * Weaknesses:
 *   - O(V) to check if edge exists
 */
class Graph {
    private adjacencyList: Map<number, number[]>;
    private isDirected: boolean;
    
    constructor(isDirected: boolean = false) {
        this.adjacencyList = new Map();
        this.isDirected = isDirected;
    }
    
    /**
     * Add a vertex
     * Time Complexity: O(1)
     * 
     * PSEUDOCODE:
     * ADD_VERTEX(vertex):
     *   if vertex NOT in adjacencyList then
     *     adjacencyList[vertex] ← empty list
     *   end if
     */
    addVertex(vertex: number): void {
        if (!this.adjacencyList.has(vertex)) {
            this.adjacencyList.set(vertex, []);
        }
    }
    
    /**
     * Add an edge
     * Time Complexity: O(1)
     * 
     * PSEUDOCODE:
     * ADD_EDGE(v1, v2):
     *   ADD_VERTEX(v1)
     *   ADD_VERTEX(v2)
     *   adjacencyList[v1].append(v2)
     *   if NOT directed then
     *     adjacencyList[v2].append(v1)
     *   end if
     */
    addEdge(v1: number, v2: number): void {
        this.addVertex(v1);
        this.addVertex(v2);
        this.adjacencyList.get(v1)!.push(v2);
        if (!this.isDirected) {
            this.adjacencyList.get(v2)!.push(v1);
        }
    }
    
    /**
     * Remove an edge
     * Time Complexity: O(E)
     */
    removeEdge(v1: number, v2: number): void {
        if (this.adjacencyList.has(v1)) {
            const neighbors = this.adjacencyList.get(v1)!;
            const idx = neighbors.indexOf(v2);
            if (idx !== -1) neighbors.splice(idx, 1);
        }
        
        if (!this.isDirected && this.adjacencyList.has(v2)) {
            const neighbors = this.adjacencyList.get(v2)!;
            const idx = neighbors.indexOf(v1);
            if (idx !== -1) neighbors.splice(idx, 1);
        }
    }
    
    /**
     * Get neighbors of a vertex
     */
    getNeighbors(vertex: number): number[] {
        return this.adjacencyList.get(vertex) || [];
    }
    
    /**
     * Get all vertices
     */
    getVertices(): number[] {
        return Array.from(this.adjacencyList.keys());
    }
    
    /**
     * Get vertex count
     */
    get vertexCount(): number {
        return this.adjacencyList.size;
    }
    
    /**
     * Breadth-First Search
     * Time Complexity: O(V + E)
     * Space Complexity: O(V)
     * 
     * PSEUDOCODE:
     * BFS(start):
     *   visited ← empty set
     *   queue ← [start]
     *   result ← []
     *   
     *   while queue not empty do
     *     vertex ← queue.dequeue()
     *     if vertex NOT in visited then
     *       visited.add(vertex)
     *       result.append(vertex)
     *       for each neighbor of vertex do
     *         if neighbor NOT in visited then
     *           queue.enqueue(neighbor)
     *         end if
     *       end for
     *     end if
     *   end while
     *   
     *   return result
     */
    bfs(start: number): number[] {
        const visited = new Set<number>();
        const queue: number[] = [start];
        const result: number[] = [];
        
        while (queue.length > 0) {
            const vertex = queue.shift()!;
            
            if (!visited.has(vertex)) {
                visited.add(vertex);
                result.push(vertex);
                
                for (const neighbor of this.getNeighbors(vertex)) {
                    if (!visited.has(neighbor)) {
                        queue.push(neighbor);
                    }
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
     * DFS_ITERATIVE(start):
     *   visited ← empty set
     *   stack ← [start]
     *   result ← []
     *   
     *   while stack not empty do
     *     vertex ← stack.pop()
     *     if vertex NOT in visited then
     *       visited.add(vertex)
     *       result.append(vertex)
     *       for each neighbor of vertex (reversed) do
     *         if neighbor NOT in visited then
     *           stack.push(neighbor)
     *         end if
     *       end for
     *     end if
     *   end while
     *   
     *   return result
     */
    dfsIterative(start: number): number[] {
        const visited = new Set<number>();
        const stack: number[] = [start];
        const result: number[] = [];
        
        while (stack.length > 0) {
            const vertex = stack.pop()!;
            
            if (!visited.has(vertex)) {
                visited.add(vertex);
                result.push(vertex);
                
                const neighbors = this.getNeighbors(vertex);
                for (let i = neighbors.length - 1; i >= 0; i--) {
                    if (!visited.has(neighbors[i])) {
                        stack.push(neighbors[i]);
                    }
                }
            }
        }
        
        return result;
    }
    
    /**
     * DFS (Recursive)
     * Time Complexity: O(V + E)
     * 
     * PSEUDOCODE:
     * DFS_RECURSIVE(vertex, visited, result):
     *   visited.add(vertex)
     *   result.append(vertex)
     *   for each neighbor of vertex do
     *     if neighbor NOT in visited then
     *       DFS_RECURSIVE(neighbor, visited, result)
     *     end if
     *   end for
     */
    dfsRecursive(start: number, visited: Set<number> = new Set(), result: number[] = []): number[] {
        visited.add(start);
        result.push(start);
        
        for (const neighbor of this.getNeighbors(start)) {
            if (!visited.has(neighbor)) {
                this.dfsRecursive(neighbor, visited, result);
            }
        }
        
        return result;
    }
    
    /**
     * Find path between two vertices (BFS - shortest path)
     * Time Complexity: O(V + E)
     * 
     * PSEUDOCODE:
     * FIND_PATH(start, end):
     *   visited ← empty set
     *   queue ← [[start]]
     *   
     *   while queue not empty do
     *     path ← queue.dequeue()
     *     vertex ← path.last()
     *     
     *     if vertex = end then
     *       return path
     *     end if
     *     
     *     if vertex NOT in visited then
     *       visited.add(vertex)
     *       for each neighbor of vertex do
     *         if neighbor NOT in visited then
     *           newPath ← path + [neighbor]
     *           queue.enqueue(newPath)
     *         end if
     *       end for
     *     end if
     *   end while
     *   
     *   return null
     */
    findPath(start: number, end: number): number[] | null {
        const visited = new Set<number>();
        const queue: number[][] = [[start]];
        
        while (queue.length > 0) {
            const path = queue.shift()!;
            const vertex = path[path.length - 1];
            
            if (vertex === end) {
                return path;
            }
            
            if (!visited.has(vertex)) {
                visited.add(vertex);
                
                for (const neighbor of this.getNeighbors(vertex)) {
                    if (!visited.has(neighbor)) {
                        queue.push([...path, neighbor]);
                    }
                }
            }
        }
        
        return null;
    }
    
    /**
     * Detect cycle (for undirected graph)
     * Time Complexity: O(V + E)
     * 
     * PSEUDOCODE:
     * HAS_CYCLE_UNDIRECTED():
     *   visited ← empty set
     *   for each vertex in graph do
     *     if vertex NOT in visited then
     *       if DFS_CYCLE(vertex, -1, visited) then
     *         return true
     *       end if
     *     end if
     *   end for
     *   return false
     */
    hasCycle(): boolean {
        if (this.isDirected) {
            return this.hasCycleDirected();
        }
        return this.hasCycleUndirected();
    }
    
    private hasCycleUndirected(): boolean {
        const visited = new Set<number>();
        
        for (const vertex of this.getVertices()) {
            if (!visited.has(vertex)) {
                if (this.dfsCycleUndirected(vertex, -1, visited)) {
                    return true;
                }
            }
        }
        
        return false;
    }
    
    private dfsCycleUndirected(vertex: number, parent: number, visited: Set<number>): boolean {
        visited.add(vertex);
        
        for (const neighbor of this.getNeighbors(vertex)) {
            if (!visited.has(neighbor)) {
                if (this.dfsCycleUndirected(neighbor, vertex, visited)) {
                    return true;
                }
            } else if (neighbor !== parent) {
                return true;
            }
        }
        
        return false;
    }
    
    /**
     * Detect cycle (for directed graph)
     * 
     * PSEUDOCODE:
     * HAS_CYCLE_DIRECTED():
     *   WHITE ← 0, GRAY ← 1, BLACK ← 2
     *   color ← all vertices WHITE
     *   
     *   for each vertex do
     *     if color[vertex] = WHITE then
     *       if DFS_CYCLE_DIRECTED(vertex, color) then
     *         return true
     *       end if
     *     end if
     *   end for
     *   return false
     */
    private hasCycleDirected(): boolean {
        const WHITE = 0, GRAY = 1, BLACK = 2;
        const color = new Map<number, number>();
        
        for (const vertex of this.getVertices()) {
            color.set(vertex, WHITE);
        }
        
        for (const vertex of this.getVertices()) {
            if (color.get(vertex) === WHITE) {
                if (this.dfsCycleDirected(vertex, color, WHITE, GRAY, BLACK)) {
                    return true;
                }
            }
        }
        
        return false;
    }
    
    private dfsCycleDirected(
        vertex: number,
        color: Map<number, number>,
        WHITE: number,
        GRAY: number,
        BLACK: number
    ): boolean {
        color.set(vertex, GRAY);
        
        for (const neighbor of this.getNeighbors(vertex)) {
            if (color.get(neighbor) === GRAY) {
                return true; // Back edge found
            }
            if (color.get(neighbor) === WHITE) {
                if (this.dfsCycleDirected(neighbor, color, WHITE, GRAY, BLACK)) {
                    return true;
                }
            }
        }
        
        color.set(vertex, BLACK);
        return false;
    }
    
    /**
     * Topological Sort (Kahn's Algorithm)
     * Time Complexity: O(V + E)
     * 
     * PSEUDOCODE:
     * TOPOLOGICAL_SORT():
     *   inDegree ← calculate in-degrees
     *   queue ← vertices with inDegree = 0
     *   result ← []
     *   
     *   while queue not empty do
     *     vertex ← queue.dequeue()
     *     result.append(vertex)
     *     for each neighbor of vertex do
     *       inDegree[neighbor] ← inDegree[neighbor] - 1
     *       if inDegree[neighbor] = 0 then
     *         queue.enqueue(neighbor)
     *       end if
     *     end for
     *   end while
     *   
     *   if length(result) ≠ V then
     *     return null // Graph has cycle
     *   end if
     *   return result
     */
    topologicalSort(): number[] | null {
        if (!this.isDirected) {
            return null;
        }
        
        const inDegree = new Map<number, number>();
        
        for (const vertex of this.getVertices()) {
            inDegree.set(vertex, 0);
        }
        
        for (const vertex of this.getVertices()) {
            for (const neighbor of this.getNeighbors(vertex)) {
                inDegree.set(neighbor, (inDegree.get(neighbor) || 0) + 1);
            }
        }
        
        const queue: number[] = [];
        for (const [vertex, degree] of inDegree) {
            if (degree === 0) {
                queue.push(vertex);
            }
        }
        
        const result: number[] = [];
        
        while (queue.length > 0) {
            const vertex = queue.shift()!;
            result.push(vertex);
            
            for (const neighbor of this.getNeighbors(vertex)) {
                inDegree.set(neighbor, inDegree.get(neighbor)! - 1);
                if (inDegree.get(neighbor) === 0) {
                    queue.push(neighbor);
                }
            }
        }
        
        if (result.length !== this.vertexCount) {
            return null; // Graph has cycle
        }
        
        return result;
    }
    
    /**
     * Get connected components (for undirected graph)
     * Time Complexity: O(V + E)
     * 
     * PSEUDOCODE:
     * GET_CONNECTED_COMPONENTS():
     *   visited ← empty set
     *   components ← []
     *   
     *   for each vertex do
     *     if vertex NOT in visited then
     *       component ← DFS(vertex, visited)
     *       components.append(component)
     *     end if
     *   end for
     *   
     *   return components
     */
    getConnectedComponents(): number[][] {
        const visited = new Set<number>();
        const components: number[][] = [];
        
        for (const vertex of this.getVertices()) {
            if (!visited.has(vertex)) {
                const component: number[] = [];
                this.dfsComponent(vertex, visited, component);
                components.push(component);
            }
        }
        
        return components;
    }
    
    private dfsComponent(vertex: number, visited: Set<number>, component: number[]): void {
        visited.add(vertex);
        component.push(vertex);
        
        for (const neighbor of this.getNeighbors(vertex)) {
            if (!visited.has(neighbor)) {
                this.dfsComponent(neighbor, visited, component);
            }
        }
    }
    
    /**
     * Check if graph is bipartite
     * Time Complexity: O(V + E)
     * 
     * PSEUDOCODE:
     * IS_BIPARTITE():
     *   color ← empty map
     *   for each vertex do
     *     if vertex NOT in color then
     *       if NOT BFS_BIPARTITE(vertex, color) then
     *         return false
     *       end if
     *     end if
     *   end for
     *   return true
     */
    isBipartite(): boolean {
        const color = new Map<number, number>();
        
        for (const vertex of this.getVertices()) {
            if (!color.has(vertex)) {
                if (!this.bfsBipartite(vertex, color)) {
                    return false;
                }
            }
        }
        
        return true;
    }
    
    private bfsBipartite(start: number, color: Map<number, number>): boolean {
        const queue: number[] = [start];
        color.set(start, 0);
        
        while (queue.length > 0) {
            const vertex = queue.shift()!;
            
            for (const neighbor of this.getNeighbors(vertex)) {
                if (!color.has(neighbor)) {
                    color.set(neighbor, 1 - color.get(vertex)!);
                    queue.push(neighbor);
                } else if (color.get(neighbor) === color.get(vertex)) {
                    return false;
                }
            }
        }
        
        return true;
    }
    
    /**
     * Print the graph
     */
    print(): void {
        for (const [vertex, neighbors] of this.adjacencyList) {
            console.log(`${vertex} -> [${neighbors.join(", ")}]`);
        }
    }
}

// ==================== MAIN / DEMO ====================

function main(): void {
    console.log("=== Graph Demo (TypeScript) ===\n");
    
    // Undirected graph
    console.log("--- Undirected Graph ---");
    const undirected = new Graph(false);
    undirected.addEdge(0, 1);
    undirected.addEdge(0, 2);
    undirected.addEdge(1, 2);
    undirected.addEdge(2, 3);
    undirected.addEdge(3, 4);
    
    console.log("Graph:");
    undirected.print();
    
    console.log("\nBFS from 0:", undirected.bfs(0));
    console.log("DFS (iterative) from 0:", undirected.dfsIterative(0));
    console.log("DFS (recursive) from 0:", undirected.dfsRecursive(0));
    console.log("Path from 0 to 4:", undirected.findPath(0, 4));
    console.log("Has cycle:", undirected.hasCycle());
    console.log("Is bipartite:", undirected.isBipartite());
    console.log("Connected components:", undirected.getConnectedComponents());
    
    // Directed graph
    console.log("\n--- Directed Graph ---");
    const directed = new Graph(true);
    directed.addEdge(5, 2);
    directed.addEdge(5, 0);
    directed.addEdge(4, 0);
    directed.addEdge(4, 1);
    directed.addEdge(2, 3);
    directed.addEdge(3, 1);
    
    console.log("Graph:");
    directed.print();
    
    console.log("\nBFS from 5:", directed.bfs(5));
    console.log("DFS from 5:", directed.dfsIterative(5));
    console.log("Has cycle:", directed.hasCycle());
    console.log("Topological sort:", directed.topologicalSort());
    
    // Disconnected graph
    console.log("\n--- Disconnected Graph ---");
    const disconnected = new Graph(false);
    disconnected.addEdge(0, 1);
    disconnected.addEdge(0, 2);
    disconnected.addEdge(3, 4);
    disconnected.addEdge(5, 6);
    disconnected.addEdge(5, 7);
    
    console.log("Graph:");
    disconnected.print();
    console.log("\nConnected components:", disconnected.getConnectedComponents());
    
    // Graph with cycle
    console.log("\n--- Cycle Detection ---");
    const cyclic = new Graph(true);
    cyclic.addEdge(0, 1);
    cyclic.addEdge(1, 2);
    cyclic.addEdge(2, 0);
    
    console.log("Directed cyclic graph - Has cycle:", cyclic.hasCycle());
}

// Export for use as module
export { Graph };

// Run demo
main();
