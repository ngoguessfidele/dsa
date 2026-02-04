#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

#define MAX_VERTICES 100

// Adjacency List representation
typedef struct AdjListNode {
    int dest;
    int weight;
    struct AdjListNode *next;
} AdjListNode;

typedef struct AdjList {
    AdjListNode *head;
} AdjList;

typedef struct Graph {
    int numVertices;
    int isDirected;
    AdjList *array;
} Graph;

/*
 * PSEUDOCODE: Create Adjacency List Node - O(1)
 * ----------------------------------------------
 * CREATE_ADJ_LIST_NODE(dest, weight):
 *   newNode ← allocate AdjListNode
 *   newNode.dest ← dest
 *   newNode.weight ← weight
 *   newNode.next ← NULL
 *   return newNode
 */
AdjListNode* createAdjListNode(int dest, int weight) {
    AdjListNode *newNode = (AdjListNode *)malloc(sizeof(AdjListNode));
    newNode->dest = dest;
    newNode->weight = weight;
    newNode->next = NULL;
    return newNode;
}

/*
 * PSEUDOCODE: Create Graph - O(V)
 * --------------------------------
 * CREATE_GRAPH(V, isDirected):
 *   graph ← allocate Graph
 *   graph.numVertices ← V
 *   graph.isDirected ← isDirected
 *   graph.array ← allocate array[V] of AdjList
 *   for i ← 0 to V-1 do
 *     graph.array[i].head ← NULL
 *   end for
 *   return graph
 */
Graph* createGraph(int V, int isDirected) {
    Graph *graph = (Graph *)malloc(sizeof(Graph));
    graph->numVertices = V;
    graph->isDirected = isDirected;
    graph->array = (AdjList *)malloc(V * sizeof(AdjList));
    
    for (int i = 0; i < V; i++) {
        graph->array[i].head = NULL;
    }
    return graph;
}

/*
 * PSEUDOCODE: Add Edge - O(1)
 * ----------------------------
 * ADD_EDGE(graph, src, dest, weight):
 *   newNode ← CREATE_ADJ_LIST_NODE(dest, weight)
 *   newNode.next ← graph.array[src].head
 *   graph.array[src].head ← newNode
 *   if NOT graph.isDirected then
 *     newNode ← CREATE_ADJ_LIST_NODE(src, weight)
 *     newNode.next ← graph.array[dest].head
 *     graph.array[dest].head ← newNode
 *   end if
 */
void addEdge(Graph *graph, int src, int dest, int weight) {
    // Add edge from src to dest
    AdjListNode *newNode = createAdjListNode(dest, weight);
    newNode->next = graph->array[src].head;
    graph->array[src].head = newNode;
    
    // If undirected, add edge from dest to src
    if (!graph->isDirected) {
        newNode = createAdjListNode(src, weight);
        newNode->next = graph->array[dest].head;
        graph->array[dest].head = newNode;
    }
}

/*
 * PSEUDOCODE: Print Graph - O(V + E)
 * -----------------------------------
 * PRINT_GRAPH(graph):
 *   for v ← 0 to graph.numVertices-1 do
 *     print "Vertex v:"
 *     temp ← graph.array[v].head
 *     while temp ≠ NULL do
 *       print "-> temp.dest(temp.weight)"
 *       temp ← temp.next
 *     end while
 *   end for
 */
void printGraph(Graph *graph) {
    for (int v = 0; v < graph->numVertices; v++) {
        AdjListNode *temp = graph->array[v].head;
        printf("Vertex %d: ", v);
        while (temp) {
            printf("-> %d(%d) ", temp->dest, temp->weight);
            temp = temp->next;
        }
        printf("\n");
    }
}

/*
 * PSEUDOCODE: Breadth-First Search - O(V + E)
 * --------------------------------------------
 * BFS(graph, startVertex):
 *   visited ← array[V] initialized to FALSE
 *   queue ← empty queue
 *   visited[startVertex] ← TRUE
 *   ENQUEUE(queue, startVertex)
 *   
 *   while queue is not empty do
 *     currentVertex ← DEQUEUE(queue)
 *     print currentVertex
 *     for each neighbor v of currentVertex do
 *       if NOT visited[v] then
 *         visited[v] ← TRUE
 *         ENQUEUE(queue, v)
 *       end if
 *     end for
 *   end while
 */
