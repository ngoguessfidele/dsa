#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

#define MAX_VERTICES 100

// Edge structure for Kruskal's algorithm
typedef struct Edge {
    int src, dest, weight;
} Edge;

typedef struct Graph {
    int V, E;
    Edge *edges;
} Graph;

/*
 * PSEUDOCODE: Create Graph (Edge List) - O(1)
 * --------------------------------------------
 * CREATE_GRAPH(V, E):
 *   graph ← allocate Graph
 *   graph.V ← V
 *   graph.E ← E
 *   graph.edges ← allocate array[E] of Edge
 *   return graph
 */
Graph* createGraph(int V, int E) {
    Graph *graph = (Graph *)malloc(sizeof(Graph));
    graph->V = V;
    graph->E = E;
    graph->edges = (Edge *)malloc(E * sizeof(Edge));
    return graph;
}

// Union-Find structures
typedef struct Subset {
    int parent;
    int rank;
} Subset;

/*
 * PSEUDOCODE: Find with Path Compression - O(α(n)) amortized
 * -----------------------------------------------------------
 * FIND(subsets, i):
 *   if subsets[i].parent ≠ i then
 *     subsets[i].parent ← FIND(subsets, subsets[i].parent)  // Path compression
 *   end if
 *   return subsets[i].parent
 */
int find(Subset subsets[], int i) {
    if (subsets[i].parent != i) {
        subsets[i].parent = find(subsets, subsets[i].parent);
    }
    return subsets[i].parent;
}

/*
 * PSEUDOCODE: Union by Rank - O(α(n)) amortized
 * ----------------------------------------------
 * UNION_SETS(subsets, x, y):
 *   rootX ← FIND(subsets, x)
 *   rootY ← FIND(subsets, y)
 *   if subsets[rootX].rank < subsets[rootY].rank then
 *     subsets[rootX].parent ← rootY
 *   else if subsets[rootX].rank > subsets[rootY].rank then
 *     subsets[rootY].parent ← rootX
 *   else
 *     subsets[rootY].parent ← rootX
 *     subsets[rootX].rank++
 *   end if
 */
void unionSets(Subset subsets[], int x, int y) {
    int rootX = find(subsets, x);
    int rootY = find(subsets, y);
    
    if (subsets[rootX].rank < subsets[rootY].rank) {
        subsets[rootX].parent = rootY;
    } else if (subsets[rootX].rank > subsets[rootY].rank) {
        subsets[rootY].parent = rootX;
    } else {
        subsets[rootY].parent = rootX;
        subsets[rootX].rank++;
    }
}

// Compare function for qsort
int compareEdges(const void *a, const void *b) {
    Edge *edgeA = (Edge *)a;
    Edge *edgeB = (Edge *)b;
    return edgeA->weight - edgeB->weight;
}

/*
 * PSEUDOCODE: Kruskal's Algorithm - O(E log E)
 * ---------------------------------------------
 * KRUSKAL(graph):
 *   result ← empty array for MST edges
 *   SORT edges by weight ascending
 *   
 *   // Initialize Union-Find
 *   for each vertex v do
 *     subsets[v].parent ← v
 *     subsets[v].rank ← 0
 *   end for
 *   
 *   edgeIndex ← 0
 *   while |result| < V-1 AND edgeIndex < E do
 *     edge ← graph.edges[edgeIndex++]
 *     x ← FIND(subsets, edge.src)
 *     y ← FIND(subsets, edge.dest)
 *     
 *     if x ≠ y then  // No cycle
 *       ADD edge to result
 *       UNION_SETS(subsets, x, y)
 *     end if
 *   end while
 *   return result
 */
void kruskal(Graph *graph) {
    int V = graph->V;
    Edge *result = (Edge *)malloc((V - 1) * sizeof(Edge));
    int resultIndex = 0;
    int edgeIndex = 0;
    
    // Sort edges by weight
    qsort(graph->edges, graph->E, sizeof(Edge), compareEdges);
    
    // Create subsets for union-find
    Subset *subsets = (Subset *)malloc(V * sizeof(Subset));
    for (int v = 0; v < V; v++) {
        subsets[v].parent = v;
        subsets[v].rank = 0;
    }
    
    // Process edges
    while (resultIndex < V - 1 && edgeIndex < graph->E) {
        Edge nextEdge = graph->edges[edgeIndex++];
        
        int x = find(subsets, nextEdge.src);
        int y = find(subsets, nextEdge.dest);
        
        // If including this edge doesn't cause cycle
        if (x != y) {
            result[resultIndex++] = nextEdge;
            unionSets(subsets, x, y);
        }
    }
    
    // Print MST
    printf("Kruskal's MST:\n");
    int totalWeight = 0;
    for (int i = 0; i < resultIndex; i++) {
        printf("  Edge %d - %d: weight = %d\n", 
               result[i].src, result[i].dest, result[i].weight);
        totalWeight += result[i].weight;
    }
    printf("Total MST Weight: %d\n", totalWeight);
    
    free(result);
    free(subsets);
}

// Adjacency matrix for Prim's algorithm
typedef struct GraphMatrix {
    int V;
    int **adj;
} GraphMatrix;

