#include <stdio.h>
#include <stdlib.h>
#include <limits.h>
#include <stdbool.h>

/*
 * This file contains shortest path algorithms:
 * 1. Dijkstra's Algorithm - Single source, non-negative weights
 * 2. Bellman-Ford Algorithm - Single source, handles negative weights
 * 3. Floyd-Warshall Algorithm - All pairs shortest paths
 */

#define MAX_VERTICES 100
#define INF INT_MAX

// Edge structure for Bellman-Ford
typedef struct Edge {
    int src, dest, weight;
} Edge;

// ==================== DIJKSTRA'S ALGORITHM ====================

/*
 * Dijkstra's Algorithm
 * Time Complexity: O(V^2) with adjacency matrix, O((V+E) log V) with min-heap
 * Space Complexity: O(V)
 * 
 * Strengths:
 *   - Efficient for sparse graphs with priority queue
 *   - Optimal for single-source shortest paths
 *   - Greedy approach is intuitive
 *   - Works well with non-negative weights
 * 
 * Weaknesses:
 *   - Does NOT work with negative edge weights
 *   - O(V^2) with adjacency matrix (can be improved with heap)
 *   - Requires all edges to be non-negative
 */

int minDistance(int dist[], bool visited[], int V) {
    int min = INF, minIndex = -1;
    
    for (int v = 0; v < V; v++) {
        if (!visited[v] && dist[v] < min) {
            min = dist[v];
            minIndex = v;
        }
    }
    return minIndex;
}

void printPath(int parent[], int j) {
    if (parent[j] == -1) {
        printf("%d", j);
        return;
    }
    printPath(parent, parent[j]);
    printf(" -> %d", j);
}

/*
 * PSEUDOCODE: Dijkstra's Algorithm - O(V²) or O((V+E) log V)
 * -----------------------------------------------------------
 * DIJKSTRA(graph, V, src):
 *   dist ← array[V] initialized to ∞
 *   visited ← array[V] initialized to FALSE
 *   parent ← array[V] initialized to -1
 *   dist[src] ← 0
 *   
 *   for count ← 0 to V-2 do
 *     u ← vertex with minimum dist[] among unvisited
 *     if u = -1 then break
 *     visited[u] ← TRUE
 *     
 *     for each vertex v do
 *       if NOT visited[v] AND graph[u][v] > 0 AND
 *          dist[u] + graph[u][v] < dist[v] then
 *         dist[v] ← dist[u] + graph[u][v]
 *         parent[v] ← u
 *       end if
 *     end for
 *   end for
 */
void dijkstra(int graph[MAX_VERTICES][MAX_VERTICES], int V, int src) {
    int dist[MAX_VERTICES];
    bool visited[MAX_VERTICES];
    int parent[MAX_VERTICES];
    
    for (int i = 0; i < V; i++) {
        dist[i] = INF;
        visited[i] = false;
        parent[i] = -1;
    }
    
    dist[src] = 0;
    
    for (int count = 0; count < V - 1; count++) {
        int u = minDistance(dist, visited, V);
        if (u == -1) break;
        
        visited[u] = true;
        
        for (int v = 0; v < V; v++) {
            if (!visited[v] && graph[u][v] && dist[u] != INF &&
                dist[u] + graph[u][v] < dist[v]) {
                dist[v] = dist[u] + graph[u][v];
                parent[v] = u;
            }
        }
    }
    
    printf("Dijkstra's Shortest Paths from vertex %d:\n", src);
    printf("Vertex\tDistance\tPath\n");
    for (int i = 0; i < V; i++) {
        printf("%d\t%d\t\t", i, dist[i] == INF ? -1 : dist[i]);
        if (dist[i] != INF) {
            printPath(parent, i);
        } else {
            printf("No path");
        }
        printf("\n");
    }
}

// ==================== BELLMAN-FORD ALGORITHM ====================

/*
 * Bellman-Ford Algorithm
 * Time Complexity: O(V * E)
 * Space Complexity: O(V)
 * 
 * Strengths:
 *   - Handles negative edge weights
 *   - Detects negative weight cycles
 *   - Simpler implementation than Dijkstra with heap
 *   - Works with any edge weights
 *   - Can be distributed (used in distance-vector routing)
 * 
 * Weaknesses:
 *   - Slower than Dijkstra O(VE) vs O((V+E)logV)
 *   - Not efficient for dense graphs
 *   - Processes all edges V-1 times
 */