void BFS(Graph *graph, int startVertex) {
    int *visited = (int *)calloc(graph->numVertices, sizeof(int));
    int *queue = (int *)malloc(graph->numVertices * sizeof(int));
    int front = 0, rear = 0;
    
    visited[startVertex] = 1;
    queue[rear++] = startVertex;
    
    printf("BFS from vertex %d: ", startVertex);
    
    while (front < rear) {
        int currentVertex = queue[front++];
        printf("%d ", currentVertex);
        
        AdjListNode *temp = graph->array[currentVertex].head;
        while (temp) {
            if (!visited[temp->dest]) {
                visited[temp->dest] = 1;
                queue[rear++] = temp->dest;
            }
            temp = temp->next;
        }
    }
    printf("\n");
    
    free(visited);
    free(queue);
}

/*
 * PSEUDOCODE: DFS Utility - O(V + E)
 * -----------------------------------
 * DFS_UTIL(graph, vertex, visited):
 *   visited[vertex] ← TRUE
 *   print vertex
 *   for each neighbor v of vertex do
 *     if NOT visited[v] then
 *       DFS_UTIL(graph, v, visited)
 *     end if
 *   end for
 */
void DFSUtil(Graph *graph, int vertex, int *visited) {
    visited[vertex] = 1;
    printf("%d ", vertex);
    
    AdjListNode *temp = graph->array[vertex].head;
    while (temp) {
        if (!visited[temp->dest]) {
            DFSUtil(graph, temp->dest, visited);
        }
        temp = temp->next;
    }
}

/*
 * PSEUDOCODE: Depth-First Search - O(V + E)
 * ------------------------------------------
 * DFS(graph, startVertex):
 *   visited ← array[V] initialized to FALSE
 *   DFS_UTIL(graph, startVertex, visited)
 */
void DFS(Graph *graph, int startVertex) {
    int *visited = (int *)calloc(graph->numVertices, sizeof(int));
    
    printf("DFS from vertex %d: ", startVertex);
    DFSUtil(graph, startVertex, visited);
    printf("\n");
    
    free(visited);
}

/*
 * PSEUDOCODE: Has Cycle Utility (Undirected) - O(V + E)
 * ------------------------------------------------------
 * HAS_CYCLE_UTIL(graph, vertex, visited, parent):
 *   visited[vertex] ← TRUE
 *   for each neighbor v of vertex do
 *     if NOT visited[v] then
 *       if HAS_CYCLE_UTIL(graph, v, visited, vertex) then
 *         return TRUE
 *       end if
 *     else if v ≠ parent then
 *       return TRUE  // Back edge found
 *     end if
 *   end for
 *   return FALSE
 */
int hasCycleUtil(Graph *graph, int vertex, int *visited, int parent) {
    visited[vertex] = 1;
    
    AdjListNode *temp = graph->array[vertex].head;
    while (temp) {
        if (!visited[temp->dest]) {
            if (hasCycleUtil(graph, temp->dest, visited, vertex)) {
                return 1;
            }
        } else if (temp->dest != parent) {
            return 1;
        }
        temp = temp->next;
    }
    return 0;
}

int hasCycle(Graph *graph) {
    int *visited = (int *)calloc(graph->numVertices, sizeof(int));
    
    for (int i = 0; i < graph->numVertices; i++) {
        if (!visited[i]) {
            if (hasCycleUtil(graph, i, visited, -1)) {
                free(visited);
                return 1;
            }
        }
    }
    free(visited);
    return 0;
}

// Find minimum distance vertex for Dijkstra
int minDistance(int dist[], int visited[], int V) {
    int min = INT_MAX, minIndex = -1;
    
    for (int v = 0; v < V; v++) {
        if (!visited[v] && dist[v] <= min) {
            min = dist[v];
            minIndex = v;
        }
    }
    return minIndex;
}

/*
 * PSEUDOCODE: Dijkstra's Algorithm - O(V²)
 * -----------------------------------------
 * DIJKSTRA(graph, src):
 *   dist ← array[V] initialized to ∞
 *   visited ← array[V] initialized to FALSE
 *   dist[src] ← 0
 *   
 *   for count ← 0 to V-2 do
 *     u ← vertex with minimum dist[] among unvisited
 *     visited[u] ← TRUE
 *     for each neighbor v of u do
 *       if NOT visited[v] AND dist[u] + weight(u,v) < dist[v] then
 *         dist[v] ← dist[u] + weight(u,v)
 *       end if
 *     end for
 *   end for
 *   return dist
 */
