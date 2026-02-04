/*
Graph Implementation in C++

This file contains implementations of graph data structures
and algorithms including BFS, DFS, cycle detection, shortest paths,
minimum spanning trees, network flow, and strongly connected components.
*/

#include <iostream>
#include <vector>
#include <queue>
#include <stack>
#include <unordered_map>
#include <unordered_set>
#include <algorithm>
#include <climits>
#include <list>

using namespace std;

// ==================== GRAPH REPRESENTATION ====================

template <typename T>
class Graph {
protected:
    unordered_map<T, vector<pair<T, int>>> adj_list; // node -> [(neighbor, weight), ...]
    bool directed;

public:
    Graph(bool is_directed = false) : directed(is_directed) {}

    void addEdge(T u, T v, int weight = 1) {
        adj_list[u].push_back({v, weight});
        if (!directed) {
            adj_list[v].push_back({u, weight});
        }
    }

    void addVertex(T v) {
        if (adj_list.find(v) == adj_list.end()) {
            adj_list[v] = {};
        }
    }

    vector<T> getVertices() const {
        vector<T> vertices;
        for (const auto& pair : adj_list) {
            vertices.push_back(pair.first);
        }
        return vertices;
    }

    vector<pair<T, int>> getNeighbors(T v) const {
        if (adj_list.find(v) == adj_list.end()) {
            return {};
        }
        return adj_list.at(v);
    }

    bool hasVertex(T v) const {
        return adj_list.find(v) != adj_list.end();
    }

    bool hasEdge(T u, T v) const {
        if (adj_list.find(u) == adj_list.end()) return false;
        for (const auto& neighbor : adj_list.at(u)) {
            if (neighbor.first == v) return true;
        }
        return false;
    }

    int getEdgeWeight(T u, T v) const {
        if (adj_list.find(u) == adj_list.end()) return -1;
        for (const auto& neighbor : adj_list.at(u)) {
            if (neighbor.first == v) return neighbor.second;
        }
        return -1;
    }

    void print() const {
        for (const auto& pair : adj_list) {
            cout << pair.first << " -> ";
            for (const auto& neighbor : pair.second) {
                cout << "(" << neighbor.first << ", " << neighbor.second << ") ";
            }
            cout << endl;
        }
    }
};

// ==================== BREADTH-FIRST SEARCH (BFS) ====================

template <typename T>
vector<T> bfs(const Graph<T>& graph, T start) {
    vector<T> result;
    unordered_set<T> visited;
    queue<T> q;

    q.push(start);
    visited.insert(start);

    while (!q.empty()) {
        T current = q.front();
        q.pop();
        result.push_back(current);

        for (const auto& neighbor : graph.getNeighbors(current)) {
            if (visited.find(neighbor.first) == visited.end()) {
                visited.insert(neighbor.first);
                q.push(neighbor.first);
            }
        }
    }

    return result;
}

template <typename T>
unordered_map<T, T> bfsShortestPath(const Graph<T>& graph, T start) {
    unordered_map<T, T> parent;
    unordered_set<T> visited;
    queue<T> q;

    q.push(start);
    visited.insert(start);
    parent[start] = T(); // Default value indicates start node

    while (!q.empty()) {
        T current = q.front();
        q.pop();

        for (const auto& neighbor : graph.getNeighbors(current)) {
            if (visited.find(neighbor.first) == visited.end()) {
                visited.insert(neighbor.first);
                q.push(neighbor.first);
                parent[neighbor.first] = current;
            }
        }
    }

    return parent;
}

// ==================== DEPTH-FIRST SEARCH (DFS) ====================

template <typename T>
void dfsUtil(const Graph<T>& graph, T current, unordered_set<T>& visited, vector<T>& result) {
    visited.insert(current);
    result.push_back(current);

    for (const auto& neighbor : graph.getNeighbors(current)) {
        if (visited.find(neighbor.first) == visited.end()) {
            dfsUtil(graph, neighbor.first, visited, result);
        }
    }
}

