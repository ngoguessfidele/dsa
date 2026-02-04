#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

/*
 * This file contains algorithms for finding Strongly Connected Components (SCCs):
 * 1. Kosaraju's Algorithm
 * 2. Tarjan's Algorithm
 * 
 * An SCC is a maximal set of vertices such that there is a path from every vertex
 * to every other vertex in the set.
 */

#define MAX_VERTICES 100

// Adjacency list node
typedef struct Node {
    int dest;
    struct Node *next;
} Node;

// Graph structure
typedef struct Graph {
    int V;
    Node **adj;
} Graph;

// Stack for DFS
typedef struct Stack {
    int items[MAX_VERTICES];
    int top;
} Stack;

void initStack(Stack *s) { s->top = -1; }
bool isEmpty(Stack *s) { return s->top == -1; }
void push(Stack *s, int item) { s->items[++s->top] = item; }
int pop(Stack *s) { return s->items[s->top--]; }

/*
 * PSEUDOCODE: Create Graph - O(V)
 * --------------------------------
 * CREATE_GRAPH(V):
 *   graph ← allocate Graph
 *   graph.V ← V
 *   graph.adj ← allocate array[V] of NULL
 *   return graph
 */
Graph* createGraph(int V) {
    Graph *graph = (Graph *)malloc(sizeof(Graph));
    graph->V = V;
    graph->adj = (Node **)calloc(V, sizeof(Node *));
    return graph;
}

/*
 * PSEUDOCODE: Add Edge - O(1)
 * ----------------------------
 * ADD_EDGE(graph, src, dest):
 *   node ← allocate Node
 *   node.dest ← dest
 *   node.next ← graph.adj[src]
 *   graph.adj[src] ← node
 */
void addEdge(Graph *graph, int src, int dest) {
    Node *node = (Node *)malloc(sizeof(Node));
    node->dest = dest;
    node->next = graph->adj[src];
    graph->adj[src] = node;
}

/*
 * PSEUDOCODE: Free Graph - O(V + E)
 * ----------------------------------
 * FREE_GRAPH(graph):
 *   for i ← 0 to V-1 do
 *     curr ← graph.adj[i]
 *     while curr ≠ NULL do
 *       temp ← curr
 *       curr ← curr.next
 *       free(temp)
 *     end while
 *   end for
 *   free(graph.adj)
 *   free(graph)
 */
void freeGraph(Graph *graph) {
    for (int i = 0; i < graph->V; i++) {
        Node *curr = graph->adj[i];
        while (curr) {
            Node *temp = curr;
            curr = curr->next;
            free(temp);
        }
    }
    free(graph->adj);
    free(graph);
}

// ==================== KOSARAJU'S ALGORITHM ====================

/*
 * Kosaraju's Algorithm for Strongly Connected Components
 * Time Complexity: O(V + E)
 * Space Complexity: O(V) for stack and visited array
 * 
 * Strengths:
 *   - Linear time complexity
 *   - Simple and intuitive (two DFS passes)
 *   - Easy to understand conceptually
 *   - Produces SCCs in topological order
 * 
 * Weaknesses:
 *   - Requires building transpose graph
 *   - Two passes over the graph
 *   - Slightly more memory than Tarjan's
 */

/*
 * PSEUDOCODE: Fill Order (Finish Time) - O(V + E)
 * ------------------------------------------------
 * FILL_ORDER(graph, v, visited, stack):
 *   visited[v] ← TRUE
 *   for each neighbor u of v do
 *     if NOT visited[u] then
 *       FILL_ORDER(graph, u, visited, stack)
 *     end if
 *   end for
 *   PUSH(stack, v)  // Push after all descendants processed
 */
void fillOrder(Graph *graph, int v, bool visited[], Stack *stack) {
    visited[v] = true;
    
    Node *node = graph->adj[v];
    while (node) {
        if (!visited[node->dest]) {
            fillOrder(graph, node->dest, visited, stack);
        }
        node = node->next;
    }
    
    push(stack, v);
}