/*
 * PSEUDOCODE: Bellman-Ford Algorithm - O(V * E)
 * ----------------------------------------------
 * BELLMAN_FORD(edges, V, E, src):
 *   dist ← array[V] initialized to ∞
 *   dist[src] ← 0
 *   
 *   // Relax all edges V-1 times
 *   for i ← 1 to V-1 do
 *     for each edge (u, v, weight) do
 *       if dist[u] ≠ ∞ AND dist[u] + weight < dist[v] then
 *         dist[v] ← dist[u] + weight
 *       end if
 *     end for
 *   end for
 *   
 *   // Check for negative weight cycles
 *   for each edge (u, v, weight) do
 *     if dist[u] ≠ ∞ AND dist[u] + weight < dist[v] then
 *       return "Negative cycle detected"
 *     end if
 *   end for
 *   return dist
 */
bool bellmanFord(Edge edges[], int V, int E, int src) {
    int dist[MAX_VERTICES];
    int parent[MAX_VERTICES];
    
    for (int i = 0; i < V; i++) {
        dist[i] = INF;
        parent[i] = -1;
    }
    dist[src] = 0;
    
    // Relax all edges V-1 times
    for (int i = 1; i <= V - 1; i++) {
        for (int j = 0; j < E; j++) {
            int u = edges[j].src;
            int v = edges[j].dest;
            int weight = edges[j].weight;
            
            if (dist[u] != INF && dist[u] + weight < dist[v]) {
                dist[v] = dist[u] + weight;
                parent[v] = u;
            }
        }
    }
    
    // Check for negative weight cycles
    for (int i = 0; i < E; i++) {
        int u = edges[i].src;
        int v = edges[i].dest;
        int weight = edges[i].weight;
        
        if (dist[u] != INF && dist[u] + weight < dist[v]) {
            printf("Graph contains negative weight cycle!\n");
            return false;
        }
    }
    
    printf("Bellman-Ford Shortest Paths from vertex %d:\n", src);
    printf("Vertex\tDistance\n");
    for (int i = 0; i < V; i++) {
        printf("%d\t%d\n", i, dist[i] == INF ? -1 : dist[i]);
    }
    
    return true;
}

// ==================== FLOYD-WARSHALL ALGORITHM ====================

/*
 * Floyd-Warshall Algorithm
 * Time Complexity: O(V^3)
 * Space Complexity: O(V^2)
 * 
 * Strengths:
 *   - Finds ALL pairs shortest paths in one run
 *   - Handles negative edge weights
 *   - Can detect negative cycles
 *   - Simple triple nested loop implementation
 *   - Good for dense graphs
 * 
 * Weaknesses:
 *   - O(V^3) time complexity - slow for large graphs
 *   - O(V^2) space for distance matrix
 *   - Overkill if only single-source paths needed
 *   - Not suitable for sparse graphs
 */

/*
 * PSEUDOCODE: Floyd-Warshall Algorithm - O(V³)
 * ---------------------------------------------
 * FLOYD_WARSHALL(graph, V):
 *   // Initialize distance matrix
 *   for i ← 0 to V-1 do
 *     for j ← 0 to V-1 do
 *       if i = j then dist[i][j] ← 0
 *       else if graph[i][j] ≠ 0 then dist[i][j] ← graph[i][j]
 *       else dist[i][j] ← ∞
 *     end for
 *   end for
 *   
 *   // Main algorithm - consider each vertex as intermediate
 *   for k ← 0 to V-1 do
 *     for i ← 0 to V-1 do
 *       for j ← 0 to V-1 do
 *         if dist[i][k] + dist[k][j] < dist[i][j] then
 *           dist[i][j] ← dist[i][k] + dist[k][j]
 *         end if
 *       end for
 *     end for
 *   end for
 *   return dist
 */
