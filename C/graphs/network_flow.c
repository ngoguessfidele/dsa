#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>
#include <limits.h>

/*
 * Network Flow Algorithms
 * Used for finding maximum flow in a flow network from source to sink.
 * 
 * Applications:
 * - Maximum bipartite matching
 * - Circulation problems
 * - Airline scheduling
 * - Image segmentation
 * - Network connectivity
 */

#define MAX_VERTICES 100
#define INF INT_MAX

// ==================== FORD-FULKERSON (BFS - EDMONDS-KARP) ====================

/*
 * Ford-Fulkerson Algorithm with BFS (Edmonds-Karp)
 * Time Complexity: O(V * E^2)
 * Space Complexity: O(V^2) for capacity matrix
 * 
 * Strengths:
 *   - Guaranteed to terminate (with BFS)
 *   - Polynomial time complexity
 *   - Works with integer capacities
 *   - BFS finds shortest augmenting path
 * 
 * Weaknesses:
 *   - O(VE^2) can be slow for large graphs
 *   - Requires residual graph maintenance
 *   - Not the fastest max-flow algorithm
 */

/*
 * PSEUDOCODE: BFS for Augmenting Path - O(V + E)
 * -----------------------------------------------
 * BFS(residualGraph, V, source, sink, parent):
 *   visited ← array[V] initialized to FALSE
 *   queue ← empty queue
 *   ENQUEUE(queue, source)
 *   visited[source] ← TRUE
 *   parent[source] ← -1
 *   
 *   while queue not empty do
 *     u ← DEQUEUE(queue)
 *     for each vertex v do
 *       if NOT visited[v] AND residualGraph[u][v] > 0 then
 *         ENQUEUE(queue, v)
 *         parent[v] ← u
 *         visited[v] ← TRUE
 *         if v = sink then return TRUE
 *       end if
 *     end for
 *   end while
 *   return FALSE
 */
bool bfs(int residualGraph[MAX_VERTICES][MAX_VERTICES], int V, 
         int source, int sink, int parent[]) {
    bool visited[MAX_VERTICES] = {false};
    
    int queue[MAX_VERTICES];
    int front = 0, rear = 0;
    
    queue[rear++] = source;
    visited[source] = true;
    parent[source] = -1;
    
    while (front < rear) {
        int u = queue[front++];
        
        for (int v = 0; v < V; v++) {
            if (!visited[v] && residualGraph[u][v] > 0) {
                queue[rear++] = v;
                parent[v] = u;
                visited[v] = true;
                
                if (v == sink) {
                    return true;
                }
            }
        }
    }
    
    return false;
}

/*
 * PSEUDOCODE: Edmonds-Karp (Ford-Fulkerson with BFS) - O(V * E²)
 * --------------------------------------------------------------
 * EDMONDS_KARP(capacity, V, source, sink):
 *   residualGraph ← copy of capacity matrix
 *   maxFlow ← 0
 *   
 *   while BFS finds path from source to sink do
 *     // Find minimum residual capacity along path
 *     pathFlow ← ∞
 *     v ← sink
 *     while v ≠ source do
 *       u ← parent[v]
 *       pathFlow ← MIN(pathFlow, residualGraph[u][v])
 *       v ← u
 *     end while
 *     
 *     // Update residual capacities
 *     v ← sink
 *     while v ≠ source do
 *       u ← parent[v]
 *       residualGraph[u][v] -= pathFlow
 *       residualGraph[v][u] += pathFlow
 *       v ← u
 *     end while
 *     
 *     maxFlow += pathFlow
 *   end while
 *   return maxFlow
 */
int edmondsKarp(int capacity[MAX_VERTICES][MAX_VERTICES], int V, 
                int source, int sink) {
    int residualGraph[MAX_VERTICES][MAX_VERTICES];
    
    // Create residual graph
    for (int u = 0; u < V; u++) {
        for (int v = 0; v < V; v++) {
            residualGraph[u][v] = capacity[u][v];
        }
    }
    
    int parent[MAX_VERTICES];
    int maxFlow = 0;
    
    // Find augmenting paths using BFS
    while (bfs(residualGraph, V, source, sink, parent)) {
        // Find minimum residual capacity along path
        int pathFlow = INF;
        for (int v = sink; v != source; v = parent[v]) {
            int u = parent[v];
            if (residualGraph[u][v] < pathFlow) {
                pathFlow = residualGraph[u][v];
            }
        }
        
        // Update residual capacities
        for (int v = sink; v != source; v = parent[v]) {
            int u = parent[v];
            residualGraph[u][v] -= pathFlow;
            residualGraph[v][u] += pathFlow;
        }
        
        maxFlow += pathFlow;
    }
    
    return maxFlow;
}