/*
 * PSEUDOCODE: Create Graph Matrix - O(V²)
 * ----------------------------------------
 * CREATE_GRAPH_MATRIX(V):
 *   graph ← allocate GraphMatrix
 *   graph.V ← V
 *   graph.adj ← allocate V x V matrix initialized to 0
 *   return graph
 */
GraphMatrix* createGraphMatrix(int V) {
    GraphMatrix *graph = (GraphMatrix *)malloc(sizeof(GraphMatrix));
    graph->V = V;
    graph->adj = (int **)malloc(V * sizeof(int *));
    for (int i = 0; i < V; i++) {
        graph->adj[i] = (int *)calloc(V, sizeof(int));
    }
    return graph;
}

/*
 * PSEUDOCODE: Add Edge to Matrix - O(1)
 * --------------------------------------
 * ADD_EDGE_MATRIX(graph, src, dest, weight):
 *   graph.adj[src][dest] ← weight
 *   graph.adj[dest][src] ← weight  // Undirected
 */
void addEdgeMatrix(GraphMatrix *graph, int src, int dest, int weight) {
    graph->adj[src][dest] = weight;
    graph->adj[dest][src] = weight;
}

// Find minimum key vertex
int minKey(int key[], int mstSet[], int V) {
    int min = INT_MAX, minIndex = -1;
    
    for (int v = 0; v < V; v++) {
        if (!mstSet[v] && key[v] < min) {
            min = key[v];
            minIndex = v;
        }
    }
    return minIndex;
}

/*
 * PSEUDOCODE: Prim's Algorithm - O(V²)
 * -------------------------------------
 * PRIM(graph):
 *   parent ← array[V] to store MST
 *   key ← array[V] initialized to ∞
 *   mstSet ← array[V] initialized to FALSE
 *   key[0] ← 0
 *   parent[0] ← -1
 *   
 *   for count ← 0 to V-2 do
 *     u ← vertex with minimum key[] among non-MST vertices
 *     mstSet[u] ← TRUE
 *     
 *     for each vertex v do
 *       if graph.adj[u][v] ≠ 0 AND NOT mstSet[v] AND
 *          graph.adj[u][v] < key[v] then
 *         parent[v] ← u
 *         key[v] ← graph.adj[u][v]
 *       end if
 *     end for
 *   end for
 *   return parent
 */
void prim(GraphMatrix *graph) {
    int V = graph->V;
    int *parent = (int *)malloc(V * sizeof(int));
    int *key = (int *)malloc(V * sizeof(int));
    int *mstSet = (int *)calloc(V, sizeof(int));
    
    // Initialize keys as infinite
    for (int i = 0; i < V; i++) {
        key[i] = INT_MAX;
    }
    
    // Start with first vertex
    key[0] = 0;
    parent[0] = -1;
    
    for (int count = 0; count < V - 1; count++) {
        int u = minKey(key, mstSet, V);
        if (u == -1) break;
        
        mstSet[u] = 1;
        
        for (int v = 0; v < V; v++) {
            if (graph->adj[u][v] && !mstSet[v] && 
                graph->adj[u][v] < key[v]) {
                parent[v] = u;
                key[v] = graph->adj[u][v];
            }
        }
    }
    
    // Print MST
    printf("Prim's MST:\n");
    int totalWeight = 0;
    for (int i = 1; i < V; i++) {
        printf("  Edge %d - %d: weight = %d\n", 
               parent[i], i, graph->adj[i][parent[i]]);
        totalWeight += graph->adj[i][parent[i]];
    }
    printf("Total MST Weight: %d\n", totalWeight);
    
    free(parent);
    free(key);
    free(mstSet);
}

/*
 * PSEUDOCODE: Free Graph Matrix - O(V)
 * -------------------------------------
 * FREE_GRAPH_MATRIX(graph):
 *   for i ← 0 to V-1 do
 *     free(graph.adj[i])
 *   end for
 *   free(graph.adj)
 *   free(graph)
 */
void freeGraphMatrix(GraphMatrix *graph) {
    for (int i = 0; i < graph->V; i++) {
        free(graph->adj[i]);
    }
    free(graph->adj);
    free(graph);
}

int main() {
    /*
        Graph:
           10
        0-------1
        |  \    |
       6|   5\  |15
        |     \ |
        2-------3
            4
    */
    
    // Kruskal's Algorithm
    printf("=== Kruskal's Algorithm ===\n");
    Graph *graph = createGraph(4, 5);
    
    graph->edges[0] = (Edge){0, 1, 10};
    graph->edges[1] = (Edge){0, 2, 6};
    graph->edges[2] = (Edge){0, 3, 5};
    graph->edges[3] = (Edge){1, 3, 15};
    graph->edges[4] = (Edge){2, 3, 4};
    
    kruskal(graph);
    free(graph->edges);
    free(graph);
    
    printf("\n");
    
    // Prim's Algorithm
    printf("=== Prim's Algorithm ===\n");
    GraphMatrix *graphMatrix = createGraphMatrix(4);
    
    addEdgeMatrix(graphMatrix, 0, 1, 10);
    addEdgeMatrix(graphMatrix, 0, 2, 6);
    addEdgeMatrix(graphMatrix, 0, 3, 5);
    addEdgeMatrix(graphMatrix, 1, 3, 15);
    addEdgeMatrix(graphMatrix, 2, 3, 4);
    
    prim(graphMatrix);
    freeGraphMatrix(graphMatrix);
    
    return 0;
}
