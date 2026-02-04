"""
Heap Implementation in Python

This file contains implementations of heap data structures
including binary heap, min-heap, max-heap, and heap sort.
"""


# ==================== BINARY HEAP ====================

class BinaryHeap:
    """
    Binary Heap (Min-Heap by default)

    Strengths:
      - Efficient access to min/max element O(1)
      - Efficient insert and delete O(log n)
      - Used in priority queues
      - Good for finding k largest/smallest elements

    Weaknesses:
      - No efficient search for arbitrary elements
      - Not stable
      - Extra memory for array storage
    """

    def __init__(self, is_min_heap=True):
        self.heap = []
        self.is_min_heap = is_min_heap

    def parent(self, i):
        """Get parent index"""
        return (i - 1) // 2

    def left_child(self, i):
        """Get left child index"""
        return 2 * i + 1

    def right_child(self, i):
        """Get right child index"""
        return 2 * i + 2

    def compare(self, a, b):
        """Compare elements based on heap type"""
        if self.is_min_heap:
            return a < b
        else:
            return a > b

    def heapify_up(self, i):
        """
        Heapify up (bubble up)
        Time Complexity: O(log n)
        """
        while i > 0:
            parent_idx = self.parent(i)
            if self.compare(self.heap[i], self.heap[parent_idx]):
                self.heap[i], self.heap[parent_idx] = self.heap[parent_idx], self.heap[i]
                i = parent_idx
            else:
                break

    def heapify_down(self, i):
        """
        Heapify down (bubble down)
        Time Complexity: O(log n)
        """
        size = len(self.heap)
        while True:
            left = self.left_child(i)
            right = self.right_child(i)
            smallest_or_largest = i

            # Find the smallest/largest among parent, left child, right child
            if left < size and self.compare(self.heap[left], self.heap[smallest_or_largest]):
                smallest_or_largest = left

            if right < size and self.compare(self.heap[right], self.heap[smallest_or_largest]):
                smallest_or_largest = right

            if smallest_or_largest != i:
                self.heap[i], self.heap[smallest_or_largest] = self.heap[smallest_or_largest], self.heap[i]
                i = smallest_or_largest
            else:
                break

    def insert(self, data):
        """
        Insert element into heap
        Time Complexity: O(log n)
        Space Complexity: O(1)
        """
        self.heap.append(data)
        self.heapify_up(len(self.heap) - 1)

    def extract_top(self):
        """
        Extract min/max element
        Time Complexity: O(log n)
        """
        if not self.heap:
            return None

        if len(self.heap) == 1:
            return self.heap.pop()

        # Swap root with last element
        top = self.heap[0]
        self.heap[0] = self.heap.pop()

        # Heapify down from root
        self.heapify_down(0)

        return top

    def peek(self):
        """
        Get min/max element without removing
        Time Complexity: O(1)
        """
        return self.heap[0] if self.heap else None

    def size(self):
        """Get heap size"""
        return len(self.heap)

    def is_empty(self):
        """Check if heap is empty"""
        return len(self.heap) == 0

    def build_heap(self, arr):
        """
        Build heap from array
        Time Complexity: O(n)
        """
        self.heap = arr[:]
        # Heapify from bottom up
        for i in range(len(self.heap) // 2 - 1, -1, -1):
            self.heapify_down(i)

    def __str__(self):
        return f"{'Min' if self.is_min_heap else 'Max'}Heap: {self.heap}"


# ==================== HEAP SORT ====================

def heap_sort(arr, ascending=True):
    """
    Heap Sort
    Time Complexity: O(n log n)
    Space Complexity: O(1) (in-place)

    PSEUDOCODE:
    HEAP_SORT(arr):
      n ← length(arr)

      // Build max heap (for ascending sort)
      for i ← n/2 - 1 down to 0 do
        HEAPIFY(arr, n, i)
      end for

      // Extract elements one by one
      for i ← n - 1 down to 1 do
        SWAP(arr[0], arr[i])
        HEAPIFY(arr, i, 0)
      end for
    """
    def heapify(arr, n, i):
        largest = i
        left = 2 * i + 1
        right = 2 * i + 2

        # Find largest among root, left child, right child
        if left < n and arr[left] > arr[largest]:
            largest = left

        if right < n and arr[right] > arr[largest]:
            largest = right

        # Swap and continue heapifying if root is not largest
        if largest != i:
            arr[i], arr[largest] = arr[largest], arr[i]
            heapify(arr, n, largest)

    n = len(arr)

    # Build max heap
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)

    # Extract elements one by one
    for i in range(n - 1, 0, -1):
        arr[i], arr[0] = arr[0], arr[i]  # Swap
        heapify(arr, i, 0)

    # For ascending sort, we're done
    # For descending sort, reverse the array
    if not ascending:
        arr.reverse()

    return arr