// ==================== DINIC'S ALGORITHM ====================

/*
 * Dinic's Algorithm
 * Time Complexity: O(V^2 * E)
 * Space Complexity: O(V^2)
 * 
 * Strengths:
 *   - Faster than Edmonds-Karp for dense graphs
 *   - O(E * sqrt(V)) for unit capacity graphs
 *   - O(V * E) for bipartite matching
 *   - Uses level graph and blocking flow
 * 
 * Weaknesses:
 *   - More complex implementation
 *   - Still not optimal for all cases
 */

typedef struct DinicGraph {
    int V;
    int capacity[MAX_VERTICES][MAX_VERTICES];
    int flow[MAX_VERTICES][MAX_VERTICES];
    int level[MAX_VERTICES];
} DinicGraph;

/*
 * PSEUDOCODE: Dinic's BFS (Build Level Graph) - O(V + E)
 * -------------------------------------------------------
 * DINIC_BFS(g, source, sink):
 *   level ← array[V] initialized to -1
 *   level[source] ← 0
 *   queue ← empty queue
 *   ENQUEUE(queue, source)
 *   
 *   while queue not empty do
 *     u ← DEQUEUE(queue)
 *     for each vertex v do
 *       if level[v] < 0 AND capacity[u][v] - flow[u][v] > 0 then
 *         level[v] ← level[u] + 1
 *         ENQUEUE(queue, v)
 *       end if
 *     end for
 *   end while
 *   return level[sink] ≥ 0  // Sink reachable?
 */
bool dinicBFS(DinicGraph *g, int source, int sink) {
    memset(g->level, -1, g->V * sizeof(int));
    g->level[source] = 0;
    
    int queue[MAX_VERTICES];
    int front = 0, rear = 0;
    queue[rear++] = source;
    
    while (front < rear) {
        int u = queue[front++];
        
        for (int v = 0; v < g->V; v++) {
            if (g->level[v] < 0 && 
                g->capacity[u][v] - g->flow[u][v] > 0) {
                g->level[v] = g->level[u] + 1;
                queue[rear++] = v;
            }
        }
    }
    
    return g->level[sink] >= 0;
}

/*
 * PSEUDOCODE: Dinic's DFS (Find Blocking Flow) - O(V * E)
 * --------------------------------------------------------
 * DINIC_DFS(g, u, sink, pushed):
 *   if u = sink OR pushed = 0 then return pushed
 *   
 *   for each vertex v do
 *     if level[v] = level[u] + 1 then
 *       residual ← capacity[u][v] - flow[u][v]
 *       if residual > 0 then
 *         d ← DINIC_DFS(g, v, sink, MIN(pushed, residual))
 *         if d > 0 then
 *           flow[u][v] += d
 *           flow[v][u] -= d
 *           return d
 *         end if
 *       end if
 *     end if
 *   end for
 *   return 0
 */
int dinicDFS(DinicGraph *g, int u, int sink, int pushed) {
    if (u == sink || pushed == 0) {
        return pushed;
    }
    
    for (int v = 0; v < g->V; v++) {
        if (g->level[v] == g->level[u] + 1) {
            int residual = g->capacity[u][v] - g->flow[u][v];
            
            if (residual > 0) {
                int d = dinicDFS(g, v, sink, 
                                 (pushed < residual) ? pushed : residual);
                
                if (d > 0) {
                    g->flow[u][v] += d;
                    g->flow[v][u] -= d;
                    return d;
                }
            }
        }
    }
    
    return 0;
}