void floydWarshall(int graph[MAX_VERTICES][MAX_VERTICES], int V) {
    int dist[MAX_VERTICES][MAX_VERTICES];
    int next[MAX_VERTICES][MAX_VERTICES];  // For path reconstruction
    
    // Initialize distance and next matrices
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            if (i == j) {
                dist[i][j] = 0;
            } else if (graph[i][j] != 0) {
                dist[i][j] = graph[i][j];
            } else {
                dist[i][j] = INF;
            }
            
            if (graph[i][j] != 0 && i != j) {
                next[i][j] = j;
            } else {
                next[i][j] = -1;
            }
        }
    }
    
    // Floyd-Warshall main algorithm
    for (int k = 0; k < V; k++) {
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                if (dist[i][k] != INF && dist[k][j] != INF &&
                    dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                    next[i][j] = next[i][k];
                }
            }
        }
    }
    
    // Check for negative cycles
    for (int i = 0; i < V; i++) {
        if (dist[i][i] < 0) {
            printf("Graph contains negative weight cycle!\n");
            return;
        }
    }
    
    printf("Floyd-Warshall All-Pairs Shortest Paths:\n\n");
    printf("Distance Matrix:\n    ");
    for (int i = 0; i < V; i++) printf("%4d", i);
    printf("\n");
    
    for (int i = 0; i < V; i++) {
        printf("%4d", i);
        for (int j = 0; j < V; j++) {
            if (dist[i][j] == INF) {
                printf(" INF");
            } else {
                printf("%4d", dist[i][j]);
            }
        }
        printf("\n");
    }
    
    // Print some paths
    printf("\nSample Paths:\n");
    for (int i = 0; i < V && i < 3; i++) {
        for (int j = 0; j < V && j < 3; j++) {
            if (i != j && dist[i][j] != INF) {
                printf("Path %d -> %d (dist=%d): %d", i, j, dist[i][j], i);
                int curr = i;
                while (curr != j) {
                    curr = next[curr][j];
                    printf(" -> %d", curr);
                }
                printf("\n");
            }
        }
    }
}

// ==================== SHORTEST PATH IN DAG ====================

/*
 * Shortest Path in DAG using Topological Sort
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 * 
 * Strengths:
 *   - Linear time O(V+E) - faster than Dijkstra
 *   - Handles negative weights
 *   - Simple for DAGs
 * 
 * Weaknesses:
 *   - Only works for Directed Acyclic Graphs
 *   - Requires topological ordering
 */

typedef struct AdjListNode {
    int dest;
    int weight;
    struct AdjListNode *next;
} AdjListNode;

typedef struct DAG {
    int V;
    AdjListNode **adj;
} DAG;

/*
 * PSEUDOCODE: Create DAG - O(V)
 * ------------------------------
 * CREATE_DAG(V):
 *   graph ← allocate DAG
 *   graph.V ← V
 *   graph.adj ← allocate array[V] of NULL
 *   return graph
 */
DAG* createDAG(int V) {
    DAG *graph = (DAG *)malloc(sizeof(DAG));
    graph->V = V;
    graph->adj = (AdjListNode **)malloc(V * sizeof(AdjListNode *));
    for (int i = 0; i < V; i++) {
        graph->adj[i] = NULL;
    }
    return graph;
}

/*
 * PSEUDOCODE: Add Edge to DAG - O(1)
 * -----------------------------------
 * ADD_EDGE_DAG(graph, src, dest, weight):
 *   node ← allocate AdjListNode
 *   node.dest ← dest
 *   node.weight ← weight
 *   node.next ← graph.adj[src]
 *   graph.adj[src] ← node
 */
void addEdgeDAG(DAG *graph, int src, int dest, int weight) {
    AdjListNode *node = (AdjListNode *)malloc(sizeof(AdjListNode));
    node->dest = dest;
    node->weight = weight;
    node->next = graph->adj[src];
    graph->adj[src] = node;
}

void topologicalSortUtil(DAG *graph, int v, bool visited[], int stack[], int *stackIdx) {
    visited[v] = true;
    
    AdjListNode *node = graph->adj[v];
    while (node) {
        if (!visited[node->dest]) {
            topologicalSortUtil(graph, node->dest, visited, stack, stackIdx);
        }
        node = node->next;
    }
    
    stack[(*stackIdx)++] = v;
}