# ==================== PRIORITY QUEUE ====================

class PriorityQueue:
    """
    Priority Queue using Binary Heap

    Strengths:
      - Efficient insert and extract operations
      - Access to highest priority element
      - Flexible priority definition
      - Good for scheduling algorithms

    Weaknesses:
      - No efficient search for arbitrary elements
      - Not stable
      - Fixed priority comparison
    """

    def __init__(self, is_min_heap=True):
        self.heap = BinaryHeap(is_min_heap)

    def push(self, item):
        """Add item to priority queue"""
        self.heap.insert(item)

    def pop(self):
        """Remove and return highest priority item"""
        return self.heap.extract_top()

    def peek(self):
        """Get highest priority item without removing"""
        return self.heap.peek()

    def size(self):
        """Get size of priority queue"""
        return self.heap.size()

    def is_empty(self):
        """Check if priority queue is empty"""
        return self.heap.is_empty()

    def __str__(self):
        return str(self.heap)


# ==================== HEAP APPLICATIONS ====================

def find_k_largest(arr, k):
    """
    Find k largest elements using min-heap
    Time Complexity: O(n log k)
    Space Complexity: O(k)
    """
    if k <= 0 or k > len(arr):
        return []

    # Min-heap to keep track of k largest elements
    min_heap = BinaryHeap(is_min_heap=True)

    for num in arr:
        if min_heap.size() < k:
            min_heap.insert(num)
        elif num > min_heap.peek():
            min_heap.extract_top()
            min_heap.insert(num)

    # Extract elements from heap
    result = []
    while not min_heap.is_empty():
        result.append(min_heap.extract_top())

    return sorted(result, reverse=True)


def find_k_smallest(arr, k):
    """
    Find k smallest elements using max-heap
    Time Complexity: O(n log k)
    Space Complexity: O(k)
    """
    if k <= 0 or k > len(arr):
        return []

    # Max-heap to keep track of k smallest elements
    max_heap = BinaryHeap(is_min_heap=False)

    for num in arr:
        if max_heap.size() < k:
            max_heap.insert(num)
        elif num < max_heap.peek():
            max_heap.extract_top()
            max_heap.insert(num)

    # Extract elements from heap
    result = []
    while not max_heap.is_empty():
        result.append(max_heap.extract_top())

    return sorted(result)


def merge_k_sorted_arrays(arrays):
    """
    Merge k sorted arrays using min-heap
    Time Complexity: O(n log k) where n is total elements
    Space Complexity: O(k)
    """
    import heapq

    result = []
    heap = []

    # Initialize heap with first element from each array
    for i, arr in enumerate(arrays):
        if arr:
            heapq.heappush(heap, (arr[0], i, 0))  # (value, array_index, element_index)

    while heap:
        val, arr_idx, elem_idx = heapq.heappop(heap)
        result.append(val)

        # Add next element from the same array
        if elem_idx + 1 < len(arrays[arr_idx]):
            next_val = arrays[arr_idx][elem_idx + 1]
            heapq.heappush(heap, (next_val, arr_idx, elem_idx + 1))

    return result


# ==================== FIBONACCI HEAP (ADVANCED) ====================