/*
 * PSEUDOCODE: Dinic's Algorithm - O(V² * E)
 * ------------------------------------------
 * DINIC(capacity, V, source, sink):
 *   flow ← matrix initialized to 0
 *   maxFlow ← 0
 *   
 *   while DINIC_BFS builds valid level graph do
 *     while TRUE do
 *       pushed ← DINIC_DFS(source, sink, ∞)
 *       if pushed = 0 then break
 *       maxFlow += pushed
 *     end while
 *   end while
 *   return maxFlow
 */
int dinic(int capacity[MAX_VERTICES][MAX_VERTICES], int V, 
          int source, int sink) {
    DinicGraph g;
    g.V = V;
    
    memcpy(g.capacity, capacity, sizeof(g.capacity));
    memset(g.flow, 0, sizeof(g.flow));
    
    int maxFlow = 0;
    
    while (dinicBFS(&g, source, sink)) {
        int pushed;
        while ((pushed = dinicDFS(&g, source, sink, INF)) > 0) {
            maxFlow += pushed;
        }
    }
    
    return maxFlow;
}

// ==================== MINIMUM CUT ====================

/*
 * Minimum Cut using Max Flow (Max-Flow Min-Cut Theorem)
 * The maximum flow equals the minimum cut capacity.
 */

/*
 * PSEUDOCODE: Find Minimum Cut - O(V * E²)
 * -----------------------------------------
 * FIND_MIN_CUT(capacity, V, source, sink):
 *   // Step 1: Run max flow to get residual graph
 *   Run Edmonds-Karp to get final residualGraph
 *   
 *   // Step 2: Find vertices reachable from source
 *   visited ← BFS from source in residualGraph
 *   
 *   // Step 3: Find min-cut edges
 *   minCut ← empty set
 *   for each edge (u, v) in original graph do
 *     if visited[u] AND NOT visited[v] AND capacity[u][v] > 0 then
 *       ADD (u, v) to minCut
 *     end if
 *   end for
 *   return minCut
 */
void findMinCut(int capacity[MAX_VERTICES][MAX_VERTICES], int V,
                int source, int sink) {
    int residualGraph[MAX_VERTICES][MAX_VERTICES];
    
    // Create residual graph and find max flow
    for (int u = 0; u < V; u++) {
        for (int v = 0; v < V; v++) {
            residualGraph[u][v] = capacity[u][v];
        }
    }
    
    int parent[MAX_VERTICES];
    
    while (bfs(residualGraph, V, source, sink, parent)) {
        int pathFlow = INF;
        for (int v = sink; v != source; v = parent[v]) {
            int u = parent[v];
            if (residualGraph[u][v] < pathFlow) {
                pathFlow = residualGraph[u][v];
            }
        }
        
        for (int v = sink; v != source; v = parent[v]) {
            int u = parent[v];
            residualGraph[u][v] -= pathFlow;
            residualGraph[v][u] += pathFlow;
        }
    }
    
    // Find vertices reachable from source in residual graph
    bool visited[MAX_VERTICES] = {false};
    int queue[MAX_VERTICES];
    int front = 0, rear = 0;
    
    queue[rear++] = source;
    visited[source] = true;
    
    while (front < rear) {
        int u = queue[front++];
        for (int v = 0; v < V; v++) {
            if (!visited[v] && residualGraph[u][v] > 0) {
                visited[v] = true;
                queue[rear++] = v;
            }
        }
    }
    
    // Print min cut edges
    printf("Minimum Cut Edges:\n");
    int minCutValue = 0;
    for (int u = 0; u < V; u++) {
        for (int v = 0; v < V; v++) {
            if (visited[u] && !visited[v] && capacity[u][v] > 0) {
                printf("  %d -> %d (capacity: %d)\n", u, v, capacity[u][v]);
                minCutValue += capacity[u][v];
            }
        }
    }
    printf("Minimum Cut Value: %d\n", minCutValue);
}

// ==================== BIPARTITE MATCHING ====================

/*
 * Maximum Bipartite Matching using Max Flow
 * Time Complexity: O(V * E) using Hopcroft-Karp or Ford-Fulkerson
 */