template <typename T>
vector<T> dfs(const Graph<T>& graph, T start) {
    vector<T> result;
    unordered_set<T> visited;
    dfsUtil(graph, start, visited, result);
    return result;
}

template <typename T>
vector<vector<T>> dfsAllComponents(const Graph<T>& graph) {
    vector<vector<T>> components;
    unordered_set<T> visited;

    for (const T& vertex : graph.getVertices()) {
        if (visited.find(vertex) == visited.end()) {
            vector<T> component;
            dfsUtil(graph, vertex, visited, component);
            components.push_back(component);
        }
    }

    return components;
}

// ==================== CYCLE DETECTION ====================

template <typename T>
bool hasCycleDFS(const Graph<T>& graph, T current, unordered_set<T>& visited,
                 unordered_set<T>& rec_stack) {
    visited.insert(current);
    rec_stack.insert(current);

    for (const auto& neighbor : graph.getNeighbors(current)) {
        if (visited.find(neighbor.first) == visited.end()) {
            if (hasCycleDFS(graph, neighbor.first, visited, rec_stack)) {
                return true;
            }
        } else if (rec_stack.find(neighbor.first) != rec_stack.end()) {
            return true;
        }
    }

    rec_stack.erase(current);
    return false;
}

template <typename T>
bool hasCycle(const Graph<T>& graph) {
    unordered_set<T> visited;
    unordered_set<T> rec_stack;

    for (const T& vertex : graph.getVertices()) {
        if (visited.find(vertex) == visited.end()) {
            if (hasCycleDFS(graph, vertex, visited, rec_stack)) {
                return true;
            }
        }
    }

    return false;
}

// ==================== SHORTEST PATHS ====================

template <typename T>
unordered_map<T, int> dijkstra(const Graph<T>& graph, T start) {
    unordered_map<T, int> distances;
    priority_queue<pair<int, T>, vector<pair<int, T>>, greater<pair<int, T>>> pq;

    // Initialize distances
    for (const T& vertex : graph.getVertices()) {
        distances[vertex] = INT_MAX;
    }
    distances[start] = 0;

    pq.push({0, start});

    while (!pq.empty()) {
        auto [dist, current] = pq.top();
        pq.pop();

        if (dist > distances[current]) continue;

        for (const auto& neighbor : graph.getNeighbors(current)) {
            int new_dist = dist + neighbor.second;
            if (new_dist < distances[neighbor.first]) {
                distances[neighbor.first] = new_dist;
                pq.push({new_dist, neighbor.first});
            }
        }
    }

    return distances;
}