/*
 * PSEUDOCODE: Shortest Path in DAG - O(V + E)
 * --------------------------------------------
 * SHORTEST_PATH_DAG(graph, src):
 *   // Step 1: Topological sort
 *   stack ← topologically sorted vertices
 *   
 *   // Step 2: Initialize distances
 *   dist ← array[V] initialized to ∞
 *   dist[src] ← 0
 *   
 *   // Step 3: Process in topological order
 *   while stack not empty do
 *     u ← POP(stack)
 *     if dist[u] ≠ ∞ then
 *       for each neighbor v of u do
 *         if dist[u] + weight(u,v) < dist[v] then
 *           dist[v] ← dist[u] + weight(u,v)
 *         end if
 *       end for
 *     end if
 *   end while
 *   return dist
 */
void shortestPathDAG(DAG *graph, int src) {
    int V = graph->V;
    int stack[MAX_VERTICES];
    int stackIdx = 0;
    bool visited[MAX_VERTICES] = {false};
    int dist[MAX_VERTICES];
    
    // Topological sort
    for (int i = 0; i < V; i++) {
        if (!visited[i]) {
            topologicalSortUtil(graph, i, visited, stack, &stackIdx);
        }
    }
    
    // Initialize distances
    for (int i = 0; i < V; i++) {
        dist[i] = INF;
    }
    dist[src] = 0;
    
    // Process vertices in topological order
    while (stackIdx > 0) {
        int u = stack[--stackIdx];
        
        if (dist[u] != INF) {
            AdjListNode *node = graph->adj[u];
            while (node) {
                if (dist[u] + node->weight < dist[node->dest]) {
                    dist[node->dest] = dist[u] + node->weight;
                }
                node = node->next;
            }
        }
    }
    
    printf("Shortest Paths in DAG from vertex %d:\n", src);
    for (int i = 0; i < V; i++) {
        printf("To %d: %d\n", i, dist[i] == INF ? -1 : dist[i]);
    }
}

void freeDAG(DAG *graph) {
    for (int i = 0; i < graph->V; i++) {
        AdjListNode *node = graph->adj[i];
        while (node) {
            AdjListNode *temp = node;
            node = node->next;
            free(temp);
        }
    }
    free(graph->adj);
    free(graph);
}

int main() {
    int V = 5;
    
    // Graph for Dijkstra and Floyd-Warshall
    int graph[MAX_VERTICES][MAX_VERTICES] = {
        {0, 10, 0, 0, 5},
        {0, 0, 1, 0, 2},
        {0, 0, 0, 4, 0},
        {7, 0, 6, 0, 0},
        {0, 3, 9, 2, 0}
    };
    
    printf("=== DIJKSTRA'S ALGORITHM ===\n");
    dijkstra(graph, V, 0);
    
    printf("\n=== FLOYD-WARSHALL ALGORITHM ===\n");
    floydWarshall(graph, V);
    
    // Edges for Bellman-Ford (including negative weight)
    printf("\n=== BELLMAN-FORD ALGORITHM ===\n");
    Edge edges[] = {
        {0, 1, -1}, {0, 2, 4},
        {1, 2, 3}, {1, 3, 2}, {1, 4, 2},
        {3, 2, 5}, {3, 1, 1},
        {4, 3, -3}
    };
    int E = sizeof(edges) / sizeof(edges[0]);
    bellmanFord(edges, 5, E, 0);
    
    // DAG shortest path
    printf("\n=== SHORTEST PATH IN DAG ===\n");
    DAG *dag = createDAG(6);
    addEdgeDAG(dag, 0, 1, 5);
    addEdgeDAG(dag, 0, 2, 3);
    addEdgeDAG(dag, 1, 3, 6);
    addEdgeDAG(dag, 1, 2, 2);
    addEdgeDAG(dag, 2, 4, 4);
    addEdgeDAG(dag, 2, 5, 2);
    addEdgeDAG(dag, 2, 3, 7);
    addEdgeDAG(dag, 3, 4, -1);
    addEdgeDAG(dag, 4, 5, -2);
    
    shortestPathDAG(dag, 1);
    freeDAG(dag);
    
    return 0;
}