class FibonacciHeap:
    """
    Fibonacci Heap - Advanced heap with better amortized complexity

    Strengths:
      - Better amortized time for decrease-key operation
      - Used in advanced algorithms like Dijkstra
      - Good for graphs with many vertices

    Weaknesses:
      - Complex implementation
      - High constant factors
      - More memory overhead
    """

    def __init__(self, is_min_heap=True):
        self.min_node = None
        self.total_nodes = 0
        self.is_min_heap = is_min_heap

    class Node:
        def __init__(self, data):
            self.data = data
            self.parent = None
            self.child = None
            self.left = self
            self.right = self
            self.degree = 0
            self.mark = False

    def compare(self, a, b):
        if self.is_min_heap:
            return a < b
        else:
            return a > b

    def insert(self, data):
        """Insert element - O(1) amortized"""
        new_node = self.Node(data)

        if self.min_node is None:
            self.min_node = new_node
        else:
            self._link_nodes(new_node, self.min_node)
            if self.compare(new_node.data, self.min_node.data):
                self.min_node = new_node

        self.total_nodes += 1
        return new_node

    def _link_nodes(self, a, b):
        """Link two nodes in circular doubly linked list"""
        a.left = b
        a.right = b.right
        b.right.left = a
        b.right = a

    def extract_min(self):
        """Extract minimum element - O(log n) amortized"""
        if self.min_node is None:
            return None

        min_node = self.min_node
        if min_node.child is not None:
            # Add children to root list
            child = min_node.child
            while True:
                next_child = child.right
                self._link_nodes(child, self.min_node)
                child.parent = None
                child = next_child
                if child == min_node.child:
                    break

        # Remove min_node from root list
        if min_node == min_node.right:
            self.min_node = None
        else:
            self.min_node = min_node.right
            min_node.left.right = min_node.right
            min_node.right.left = min_node.left
            self._consolidate()

        self.total_nodes -= 1
        return min_node.data

    def _consolidate(self):
        """Consolidate trees to maintain heap property"""
        # Implementation would require degree table and complex consolidation
        # This is a simplified version
        pass

    def peek(self):
        """Get minimum element without removing"""
        return self.min_node.data if self.min_node else None

    def size(self):
        return self.total_nodes

    def is_empty(self):
        return self.total_nodes == 0


# ==================== MAIN / DEMO ====================

def main():
    print("=== Heap Implementation Demo ===\n")

    # Binary Heap Demo
    print("--- Binary Heap ---")
    min_heap = BinaryHeap(is_min_heap=True)
    max_heap = BinaryHeap(is_min_heap=False)

    elements = [10, 20, 15, 30, 40, 25]

    print(f"Inserting elements: {elements}")
    for elem in elements:
        min_heap.insert(elem)
        max_heap.insert(elem)

    print(f"Min Heap: {min_heap}")
    print(f"Max Heap: {max_heap}")

    print(f"\nExtracting from Min Heap:")
    while not min_heap.is_empty():
        print(f"Extracted: {min_heap.extract_top()}")

    print(f"\nExtracting from Max Heap:")
    while not max_heap.is_empty():
        print(f"Extracted: {max_heap.extract_top()}")

    # Heap Sort Demo
    print("\n--- Heap Sort ---")
    arr = [64, 34, 25, 12, 22, 11, 90]
    print(f"Original array: {arr}")

    arr_copy = arr.copy()
    heap_sort(arr_copy, ascending=True)
    print(f"Heap Sort (ascending): {arr_copy}")

    arr_copy = arr.copy()
    heap_sort(arr_copy, ascending=False)
    print(f"Heap Sort (descending): {arr_copy}")

    # Priority Queue Demo
    print("\n--- Priority Queue ---")
    pq = PriorityQueue(is_min_heap=False)  # Max-heap priority queue

    tasks = [("Task A", 3), ("Task B", 1), ("Task C", 2), ("Task D", 5)]
    print("Adding tasks with priorities:")
    for task, priority in tasks:
        pq.push((priority, task))
        print(f"  Added: {task} (priority {priority})")

    print("\nProcessing tasks by priority:")
    while not pq.is_empty():
        priority, task = pq.pop()
        print(f"  Processed: {task} (priority {priority})")

    # Heap Applications
    print("\n--- Heap Applications ---")
    numbers = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5]

    print(f"Array: {numbers}")
    print(f"3 largest elements: {find_k_largest(numbers, 3)}")
    print(f"3 smallest elements: {find_k_smallest(numbers, 3)}")

    # Merge k sorted arrays
    arrays = [
        [1, 4, 7],
        [2, 5, 8],
        [3, 6, 9]
    ]
    print(f"\nMerging arrays: {arrays}")
    print(f"Merged result: {merge_k_sorted_arrays(arrays)}")

    # Build heap from array
    print("\n--- Build Heap from Array ---")
    arr = [3, 9, 2, 1, 4, 5]
    heap = BinaryHeap()
    heap.build_heap(arr)
    print(f"Built heap from {arr}: {heap}")


if __name__ == "__main__":
    main()