/*
 * PSEUDOCODE: Get Transpose Graph - O(V + E)
 * -------------------------------------------
 * GET_TRANSPOSE(graph):
 *   transpose ← CREATE_GRAPH(graph.V)
 *   for each vertex v in graph do
 *     for each neighbor u of v do
 *       ADD_EDGE(transpose, u, v)  // Reverse edge direction
 *     end for
 *   end for
 *   return transpose
 */
Graph* getTranspose(Graph *graph) {
    Graph *transpose = createGraph(graph->V);
    
    for (int v = 0; v < graph->V; v++) {
        Node *node = graph->adj[v];
        while (node) {
            addEdge(transpose, node->dest, v);
            node = node->next;
        }
    }
    
    return transpose;
}

// DFS for second pass
void dfsUtil(Graph *graph, int v, bool visited[], int component[], int compNum) {
    visited[v] = true;
    component[v] = compNum;
    printf("%d ", v);
    
    Node *node = graph->adj[v];
    while (node) {
        if (!visited[node->dest]) {
            dfsUtil(graph, node->dest, visited, component, compNum);
        }
        node = node->next;
    }
}

/*
 * PSEUDOCODE: Kosaraju's Algorithm - O(V + E)
 * --------------------------------------------
 * KOSARAJU(graph):
 *   // Step 1: Fill stack with vertices in order of finish time
 *   stack ← empty stack
 *   visited ← array[V] initialized to FALSE
 *   for each vertex v do
 *     if NOT visited[v] then
 *       FILL_ORDER(graph, v, visited, stack)
 *     end if
 *   end for
 *   
 *   // Step 2: Create transpose graph
 *   transpose ← GET_TRANSPOSE(graph)
 *   
 *   // Step 3: DFS on transpose in stack order
 *   Reset visited to FALSE
 *   numSCC ← 0
 *   while stack not empty do
 *     v ← POP(stack)
 *     if NOT visited[v] then
 *       DFS_UTIL(transpose, v, visited)  // Prints one SCC
 *       numSCC++
 *     end if
 *   end while
 *   return numSCC
 */
int kosaraju(Graph *graph) {
    int V = graph->V;
    bool visited[MAX_VERTICES] = {false};
    int component[MAX_VERTICES];
    Stack stack;
    initStack(&stack);
    
    // Step 1: Fill vertices in stack according to finish times
    for (int i = 0; i < V; i++) {
        if (!visited[i]) {
            fillOrder(graph, i, visited, &stack);
        }
    }
    
    // Step 2: Create transpose graph
    Graph *transpose = getTranspose(graph);
    
    // Step 3: Reset visited and do DFS on transpose
    for (int i = 0; i < V; i++) {
        visited[i] = false;
    }
    
    printf("Kosaraju's Algorithm - Strongly Connected Components:\n");
    int numSCC = 0;
    
    while (!isEmpty(&stack)) {
        int v = pop(&stack);
        
        if (!visited[v]) {
            printf("SCC %d: ", numSCC + 1);
            dfsUtil(transpose, v, visited, component, numSCC);
            printf("\n");
            numSCC++;
        }
    }
    
    freeGraph(transpose);
    return numSCC;
}

// ==================== TARJAN'S ALGORITHM ====================

/*
 * Tarjan's Algorithm for Strongly Connected Components
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 * 
 * Strengths:
 *   - Single DFS pass
 *   - No need for transpose graph
 *   - More memory efficient than Kosaraju's
 *   - Also finds articulation points and bridges
 * 
 * Weaknesses:
 *   - More complex implementation
 *   - Harder to understand than Kosaraju's
 *   - Uses extra arrays (disc, low, stackMember)
 */

int minVal(int a, int b) { return (a < b) ? a : b; }

// Tarjan's algorithm state
typedef struct TarjanState {
    int *disc;       // Discovery time
    int *low;        // Low link value
    bool *stackMember;
    Stack stack;
    int time;
    int numSCC;
} TarjanState;

