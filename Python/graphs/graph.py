"""
Graph Implementation in Python

This file contains implementations of graph data structure
with adjacency list representation and common graph algorithms.
"""

from collections import defaultdict, deque


# ==================== GRAPH CLASS ====================

class Graph:
    """
    Graph using Adjacency List

    Strengths:
      - Space efficient for sparse graphs O(V + E)
      - Efficient iteration over neighbors
      - Fast edge insertion
      - Good for most real-world graphs

    Weaknesses:
      - O(V) to check if edge exists
      - Slower for dense graphs than adjacency matrix
      - Extra memory for edge list structure
    """

    def __init__(self, is_directed=False):
        self.adjacency_list = defaultdict(list)
        self.is_directed = is_directed

    # ==================== BASIC OPERATIONS ====================

    def add_vertex(self, vertex):
        """
        Add a vertex
        Time Complexity: O(1)
        """
        if vertex not in self.adjacency_list:
            self.adjacency_list[vertex] = []

    def add_edge(self, u, v, weight=1):
        """
        Add an edge
        Time Complexity: O(1)

        PSEUDOCODE:
        ADD_EDGE(u, v, weight):
          ADD_VERTEX(u)
          ADD_VERTEX(v)
          adjacencyList[u].append({vertex: v, weight: weight})
          if not directed then
            adjacencyList[v].append({vertex: u, weight: weight})
          end if
        """
        self.add_vertex(u)
        self.add_vertex(v)

        self.adjacency_list[u].append({'vertex': v, 'weight': weight})

        if not self.is_directed:
            self.adjacency_list[v].append({'vertex': u, 'weight': weight})

    def remove_edge(self, u, v):
        """
        Remove an edge
        Time Complexity: O(E)
        """
        if u in self.adjacency_list:
            self.adjacency_list[u] = [
                edge for edge in self.adjacency_list[u]
                if edge['vertex'] != v
            ]

        if not self.is_directed and v in self.adjacency_list:
            self.adjacency_list[v] = [
                edge for edge in self.adjacency_list[v]
                if edge['vertex'] != u
            ]

    def remove_vertex(self, vertex):
        """
        Remove a vertex
        Time Complexity: O(V + E)
        """
        if vertex not in self.adjacency_list:
            return

        # Remove all edges to this vertex
        for v in list(self.adjacency_list.keys()):
            self.adjacency_list[v] = [
                edge for edge in self.adjacency_list[v]
                if edge['vertex'] != vertex
            ]

        # Remove the vertex
        del self.adjacency_list[vertex]

    def has_edge(self, u, v):
        """
        Check if edge exists
        Time Complexity: O(E)
        """
        if u not in self.adjacency_list:
            return False
        return any(edge['vertex'] == v for edge in self.adjacency_list[u])

    def get_neighbors(self, vertex):
        """
        Get neighbors of a vertex
        Time Complexity: O(1)
        """
        return self.adjacency_list.get(vertex, [])

    def get_vertices(self):
        """
        Get all vertices
        """
        return list(self.adjacency_list.keys())

    def get_vertex_count(self):
        """
        Get number of vertices
        """
        return len(self.adjacency_list)

    def get_edge_count(self):
        """
        Get number of edges
        """
        count = sum(len(edges) for edges in self.adjacency_list.values())
        return count // 2 if not self.is_directed else count

    # ==================== GRAPH TRAVERSALS ====================

    def bfs(self, start):
        """
        Breadth-First Search
        Time Complexity: O(V + E)
        Space Complexity: O(V)

        PSEUDOCODE:
        BFS(start):
          visited ← empty set
          queue ← empty queue
          result ← empty list

          queue.enqueue(start)
          visited.add(start)

          while queue is not empty do
            vertex ← queue.dequeue()
            result.append(vertex)

            for each neighbor of vertex do
              if neighbor not in visited then
                visited.add(neighbor)
                queue.enqueue(neighbor)
              end if
            end for
          end while

          return result
        """
        visited = set()
        queue = deque([start])
        result = []

        visited.add(start)

        while queue:
            vertex = queue.popleft()
            result.append(vertex)

            for edge in self.get_neighbors(vertex):
                if edge['vertex'] not in visited:
                    visited.add(edge['vertex'])
                    queue.append(edge['vertex'])

        return result

    def dfs_iterative(self, start):
        """
        Depth-First Search (Iterative)
        Time Complexity: O(V + E)
        Space Complexity: O(V)

        PSEUDOCODE:
        DFS(start):
          visited ← empty set
          stack ← empty stack
          result ← empty list

          stack.push(start)

          while stack is not empty do
            vertex ← stack.pop()

            if vertex not in visited then
              visited.add(vertex)
              result.append(vertex)

              for each neighbor of vertex do
                if neighbor not in visited then
                  stack.push(neighbor)
                end if
              end for
            end if
          end while

          return result
        """
        visited = set()
        stack = [start]
        result = []

        while stack:
            vertex = stack.pop()

            if vertex not in visited:
                visited.add(vertex)
                result.append(vertex)

                for edge in self.get_neighbors(vertex):
                    if edge['vertex'] not in visited:
                        stack.append(edge['vertex'])

        return result

    def dfs_recursive(self, start, visited=None, result=None):
        """
        DFS Recursive
        Time Complexity: O(V + E)
        Space Complexity: O(V)
        """
        if visited is None:
            visited = set()
        if result is None:
            result = []

        visited.add(start)
        result.append(start)

        for edge in self.get_neighbors(start):
            if edge['vertex'] not in visited:
                self.dfs_recursive(edge['vertex'], visited, result)

        return result

    # ==================== PATH FINDING ====================

    def find_path(self, start, end):
        """
        Find path between two vertices using BFS
        Time Complexity: O(V + E)
        Space Complexity: O(V)
        """
        if start == end:
            return [start]

        visited = set()
        queue = deque([[start]])

        visited.add(start)

        while queue:
            path = queue.popleft()
            vertex = path[-1]

            for edge in self.get_neighbors(vertex):
                if edge['vertex'] not in visited:
                    new_path = path + [edge['vertex']]

                    if edge['vertex'] == end:
                        return new_path

                    visited.add(edge['vertex'])
                    queue.append(new_path)

        return None  # No path found

    def has_path(self, start, end):
        """
        Check if path exists between two vertices
        """
        return self.find_path(start, end) is not None

    def shortest_path(self, start, end):
        """
        Find shortest path using BFS (unweighted graph)
        Time Complexity: O(V + E)
        Space Complexity: O(V)
        """
        if start == end:
            return [start]

        visited = set()
        queue = deque([(start, [start])])

        visited.add(start)

        while queue:
            vertex, path = queue.popleft()

            for edge in self.get_neighbors(vertex):
                if edge['vertex'] not in visited:
                    new_path = path + [edge['vertex']]

                    if edge['vertex'] == end:
                        return new_path

                    visited.add(edge['vertex'])
                    queue.append((edge['vertex'], new_path))

        return None

    # ==================== CYCLE DETECTION ====================

    def has_cycle(self):
        """
        Detect cycle in graph
        Time Complexity: O(V + E)
        Space Complexity: O(V)

        PSEUDOCODE:
        HAS_CYCLE_DIRECTED():
          white ← all vertices (unvisited)
          gray ← empty set (currently visiting)
          black ← empty set (visited)

          for each vertex v in white do
            if DFS_CYCLE(v) then return true
          end for
          return false
        """
        if self.is_directed:
            return self._has_cycle_directed()
        else:
            return self._has_cycle_undirected()

    def _has_cycle_directed(self):
        white = set(self.get_vertices())  # Unvisited
        gray = set()  # Currently visiting
        black = set()  # Visited

        def dfs(vertex):
            white.discard(vertex)
            gray.add(vertex)

            for edge in self.get_neighbors(vertex):
                neighbor = edge['vertex']
                if neighbor in black:
                    continue
                if neighbor in gray:
                    return True  # Back edge found
                if dfs(neighbor):
                    return True

            gray.discard(vertex)
            black.add(vertex)
            return False

        for vertex in list(white):
            if dfs(vertex):
                return True

        return False

    def _has_cycle_undirected(self):
        visited = set()

        def dfs(vertex, parent):
            visited.add(vertex)

            for edge in self.get_neighbors(vertex):
                neighbor = edge['vertex']
                if neighbor not in visited:
                    if dfs(neighbor, vertex):
                        return True
                elif neighbor != parent:
                    return True  # Back edge found

            return False

        for vertex in self.get_vertices():
            if vertex not in visited:
                if dfs(vertex, None):
                    return True

        return False

    # ==================== TOPOLOGICAL SORT ====================

    def topological_sort(self):
        """
        Topological Sort (for directed acyclic graphs)
        Time Complexity: O(V + E)
        Space Complexity: O(V)
        """
        if not self.is_directed:
            raise ValueError("Topological sort only works for directed graphs")

        visited = set()
        stack = []

        def dfs(vertex):
            visited.add(vertex)

            for edge in self.get_neighbors(vertex):
                neighbor = edge['vertex']
                if neighbor not in visited:
                    dfs(neighbor)

            stack.append(vertex)

        for vertex in self.get_vertices():
            if vertex not in visited:
                dfs(vertex)

        return stack[::-1]  # Reverse to get topological order

    # ==================== CONNECTED COMPONENTS ====================

    def connected_components(self):
        """
        Find connected components (for undirected graph)
        Time Complexity: O(V + E)
        Space Complexity: O(V)
        """
        visited = set()
        components = []

        for vertex in self.get_vertices():
            if vertex not in visited:
                component = self.dfs_recursive(vertex)
                components.append(component)
                visited.update(component)

        return components

    def strongly_connected_components(self):
        """
        Find strongly connected components using Kosaraju's algorithm
        Time Complexity: O(V + E)
        Space Complexity: O(V)
        """
        if not self.is_directed:
            return self.connected_components()

        # First DFS to get finishing times
        visited = set()
        stack = []

        def dfs1(vertex):
            visited.add(vertex)
            for edge in self.get_neighbors(vertex):
                neighbor = edge['vertex']
                if neighbor not in visited:
                    dfs1(neighbor)
            stack.append(vertex)

        for vertex in self.get_vertices():
            if vertex not in visited:
                dfs1(vertex)

        # Transpose the graph
        transposed = Graph(is_directed=True)
        for u in self.get_vertices():
            for edge in self.get_neighbors(u):
                v = edge['vertex']
                transposed.add_edge(v, u, edge['weight'])

        # Second DFS on transposed graph in decreasing finish time order
        visited = set()
        scc = []

        def dfs2(vertex):
            visited.add(vertex)
            component = [vertex]
            for edge in transposed.get_neighbors(vertex):
                neighbor = edge['vertex']
                if neighbor not in visited:
                    component.extend(dfs2(neighbor))
            return component

        while stack:
            vertex = stack.pop()
            if vertex not in visited:
                component = dfs2(vertex)
                scc.append(component)

        return scc

    # ==================== MINIMUM SPANNING TREE ====================

    def kruskal_mst(self):
        """
        Kruskal's algorithm for Minimum Spanning Tree
        Time Complexity: O(E log E)
        Space Complexity: O(V + E)
        """
        if self.is_directed:
            raise ValueError("MST algorithms work for undirected graphs")

        # Union-Find structure
        parent = {vertex: vertex for vertex in self.get_vertices()}
        rank = {vertex: 0 for vertex in self.get_vertices()}

        def find(vertex):
            if parent[vertex] != vertex:
                parent[vertex] = find(parent[vertex])
            return parent[vertex]

        def union(u, v):
            root_u = find(u)
            root_v = find(v)

            if root_u != root_v:
                if rank[root_u] > rank[root_v]:
                    parent[root_v] = root_u
                elif rank[root_u] < rank[root_v]:
                    parent[root_u] = root_v
                else:
                    parent[root_v] = root_u
                    rank[root_u] += 1
                return True
            return False

        # Get all edges sorted by weight
        edges = []
        for u in self.get_vertices():
            for edge in self.get_neighbors(u):
                v = edge['vertex']
                if u < v:  # Avoid duplicate edges
                    edges.append((edge['weight'], u, v))

        edges.sort()

        mst = []
        for weight, u, v in edges:
            if union(u, v):
                mst.append((u, v, weight))

        return mst

    def prim_mst(self, start=None):
        """
        Prim's algorithm for Minimum Spanning Tree
        Time Complexity: O(V²) with adjacency list
        Space Complexity: O(V)
        """
        if self.is_directed:
            raise ValueError("MST algorithms work for undirected graphs")

        if not self.get_vertices():
            return []

        if start is None:
            start = self.get_vertices()[0]

        visited = set()
        mst = []
        min_heap = [(0, start, None)]  # (weight, vertex, parent)

        while min_heap:
            weight, vertex, parent = min(min_heap, key=lambda x: x[0])
            min_heap = [item for item in min_heap if item[1] != vertex]

            if vertex in visited:
                continue

            visited.add(vertex)

            if parent is not None:
                mst.append((parent, vertex, weight))

            for edge in self.get_neighbors(vertex):
                neighbor = edge['vertex']
                if neighbor not in visited:
                    min_heap.append((edge['weight'], neighbor, vertex))

        return mst

    # ==================== SHORTEST PATH ====================

    def dijkstra(self, start):
        """
        Dijkstra's algorithm for shortest paths
        Time Complexity: O((V + E) log V)
        Space Complexity: O(V)
        """
        import heapq

        distances = {vertex: float('inf') for vertex in self.get_vertices()}
        distances[start] = 0
        previous = {vertex: None for vertex in self.get_vertices()}

        pq = [(0, start)]  # (distance, vertex)

        while pq:
            current_distance, current_vertex = heapq.heappop(pq)

            if current_distance > distances[current_vertex]:
                continue

            for edge in self.get_neighbors(current_vertex):
                neighbor = edge['vertex']
                weight = edge['weight']
                distance = current_distance + weight

                if distance < distances[neighbor]:
                    distances[neighbor] = distance
                    previous[neighbor] = current_vertex
                    heapq.heappush(pq, (distance, neighbor))

        return distances, previous

    def bellman_ford(self, start):
        """
        Bellman-Ford algorithm for shortest paths (handles negative weights)
        Time Complexity: O(V * E)
        Space Complexity: O(V)
        """
        distances = {vertex: float('inf') for vertex in self.get_vertices()}
        distances[start] = 0
        previous = {vertex: None for vertex in self.get_vertices()}

        # Relax edges V-1 times
        for _ in range(len(self.get_vertices()) - 1):
            for u in self.get_vertices():
                for edge in self.get_neighbors(u):
                    v = edge['vertex']
                    weight = edge['weight']

                    if distances[u] != float('inf') and distances[u] + weight < distances[v]:
                        distances[v] = distances[u] + weight
                        previous[v] = u

        # Check for negative cycles
        for u in self.get_vertices():
            for edge in self.get_neighbors(u):
                v = edge['vertex']
                weight = edge['weight']

                if distances[u] != float('inf') and distances[u] + weight < distances[v]:
                    raise ValueError("Graph contains negative cycle")

        return distances, previous

    # ==================== NETWORK FLOW ====================

    def edmonds_karp(self, source, sink):
        """
        Edmonds-Karp algorithm (Ford-Fulkerson with BFS) for maximum flow
        Time Complexity: O(V * E^2)
        Space Complexity: O(V^2)
        """
        # Create residual graph as adjacency matrix for simplicity
        vertices = list(self.get_vertices())
        vertex_index = {v: i for i, v in enumerate(vertices)}
        n = len(vertices)

        if source not in vertex_index or sink not in vertex_index:
            return 0

        source_idx = vertex_index[source]
        sink_idx = vertex_index[sink]

        # Initialize residual capacity matrix
        residual = [[0] * n for _ in range(n)]

        # Build capacity matrix from graph
        for u in vertices:
            for edge in self.get_neighbors(u):
                v = edge['vertex']
                if v in vertex_index:
                    u_idx = vertex_index[u]
                    v_idx = vertex_index[v]
                    residual[u_idx][v_idx] = edge['weight']

        parent = [-1] * n
        max_flow = 0

        def bfs():
            """Find augmenting path using BFS"""
            visited = [False] * n
            queue = []

            queue.append(source_idx)
            visited[source_idx] = True
            parent[source_idx] = -1

            while queue:
                u = queue.pop(0)

                for v in range(n):
                    if not visited[v] and residual[u][v] > 0:
                        queue.append(v)
                        parent[v] = u
                        visited[v] = True

                        if v == sink_idx:
                            return True

            return False

        # Find augmenting paths
        while bfs():
            # Find minimum residual capacity along path
            path_flow = float('inf')
            v = sink_idx

            while v != source_idx:
                u = parent[v]
                path_flow = min(path_flow, residual[u][v])
                v = u

            # Update residual capacities
            v = sink_idx
            while v != source_idx:
                u = parent[v]
                residual[u][v] -= path_flow
                residual[v][u] += path_flow
                v = u

            max_flow += path_flow

        return max_flow

    def dinic_max_flow(self, source, sink):
        """
        Dinic's algorithm for maximum flow
        Time Complexity: O(V^2 * E)
        Space Complexity: O(V^2)
        """
        vertices = list(self.get_vertices())
        vertex_index = {v: i for i, v in enumerate(vertices)}
        n = len(vertices)

        if source not in vertex_index or sink not in vertex_index:
            return 0

        source_idx = vertex_index[source]
        sink_idx = vertex_index[sink]

        # Initialize capacity and flow matrices
        capacity = [[0] * n for _ in range(n)]
        flow = [[0] * n for _ in range(n)]

        # Build capacity matrix
        for u in vertices:
            for edge in self.get_neighbors(u):
                v = edge['vertex']
                if v in vertex_index:
                    u_idx = vertex_index[u]
                    v_idx = vertex_index[v]
                    capacity[u_idx][v_idx] = edge['weight']

        level = [-1] * n
        ptr = [0] * n

        def bfs_level_graph():
            """Build level graph using BFS"""
            level[:] = [-1] * n
            level[source_idx] = 0
            queue = [source_idx]

            i = 0
            while i < len(queue):
                u = queue[i]
                i += 1

                for v in range(n):
                    if level[v] < 0 and capacity[u][v] - flow[u][v] > 0:
                        level[v] = level[u] + 1
                        queue.append(v)

            return level[sink_idx] >= 0

        def dfs_blocking_flow(u, min_capacity):
            """DFS for blocking flow"""
            if min_capacity == 0:
                return 0
            if u == sink_idx:
                return min_capacity

            for i in range(ptr[u], n):
                ptr[u] = i
                v = i

                if level[v] == level[u] + 1 and capacity[u][v] - flow[u][v] > 0:
                    pushed = dfs_blocking_flow(v, min(min_capacity, capacity[u][v] - flow[u][v]))

                    if pushed > 0:
                        flow[u][v] += pushed
                        flow[v][u] -= pushed
                        return pushed

            return 0

        max_flow = 0

        while bfs_level_graph():
            ptr[:] = [0] * n
            while True:
                pushed = dfs_blocking_flow(source_idx, float('inf'))
                if pushed == 0:
                    break
                max_flow += pushed

        return max_flow

    def min_cut(self, source, sink):
        """
        Find minimum cut using max flow
        Time Complexity: O(V * E^2)
        Space Complexity: O(V)
        """
        # Run max flow to get residual graph
        max_flow = self.edmonds_karp(source, sink)

        # Find reachable vertices from source in residual graph
        # (This is a simplified version - would need full residual graph implementation)
        visited = set()
        queue = [source]

        while queue:
            u = queue.pop(0)
            if u in visited:
                continue
            visited.add(u)

            for edge in self.get_neighbors(u):
                v = edge['vertex']
                # In residual graph, we can reach v if there's residual capacity
                # This is simplified - actual implementation would need residual tracking
                if v not in visited:
                    queue.append(v)

        # Min cut is the edges from visited to unvisited vertices
        min_cut_edges = []
        for u in visited:
            for edge in self.get_neighbors(u):
                v = edge['vertex']
                if v not in visited:
                    min_cut_edges.append((u, v, edge['weight']))

        return max_flow, min_cut_edges

    # ==================== BIPARTITE MATCHING ====================

    def bipartite_matching(self):
        """
        Maximum bipartite matching using DFS
        Assumes graph is bipartite with parts A and B
        Time Complexity: O(V * E)
        Space Complexity: O(V)
        """
        # This is a simplified implementation
        # In practice, you'd need to identify the two partitions
        # For now, assume vertices starting with 'A' are one partition

        vertices = self.get_vertices()
        partition_a = [v for v in vertices if str(v).startswith('A')]
        partition_b = [v for v in vertices if not str(v).startswith('A')]

        if not partition_a or not partition_b:
            return 0

        # Create adjacency matrix for matching
        n = len(partition_a)
        m = len(partition_b)
        adj = [[0] * m for _ in range(n)]

        vertex_to_a = {v: i for i, v in enumerate(partition_a)}
        vertex_to_b = {v: i for i, v in enumerate(partition_b)}

        for u in partition_a:
            for edge in self.get_neighbors(u):
                v = edge['vertex']
                if v in vertex_to_b:
                    adj[vertex_to_a[u]][vertex_to_b[v]] = 1

        # Hopcroft-Karp or DFS-based matching would go here
        # Simplified DFS-based matching
        match_b = [-1] * m
        visited = [False] * m

        def dfs(u):
            for v in range(m):
                if adj[u][v] and not visited[v]:
                    visited[v] = True
                    if match_b[v] == -1 or dfs(match_b[v]):
                        match_b[v] = u
                        return True
            return False

        matching = 0
        for u in range(n):
            visited = [False] * m
            if dfs(u):
                matching += 1

        return matching

    # ==================== UTILITY METHODS ====================

    def print_graph(self):
        """Print the adjacency list"""
        for vertex in sorted(self.get_vertices()):
            neighbors = [f"{edge['vertex']}({edge['weight']})" for edge in self.get_neighbors(vertex)]
            print(f"{vertex}: {neighbors}")

    def __str__(self):
        return f"Graph(vertices={self.get_vertex_count()}, edges={self.get_edge_count()}, directed={self.is_directed})"