/*
 * PSEUDOCODE: Maximum Bipartite Matching - O(V * E)
 * --------------------------------------------------
 * MAX_BIPARTITE_MATCHING(bpGraph, M, N):
 *   // Create flow network
 *   V ← M + N + 2  // +2 for source and sink
 *   source ← 0
 *   sink ← M + N + 1
 *   
 *   // Connect source to left vertices (capacity 1)
 *   for i ← 1 to M do
 *     capacity[source][i] ← 1
 *   end for
 *   
 *   // Add edges from bipartite graph (capacity 1)
 *   for each edge (u, v) in bpGraph do
 *     capacity[u+1][M+v+1] ← 1
 *   end for
 *   
 *   // Connect right vertices to sink (capacity 1)
 *   for i ← 1 to N do
 *     capacity[M+i][sink] ← 1
 *   end for
 *   
 *   return EDMONDS_KARP(capacity, V, source, sink)
 */
int maxBipartiteMatching(bool bpGraph[MAX_VERTICES][MAX_VERTICES], 
                         int M, int N) {
    // M = size of left set, N = size of right set
    int V = M + N + 2;  // +2 for source and sink
    int source = 0;
    int sink = M + N + 1;
    
    int capacity[MAX_VERTICES][MAX_VERTICES] = {0};
    
    // Connect source to all left vertices
    for (int i = 1; i <= M; i++) {
        capacity[source][i] = 1;
    }
    
    // Connect edges from bipartite graph
    for (int u = 0; u < M; u++) {
        for (int v = 0; v < N; v++) {
            if (bpGraph[u][v]) {
                capacity[u + 1][M + v + 1] = 1;
            }
        }
    }
    
    // Connect all right vertices to sink
    for (int i = M + 1; i <= M + N; i++) {
        capacity[i][sink] = 1;
    }
    
    return edmondsKarp(capacity, V, source, sink);
}

int main() {
    printf("=== NETWORK FLOW ALGORITHMS ===\n\n");
    
    /*
        Flow Network:
              10
          0 -----> 1
          |        |\
        10|     5  | \8
          |        |  v
          v   15   v  3
          2 -----> 4--|
           \      /   |
          4 \    / 6  |10
             \  v     v
              > 5 --> 6
                 10
    */
    
    int V = 6;
    int capacity[MAX_VERTICES][MAX_VERTICES] = {0};
    
    // Source: 0, Sink: 5
    capacity[0][1] = 16;
    capacity[0][2] = 13;
    capacity[1][2] = 10;
    capacity[1][3] = 12;
    capacity[2][1] = 4;
    capacity[2][4] = 14;
    capacity[3][2] = 9;
    capacity[3][5] = 20;
    capacity[4][3] = 7;
    capacity[4][5] = 4;
    
    printf("=== EDMONDS-KARP (FORD-FULKERSON WITH BFS) ===\n");
    int maxFlow1 = edmondsKarp(capacity, V, 0, 5);
    printf("Maximum Flow: %d\n\n", maxFlow1);
    
    printf("=== DINIC'S ALGORITHM ===\n");
    int maxFlow2 = dinic(capacity, V, 0, 5);
    printf("Maximum Flow: %d\n\n", maxFlow2);
    
    printf("=== MINIMUM CUT ===\n");
    findMinCut(capacity, V, 0, 5);
    
    // Bipartite Matching Example
    printf("\n=== MAXIMUM BIPARTITE MATCHING ===\n");
    /*
        Bipartite Graph:
        Left: {0, 1, 2, 3}
        Right: {0, 1, 2, 3}
        
        Edges: 0-1, 0-2, 1-0, 1-3, 2-2, 3-2, 3-3
    */
    int M = 4, N = 4;
    bool bpGraph[MAX_VERTICES][MAX_VERTICES] = {
        {0, 1, 1, 0},
        {1, 0, 0, 1},
        {0, 0, 1, 0},
        {0, 0, 1, 1}
    };
    
    printf("Bipartite Graph (Left -> Right edges):\n");
    for (int i = 0; i < M; i++) {
        printf("  %d: ", i);
        for (int j = 0; j < N; j++) {
            if (bpGraph[i][j]) printf("%d ", j);
        }
        printf("\n");
    }
    
    int matching = maxBipartiteMatching(bpGraph, M, N);
    printf("Maximum Matching: %d\n", matching);
    
    return 0;
}