/*
 * PSEUDOCODE: Tarjan DFS - O(V + E)
 * ----------------------------------
 * TARJAN_DFS(graph, u, state):
 *   state.disc[u] ← state.low[u] ← ++state.time
 *   PUSH(state.stack, u)
 *   state.stackMember[u] ← TRUE
 *   
 *   for each neighbor v of u do
 *     if disc[v] = -1 then  // Not visited
 *       TARJAN_DFS(graph, v, state)
 *       low[u] ← MIN(low[u], low[v])
 *     else if stackMember[v] then  // Back edge
 *       low[u] ← MIN(low[u], disc[v])
 *     end if
 *   end for
 *   
 *   // If u is root of SCC (low[u] = disc[u])
 *   if low[u] = disc[u] then
 *     repeat
 *       v ← POP(stack)
 *       stackMember[v] ← FALSE
 *       print v (part of SCC)
 *     until v = u
 *     numSCC++
 *   end if
 */
void tarjanDFS(Graph *graph, int u, TarjanState *state) {
    state->disc[u] = state->low[u] = ++state->time;
    push(&state->stack, u);
    state->stackMember[u] = true;
    
    Node *node = graph->adj[u];
    while (node) {
        int v = node->dest;
        
        if (state->disc[v] == -1) {
            // Not visited
            tarjanDFS(graph, v, state);
            state->low[u] = minVal(state->low[u], state->low[v]);
        } else if (state->stackMember[v]) {
            // Back edge
            state->low[u] = minVal(state->low[u], state->disc[v]);
        }
        
        node = node->next;
    }
    
    // If u is root of SCC
    if (state->low[u] == state->disc[u]) {
        printf("SCC %d: ", state->numSCC + 1);
        
        while (1) {
            int v = pop(&state->stack);
            state->stackMember[v] = false;
            printf("%d ", v);
            
            if (v == u) break;
        }
        printf("\n");
        state->numSCC++;
    }
}

/*
 * PSEUDOCODE: Tarjan's Algorithm - O(V + E)
 * ------------------------------------------
 * TARJAN(graph):
 *   disc ← array[V] initialized to -1
 *   low ← array[V] initialized to -1
 *   stackMember ← array[V] initialized to FALSE
 *   stack ← empty stack
 *   time ← 0, numSCC ← 0
 *   
 *   for each vertex v do
 *     if disc[v] = -1 then
 *       TARJAN_DFS(graph, v, state)
 *     end if
 *   end for
 *   return numSCC
 */
int tarjan(Graph *graph) {
    int V = graph->V;
    
    TarjanState state;
    state.disc = (int *)malloc(V * sizeof(int));
    state.low = (int *)malloc(V * sizeof(int));
    state.stackMember = (bool *)calloc(V, sizeof(bool));
    initStack(&state.stack);
    state.time = 0;
    state.numSCC = 0;
    
    for (int i = 0; i < V; i++) {
        state.disc[i] = -1;
        state.low[i] = -1;
    }
    
    printf("Tarjan's Algorithm - Strongly Connected Components:\n");
    
    for (int i = 0; i < V; i++) {
        if (state.disc[i] == -1) {
            tarjanDFS(graph, i, &state);
        }
    }
    
    int result = state.numSCC;
    
    free(state.disc);
    free(state.low);
    free(state.stackMember);
    
    return result;
}

// ==================== ARTICULATION POINTS AND BRIDGES ====================

/*
 * Finding Articulation Points (Cut Vertices) and Bridges (Cut Edges)
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 * 
 * Articulation Point: A vertex whose removal disconnects the graph
 * Bridge: An edge whose removal disconnects the graph
 */