void dijkstra(Graph *graph, int src) {
    int V = graph->numVertices;
    int *dist = (int *)malloc(V * sizeof(int));
    int *visited = (int *)calloc(V, sizeof(int));
    
    for (int i = 0; i < V; i++) {
        dist[i] = INT_MAX;
    }
    dist[src] = 0;
    
    for (int count = 0; count < V - 1; count++) {
        int u = minDistance(dist, visited, V);
        if (u == -1) break;
        
        visited[u] = 1;
        
        AdjListNode *temp = graph->array[u].head;
        while (temp) {
            int v = temp->dest;
            if (!visited[v] && dist[u] != INT_MAX && 
                dist[u] + temp->weight < dist[v]) {
                dist[v] = dist[u] + temp->weight;
            }
            temp = temp->next;
        }
    }
    
    printf("Dijkstra's Shortest Paths from vertex %d:\n", src);
    for (int i = 0; i < V; i++) {
        printf("  To %d: %d\n", i, dist[i] == INT_MAX ? -1 : dist[i]);
    }
    
    free(dist);
    free(visited);
}

/*
 * PSEUDOCODE: Topological Sort Utility - O(V + E)
 * ------------------------------------------------
 * TOPOLOGICAL_SORT_UTIL(graph, v, visited, stack):
 *   visited[v] ← TRUE
 *   for each neighbor u of v do
 *     if NOT visited[u] then
 *       TOPOLOGICAL_SORT_UTIL(graph, u, visited, stack)
 *     end if
 *   end for
 *   PUSH(stack, v)  // Add to stack after all descendants
 */
void topologicalSortUtil(Graph *graph, int v, int *visited, int *stack, int *stackIndex) {
    visited[v] = 1;
    
    AdjListNode *temp = graph->array[v].head;
    while (temp) {
        if (!visited[temp->dest]) {
            topologicalSortUtil(graph, temp->dest, visited, stack, stackIndex);
        }
        temp = temp->next;
    }
    
    stack[(*stackIndex)++] = v;
}

/*
 * PSEUDOCODE: Topological Sort - O(V + E)
 * ----------------------------------------
 * TOPOLOGICAL_SORT(graph):
 *   visited ← array[V] initialized to FALSE
 *   stack ← empty stack
 *   for each vertex v in graph do
 *     if NOT visited[v] then
 *       TOPOLOGICAL_SORT_UTIL(graph, v, visited, stack)
 *     end if
 *   end for
 *   // Print stack in reverse order
 *   while stack is not empty do
 *     print POP(stack)
 *   end while
 */
void topologicalSort(Graph *graph) {
    int *visited = (int *)calloc(graph->numVertices, sizeof(int));
    int *stack = (int *)malloc(graph->numVertices * sizeof(int));
    int stackIndex = 0;
    
    for (int i = 0; i < graph->numVertices; i++) {
        if (!visited[i]) {
            topologicalSortUtil(graph, i, visited, stack, &stackIndex);
        }
    }
    
    printf("Topological Sort: ");
    for (int i = stackIndex - 1; i >= 0; i--) {
        printf("%d ", stack[i]);
    }
    printf("\n");
    
    free(visited);
    free(stack);
}

/*
 * PSEUDOCODE: Free Graph Memory - O(V + E)
 * -----------------------------------------
 * FREE_GRAPH(graph):
 *   for v ← 0 to graph.numVertices-1 do
 *     temp ← graph.array[v].head
 *     while temp ≠ NULL do
 *       next ← temp.next
 *       free(temp)
 *       temp ← next
 *     end while
 *   end for
 *   free(graph.array)
 *   free(graph)
 */
void freeGraph(Graph *graph) {
    for (int v = 0; v < graph->numVertices; v++) {
        AdjListNode *temp = graph->array[v].head;
        while (temp) {
            AdjListNode *next = temp->next;
            free(temp);
            temp = next;
        }
    }
    free(graph->array);
    free(graph);
}

int main() {
    // Create an undirected graph
    Graph *graph = createGraph(5, 0);
    
    addEdge(graph, 0, 1, 4);
    addEdge(graph, 0, 2, 1);
    addEdge(graph, 1, 2, 2);
    addEdge(graph, 1, 3, 5);
    addEdge(graph, 2, 3, 8);
    addEdge(graph, 3, 4, 3);

    printf("Undirected Graph (Adjacency List):\n");
    printGraph(graph);
    printf("\n");

    BFS(graph, 0);
    DFS(graph, 0);
    
    printf("Has Cycle: %s\n", hasCycle(graph) ? "Yes" : "No");
    printf("\n");
    
    dijkstra(graph, 0);
    
    freeGraph(graph);

    // Create a directed graph for topological sort
    printf("\n--- Directed Acyclic Graph (DAG) ---\n");
    Graph *dag = createGraph(6, 1);
    
    addEdge(dag, 5, 2, 1);
    addEdge(dag, 5, 0, 1);
    addEdge(dag, 4, 0, 1);
    addEdge(dag, 4, 1, 1);
    addEdge(dag, 2, 3, 1);
    addEdge(dag, 3, 1, 1);

    topologicalSort(dag);
    
    freeGraph(dag);
    
    return 0;
}