# ==================== MAIN / DEMO ====================

def main():
    print("=== Graph Demo ===\n")

    # Create undirected graph
    print("--- Undirected Graph ---")
    g = Graph(is_directed=False)

    # Add edges
    edges = [('A', 'B', 4), ('A', 'C', 2), ('B', 'C', 1), ('B', 'D', 5), ('C', 'D', 8), ('C', 'E', 10), ('D', 'E', 2)]
    for u, v, w in edges:
        g.add_edge(u, v, w)

    print("Graph structure:")
    g.print_graph()

    print(f"\nVertices: {g.get_vertices()}")
    print(f"Vertex count: {g.get_vertex_count()}")
    print(f"Edge count: {g.get_edge_count()}")

    print(f"\nBFS from A: {g.bfs('A')}")
    print(f"DFS from A (iterative): {g.dfs_iterative('A')}")
    print(f"DFS from A (recursive): {g.dfs_recursive('A')}")

    print(f"\nPath from A to E: {g.find_path('A', 'E')}")
    print(f"Shortest path from A to E: {g.shortest_path('A', 'E')}")

    print(f"Has cycle: {g.has_cycle()}")
    print(f"Connected components: {g.connected_components()}")

    # MST
    mst_kruskal = g.kruskal_mst()
    mst_prim = g.prim_mst('A')
    print(f"\nMST (Kruskal): {mst_kruskal}")
    print(f"MST (Prim): {mst_prim}")

    # Shortest paths
    distances, _ = g.dijkstra('A')
    print(f"\nShortest distances from A: {distances}")

    # Network Flow Demo
    print("\n--- Network Flow ---")
    flow_graph = Graph(is_directed=True)

    # Add flow network edges (capacity as weight)
    flow_edges = [('S', 'A', 10), ('S', 'C', 10), ('A', 'B', 4), ('A', 'C', 2),
                  ('C', 'D', 9), ('B', 'T', 10), ('D', 'B', 6), ('D', 'T', 10)]
    for u, v, cap in flow_edges:
        flow_graph.add_edge(u, v, cap)

    print("Flow network:")
    flow_graph.print_graph()

    max_flow = flow_graph.edmonds_karp('S', 'T')
    print(f"\nMaximum flow from S to T (Edmonds-Karp): {max_flow}")

    max_flow_dinic = flow_graph.dinic_max_flow('S', 'T')
    print(f"Maximum flow from S to T (Dinic's): {max_flow_dinic}")

    # Bipartite Matching Demo
    print("\n--- Bipartite Matching ---")
    bipartite_graph = Graph(is_directed=True)

    # A1-A3 connect to B1-B3
    matching_edges = [('A1', 'B1'), ('A1', 'B2'), ('A2', 'B2'), ('A2', 'B3'), ('A3', 'B1')]
    for u, v in matching_edges:
        bipartite_graph.add_edge(u, v)

    print("Bipartite graph:")
    bipartite_graph.print_graph()

    matching = bipartite_graph.bipartite_matching()
    print(f"Maximum bipartite matching: {matching}")

    # Create directed graph
    print("\n--- Directed Graph ---")
    dg = Graph(is_directed=True)

    # Add directed edges
    directed_edges = [('A', 'B'), ('A', 'C'), ('B', 'D'), ('C', 'D'), ('D', 'E')]
    for u, v in directed_edges:
        dg.add_edge(u, v)

    print("Directed graph structure:")
    dg.print_graph()

    print(f"Has cycle: {dg.has_cycle()}")
    print(f"Topological sort: {dg.topological_sort()}")

    # Strongly connected components
    scc_graph = Graph(is_directed=True)
    scc_edges = [('A', 'B'), ('B', 'C'), ('C', 'A'), ('D', 'E')]
    for u, v in scc_edges:
        scc_graph.add_edge(u, v)

    print(f"\nSCC Graph: {scc_edges}")
    print(f"Strongly connected components: {scc_graph.strongly_connected_components()}")


if __name__ == "__main__":
    main()