void findArticulationPointsAndBridges(Graph *graph) {
    int V = graph->V;
    int *disc = (int *)malloc(V * sizeof(int));
    int *low = (int *)malloc(V * sizeof(int));
    int *parent = (int *)malloc(V * sizeof(int));
    bool *visited = (bool *)calloc(V, sizeof(bool));
    bool *isAP = (bool *)calloc(V, sizeof(bool));
    int time = 0;
    
    for (int i = 0; i < V; i++) {
        parent[i] = -1;
        disc[i] = low[i] = -1;
    }
    
    printf("\nArticulation Points and Bridges:\n");
    
    // DFS from each unvisited vertex
    for (int i = 0; i < V; i++) {
        if (!visited[i]) {
            // DFS stack simulation for iterative approach
            int stack[MAX_VERTICES];
            int stackTop = 0;
            stack[stackTop++] = i;
            
            while (stackTop > 0) {
                int u = stack[stackTop - 1];
                
                if (!visited[u]) {
                    visited[u] = true;
                    disc[u] = low[u] = time++;
                }
                
                bool found = false;
                Node *node = graph->adj[u];
                while (node) {
                    int v = node->dest;
                    
                    if (!visited[v]) {
                        parent[v] = u;
                        stack[stackTop++] = v;
                        found = true;
                        break;
                    } else if (v != parent[u]) {
                        low[u] = minVal(low[u], disc[v]);
                    }
                    
                    node = node->next;
                }
                
                if (!found) {
                    stackTop--;
                    if (parent[u] != -1) {
                        low[parent[u]] = minVal(low[parent[u]], low[u]);
                        
                        // Check for bridge
                        if (low[u] > disc[parent[u]]) {
                            printf("Bridge: %d - %d\n", parent[u], u);
                        }
                        
                        // Check for articulation point
                        if (low[u] >= disc[parent[u]]) {
                            isAP[parent[u]] = true;
                        }
                    }
                }
            }
        }
    }
    
    // Check root nodes (special case for articulation points)
    for (int i = 0; i < V; i++) {
        if (parent[i] == -1) {
            int children = 0;
            Node *node = graph->adj[i];
            while (node) {
                if (parent[node->dest] == i) children++;
                node = node->next;
            }
            if (children >= 2) {
                isAP[i] = true;
            } else {
                isAP[i] = false;
            }
        }
    }
    
    printf("Articulation Points: ");
    bool found = false;
    for (int i = 0; i < V; i++) {
        if (isAP[i]) {
            printf("%d ", i);
            found = true;
        }
    }
    if (!found) printf("None");
    printf("\n");
    
    free(disc);
    free(low);
    free(parent);
    free(visited);
    free(isAP);
}

int main() {
    // Create a graph with SCCs
    /*
        0 --> 1 --> 2 --> 3
        ^    /|     |     |
        |   / |     v     v
        |  /  |     4 <-- 5
        | v   v
        6 <-- 7
    */
    
    Graph *graph = createGraph(8);
    addEdge(graph, 0, 1);
    addEdge(graph, 1, 2);
    addEdge(graph, 1, 6);
    addEdge(graph, 1, 7);
    addEdge(graph, 2, 3);
    addEdge(graph, 2, 4);
    addEdge(graph, 3, 5);
    addEdge(graph, 4, 2);  // Back edge creating SCC
    addEdge(graph, 5, 4);  // Back edge creating SCC
    addEdge(graph, 6, 0);  // Back edge creating SCC
    addEdge(graph, 7, 6);
    
    printf("=== KOSARAJU'S ALGORITHM ===\n");
    int numSCC1 = kosaraju(graph);
    printf("Total SCCs: %d\n", numSCC1);
    
    printf("\n=== TARJAN'S ALGORITHM ===\n");
    int numSCC2 = tarjan(graph);
    printf("Total SCCs: %d\n", numSCC2);
    
    freeGraph(graph);
    
    // Graph for articulation points and bridges
    printf("\n=== ARTICULATION POINTS AND BRIDGES ===\n");
    Graph *graph2 = createGraph(7);
    // Undirected graph (add both directions)
    addEdge(graph2, 0, 1); addEdge(graph2, 1, 0);
    addEdge(graph2, 1, 2); addEdge(graph2, 2, 1);
    addEdge(graph2, 2, 0); addEdge(graph2, 0, 2);
    addEdge(graph2, 1, 3); addEdge(graph2, 3, 1);
    addEdge(graph2, 3, 4); addEdge(graph2, 4, 3);
    addEdge(graph2, 4, 5); addEdge(graph2, 5, 4);
    addEdge(graph2, 5, 6); addEdge(graph2, 6, 5);
    addEdge(graph2, 6, 4); addEdge(graph2, 4, 6);
    
    findArticulationPointsAndBridges(graph2);
    
    freeGraph(graph2);
    
    return 0;
}