template <typename T>
vector<vector<int>> floydWarshall(const Graph<T>& graph) {
    vector<T> vertices = graph.getVertices();
    int n = vertices.size();
    vector<vector<int>> dist(n, vector<int>(n, INT_MAX));

    // Create vertex to index mapping
    unordered_map<T, int> vertex_to_index;
    for (int i = 0; i < n; ++i) {
        vertex_to_index[vertices[i]] = i;
        dist[i][i] = 0;
    }

    // Initialize distances
    for (const T& u : vertices) {
        for (const auto& neighbor : graph.getNeighbors(u)) {
            int u_idx = vertex_to_index[u];
            int v_idx = vertex_to_index[neighbor.first];
            dist[u_idx][v_idx] = neighbor.second;
        }
    }

    // Floyd-Warshall algorithm
    for (int k = 0; k < n; ++k) {
        for (int i = 0; i < n; ++i) {
            for (int j = 0; j < n; ++j) {
                if (dist[i][k] != INT_MAX && dist[k][j] != INT_MAX &&
                    dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
            }
        }
    }

    return dist;
}

// ==================== MINIMUM SPANNING TREE ====================

template <typename T>
class DisjointSet {
private:
    unordered_map<T, T> parent;
    unordered_map<T, int> rank;

public:
    void makeSet(T v) {
        parent[v] = v;
        rank[v] = 0;
    }

    T find(T v) {
        if (parent[v] != v) {
            parent[v] = find(parent[v]); // Path compression
        }
        return parent[v];
    }

    void unionSets(T u, T v) {
        T root_u = find(u);
        T root_v = find(v);

        if (root_u != root_v) {
            if (rank[root_u] < rank[root_v]) {
                parent[root_u] = root_v;
            } else if (rank[root_u] > rank[root_v]) {
                parent[root_v] = root_u;
            } else {
                parent[root_v] = root_u;
                rank[root_u]++;
            }
        }
    }
};

template <typename T>
vector<pair<T, pair<T, int>>> kruskalMST(const Graph<T>& graph) {
    vector<tuple<int, T, T>> edges;

    // Collect all edges
    for (const T& u : graph.getVertices()) {
        for (const auto& neighbor : graph.getNeighbors(u)) {
            // Avoid duplicate edges in undirected graph
            if (u < neighbor.first) {
                edges.push_back({neighbor.second, u, neighbor.first});
            }
        }
    }

    // Sort edges by weight
    sort(edges.begin(), edges.end());

    DisjointSet<T> ds;
    for (const T& vertex : graph.getVertices()) {
        ds.makeSet(vertex);
    }

    vector<pair<T, pair<T, int>>> mst;

    for (const auto& edge : edges) {
        auto [weight, u, v] = edge;
        if (ds.find(u) != ds.find(v)) {
            ds.unionSets(u, v);
            mst.push_back({u, {v, weight}});
        }
    }

    return mst;
}

template <typename T>
vector<pair<T, pair<T, int>>> primMST(const Graph<T>& graph) {
    vector<T> vertices = graph.getVertices();
    if (vertices.empty()) return {};

    unordered_set<T> in_mst;
    priority_queue<tuple<int, T, T>, vector<tuple<int, T, T>>, greater<tuple<int, T, T>>> pq;
    vector<pair<T, pair<T, int>>> mst;

    T start = vertices[0];
    in_mst.insert(start);

    // Add all edges from start vertex
    for (const auto& neighbor : graph.getNeighbors(start)) {
        pq.push({neighbor.second, start, neighbor.first});
    }

    while (!pq.empty() && in_mst.size() < vertices.size()) {
        auto [weight, u, v] = pq.top();
        pq.pop();

        if (in_mst.find(v) != in_mst.end()) continue;

        in_mst.insert(v);
        mst.push_back({u, {v, weight}});

        // Add edges from newly added vertex
        for (const auto& neighbor : graph.getNeighbors(v)) {
            if (in_mst.find(neighbor.first) == in_mst.end()) {
                pq.push({neighbor.second, v, neighbor.first});
            }
        }
    }

    return mst;
}

// ==================== NETWORK FLOW ====================

template <typename T>
class FlowNetwork : public Graph<T> {
private:
    unordered_map<T, unordered_map<T, int>> capacity;
    unordered_map<T, unordered_map<T, int>> flow;

public:
    FlowNetwork() : Graph<T>(true) {}

    void addEdge(T u, T v, int cap) {
        Graph<T>::addEdge(u, v, 0); // Add edge with 0 weight for residual graph
        capacity[u][v] = cap;
        capacity[v][u] = 0; // Reverse edge
        flow[u][v] = 0;
        flow[v][u] = 0;
    }

    int getResidualCapacity(T u, T v) {
        return capacity[u][v] - flow[u][v];
    }

    void augmentFlow(T u, T v, int f) {
        flow[u][v] += f;
        flow[v][u] -= f;
    }

    bool bfsFordFulkerson(T source, T sink, unordered_map<T, T>& parent) {
        unordered_set<T> visited;
        queue<T> q;

        q.push(source);
        visited.insert(source);
        parent[source] = T(); // Mark source

        while (!q.empty()) {
            T current = q.front();
            q.pop();

            for (const auto& neighbor : this->getNeighbors(current)) {
                T v = neighbor.first;
                if (visited.find(v) == visited.end() && getResidualCapacity(current, v) > 0) {
                    q.push(v);
                    visited.insert(v);
                    parent[v] = current;
                    if (v == sink) return true;
                }
            }
        }

        return false;
    }

    int fordFulkerson(T source, T sink) {
        int max_flow = 0;
        unordered_map<T, T> parent;

        while (bfsFordFulkerson(source, sink, parent)) {
            int path_flow = INT_MAX;

            // Find minimum residual capacity along the path
            for (T v = sink; v != source; v = parent[v]) {
                T u = parent[v];
                path_flow = min(path_flow, getResidualCapacity(u, v));
            }

            // Update flow along the path
            for (T v = sink; v != source; v = parent[v]) {
                T u = parent[v];
                augmentFlow(u, v, path_flow);
            }

            max_flow += path_flow;
        }

        return max_flow;
    }
};

// ==================== STRONGLY CONNECTED COMPONENTS ====================

template <typename T>
void dfsSCC(const Graph<T>& graph, T current, unordered_set<T>& visited, stack<T>& stk) {
    visited.insert(current);

    for (const auto& neighbor : graph.getNeighbors(current)) {
        if (visited.find(neighbor.first) == visited.end()) {
            dfsSCC(graph, neighbor.first, visited, stk);
        }
    }

    stk.push(current);
}

template <typename T>
void dfsTranspose(const Graph<T>& transpose, T current, unordered_set<T>& visited,
                  vector<T>& component) {
    visited.insert(current);
    component.push_back(current);

    for (const auto& neighbor : transpose.getNeighbors(current)) {
        if (visited.find(neighbor.first) == visited.end()) {
            dfsTranspose(transpose, neighbor.first, visited, component);
        }
    }
}

template <typename T>
vector<vector<T>> kosarajuSCC(const Graph<T>& graph) {
    stack<T> stk;
    unordered_set<T> visited;

    // First DFS: Fill stack with finishing times
    for (const T& vertex : graph.getVertices()) {
        if (visited.find(vertex) == visited.end()) {
            dfsSCC(graph, vertex, visited, stk);
        }
    }

    // Create transpose graph
    Graph<T> transpose(true);
    for (const T& u : graph.getVertices()) {
        for (const auto& neighbor : graph.getNeighbors(u)) {
            transpose.addEdge(neighbor.first, u);
        }
    }

    // Second DFS: Process in decreasing finishing time order
    visited.clear();
    vector<vector<T>> scc;

    while (!stk.empty()) {
        T vertex = stk.top();
        stk.pop();

        if (visited.find(vertex) == visited.end()) {
            vector<T> component;
            dfsTranspose(transpose, vertex, visited, component);
            scc.push_back(component);
        }
    }

    return scc;
}

// ==================== APPLICATIONS ====================

template <typename T>
bool isConnected(const Graph<T>& graph) {
    vector<T> vertices = graph.getVertices();
    if (vertices.empty()) return true;

    vector<T> traversal = bfs(graph, vertices[0]);
    return traversal.size() == vertices.size();
}

template <typename T>
vector<T> shortestPath(const Graph<T>& graph, T start, T end) {
    unordered_map<T, T> parent = bfsShortestPath(graph, start);
    vector<T> path;

    if (parent.find(end) == parent.end()) {
        return path; // Empty path if no path exists
    }

    T current = end;
    while (current != T()) {
        path.push_back(current);
        if (current == start) break;
        current = parent[current];
    }

    reverse(path.begin(), path.end());
    return path;
}

template <typename T>
int minimumSpanningTreeWeight(const Graph<T>& graph) {
    vector<pair<T, pair<T, int>>> mst = kruskalMST(graph);
    int weight = 0;
    for (const auto& edge : mst) {
        weight += edge.second.second;
    }
    return weight;
}

// ==================== MAIN / DEMO ====================

int main() {
    cout << "=== Graph Implementation Demo ===\n";

    // Create a sample graph
    Graph<char> graph(false); // Undirected graph

    graph.addEdge('A', 'B', 4);
    graph.addEdge('A', 'C', 2);
    graph.addEdge('B', 'C', 1);
    graph.addEdge('B', 'D', 5);
    graph.addEdge('C', 'D', 8);
    graph.addEdge('C', 'E', 10);
    graph.addEdge('D', 'E', 2);
    graph.addEdge('D', 'F', 6);
    graph.addEdge('E', 'F', 3);

    cout << "--- Graph Structure ---" << endl;
    graph.print();

    // BFS Demo
    cout << "\n--- BFS Traversal ---" << endl;
    vector<char> bfs_result = bfs(graph, 'A');
    cout << "BFS from A: ";
    for (char node : bfs_result) cout << node << " ";
    cout << endl;

    // DFS Demo
    cout << "\n--- DFS Traversal ---" << endl;
    vector<char> dfs_result = dfs(graph, 'A');
    cout << "DFS from A: ";
    for (char node : dfs_result) cout << node << " ";
    cout << endl;

    // Shortest Path Demo
    cout << "\n--- Shortest Path ---" << endl;
    vector<char> path = shortestPath(graph, 'A', 'F');
    cout << "Shortest path from A to F: ";
    if (path.empty()) {
        cout << "No path found";
    } else {
        for (size_t i = 0; i < path.size(); ++i) {
            cout << path[i];
            if (i < path.size() - 1) cout << " -> ";
        }
    }
    cout << endl;

    // Dijkstra Demo
    cout << "\n--- Dijkstra's Algorithm ---" << endl;
    unordered_map<char, int> distances = dijkstra(graph, 'A');
    cout << "Shortest distances from A:" << endl;
    for (const auto& pair : distances) {
        cout << "  " << pair.first << ": " << (pair.second == INT_MAX ? "INF" : to_string(pair.second)) << endl;
    }

    // MST Demo
    cout << "\n--- Minimum Spanning Tree ---" << endl;
    vector<pair<char, pair<char, int>>> mst = kruskalMST(graph);
    cout << "Kruskal's MST edges:" << endl;
    int total_weight = 0;
    for (const auto& edge : mst) {
        cout << "  " << edge.first << " -- " << edge.second.first << " (weight: " << edge.second.second << ")" << endl;
        total_weight += edge.second.second;
    }
    cout << "Total MST weight: " << total_weight << endl;

    // Cycle Detection Demo
    cout << "\n--- Cycle Detection ---" << endl;
    cout << "Graph has cycle: " << (hasCycle(graph) ? "Yes" : "No") << endl;

    // Connected Components Demo
    cout << "\n--- Connected Components ---" << endl;
    vector<vector<char>> components = dfsAllComponents(graph);
    cout << "Number of connected components: " << components.size() << endl;
    for (size_t i = 0; i < components.size(); ++i) {
        cout << "  Component " << i + 1 << ": ";
        for (char node : components[i]) cout << node << " ";
        cout << endl;
    }

    // Flow Network Demo
    cout << "\n--- Maximum Flow (Ford-Fulkerson) ---" << endl;
    FlowNetwork<char> flow_network;

    flow_network.addEdge('S', 'A', 10);
    flow_network.addEdge('S', 'C', 10);
    flow_network.addEdge('A', 'B', 4);
    flow_network.addEdge('A', 'C', 2);
    flow_network.addEdge('C', 'D', 9);
    flow_network.addEdge('B', 'T', 10);
    flow_network.addEdge('D', 'B', 6);
    flow_network.addEdge('D', 'T', 10);

    int max_flow = flow_network.fordFulkerson('S', 'T');
    cout << "Maximum flow from S to T: " << max_flow << endl;

    // Strongly Connected Components Demo
    cout << "\n--- Strongly Connected Components ---" << endl;
    Graph<char> directed_graph(true);

    directed_graph.addEdge('A', 'B');
    directed_graph.addEdge('B', 'C');
    directed_graph.addEdge('C', 'A');
    directed_graph.addEdge('B', 'D');
    directed_graph.addEdge('D', 'E');
    directed_graph.addEdge('E', 'D');

    vector<vector<char>> scc = kosarajuSCC(directed_graph);
    cout << "Strongly Connected Components:" << endl;
    for (size_t i = 0; i < scc.size(); ++i) {
        cout << "  SCC " << i + 1 << ": ";
        for (char node : scc[i]) cout << node << " ";
        cout << endl;
    }

    return 0;
}