"""
Segment Tree Implementation in Python

This file contains implementations of segment trees for range queries
and range updates, including sum, min, max, and custom operations.
"""


# ==================== BASIC SEGMENT TREE ====================

class SegmentTree:
    """
    Segment Tree for Range Sum Queries and Updates

    Strengths:
      - Fast range queries O(log n)
      - Fast point updates O(log n)
      - Space efficient O(n)
      - Supports various operations (sum, min, max, etc.)

    Weaknesses:
      - Static size (fixed array size)
      - More complex than simple arrays
      - Memory overhead for tree structure
    """

    def __init__(self, arr):
        self.n = len(arr)
        self.tree = [0] * (4 * self.n)
        self.build(arr, 0, 0, self.n - 1)

    def build(self, arr, node, start, end):
        """
        Build segment tree
        Time Complexity: O(n)
        """
        if start == end:
            self.tree[node] = arr[start]
            return

        mid = (start + end) // 2
        left_child = 2 * node + 1
        right_child = 2 * node + 2

        self.build(arr, left_child, start, mid)
        self.build(arr, right_child, mid + 1, end)

        self.tree[node] = self.tree[left_child] + self.tree[right_child]

    def update(self, idx, val, node=0, start=0, end=None):
        """
        Update element at index idx to value val
        Time Complexity: O(log n)
        """
        if end is None:
            end = self.n - 1

        if start == end:
            self.tree[node] = val
            return

        mid = (start + end) // 2
        left_child = 2 * node + 1
        right_child = 2 * node + 2

        if idx <= mid:
            self.update(idx, val, left_child, start, mid)
        else:
            self.update(idx, val, right_child, mid + 1, end)

        self.tree[node] = self.tree[left_child] + self.tree[right_child]

    def query(self, left, right, node=0, start=0, end=None):
        """
        Query sum in range [left, right]
        Time Complexity: O(log n)
        """
        if end is None:
            end = self.n - 1

        # Completely outside range
        if right < start or left > end:
            return 0

        # Completely inside range
        if left <= start and end <= right:
            return self.tree[node]

        # Partially inside range
        mid = (start + end) // 2
        left_child = 2 * node + 1
        right_child = 2 * node + 2

        left_sum = self.query(left, right, left_child, start, mid)
        right_sum = self.query(left, right, right_child, mid + 1, end)

        return left_sum + right_sum


# ==================== GENERIC SEGMENT TREE ====================

class GenericSegmentTree:
    """
    Generic Segment Tree supporting custom operations

    Supports operations like min, max, gcd, etc.
    """

    def __init__(self, arr, operation, identity_element):
        self.n = len(arr)
        self.tree = [identity_element] * (4 * self.n)
        self.operation = operation  # Function like min, max, lambda a,b: a+b, etc.
        self.identity = identity_element
        self.build(arr, 0, 0, self.n - 1)

    def build(self, arr, node, start, end):
        if start == end:
            self.tree[node] = arr[start]
            return

        mid = (start + end) // 2
        left_child = 2 * node + 1
        right_child = 2 * node + 2

        self.build(arr, left_child, start, mid)
        self.build(arr, right_child, mid + 1, end)

        self.tree[node] = self.operation(self.tree[left_child], self.tree[right_child])

    def update(self, idx, val, node=0, start=0, end=None):
        if end is None:
            end = self.n - 1

        if start == end:
            self.tree[node] = val
            return

        mid = (start + end) // 2
        left_child = 2 * node + 1
        right_child = 2 * node + 2

        if idx <= mid:
            self.update(idx, val, left_child, start, mid)
        else:
            self.update(idx, val, right_child, mid + 1, end)

        self.tree[node] = self.operation(self.tree[left_child], self.tree[right_child])

    def query(self, left, right, node=0, start=0, end=None):
        if end is None:
            end = self.n - 1

        if right < start or left > end:
            return self.identity

        if left <= start and end <= right:
            return self.tree[node]

        mid = (start + end) // 2
        left_child = 2 * node + 1
        right_child = 2 * node + 2

        left_result = self.query(left, right, left_child, start, mid)
        right_result = self.query(left, right, right_child, mid + 1, end)

        return self.operation(left_result, right_result)


# ==================== SEGMENT TREE WITH LAZY PROPAGATION ====================

class LazySegmentTree:
    """
    Segment Tree with Lazy Propagation for Range Updates

    Strengths:
      - Efficient range updates O(log n)
      - Efficient range queries O(log n)
      - Supports lazy propagation for updates
      - Good for multiple range updates

    Weaknesses:
      - More complex implementation
      - Higher memory usage
      - Only works for certain types of updates
    """

    def __init__(self, arr):
        self.n = len(arr)
        self.tree = [0] * (4 * self.n)
        self.lazy = [0] * (4 * self.n)
        self.build(arr, 0, 0, self.n - 1)

    def build(self, arr, node, start, end):
        if start == end:
            self.tree[node] = arr[start]
            return

        mid = (start + end) // 2
        left_child = 2 * node + 1
        right_child = 2 * node + 2

        self.build(arr, left_child, start, mid)
        self.build(arr, right_child, mid + 1, end)

        self.tree[node] = self.tree[left_child] + self.tree[right_child]

    def propagate(self, node, start, end):
        """Propagate lazy updates"""
        if self.lazy[node] != 0:
            self.tree[node] += (end - start + 1) * self.lazy[node]

            if start != end:
                self.lazy[2 * node + 1] += self.lazy[node]
                self.lazy[2 * node + 2] += self.lazy[node]

            self.lazy[node] = 0

    def update_range(self, left, right, val, node=0, start=0, end=None):
        """
        Update range [left, right] by adding val
        Time Complexity: O(log n)
        """
        if end is None:
            end = self.n - 1

        self.propagate(node, start, end)

        # Completely outside range
        if right < start or left > end:
            return

        # Completely inside range
        if left <= start and end <= right:
            self.lazy[node] += val
            self.propagate(node, start, end)
            return

        # Partially inside range
        mid = (start + end) // 2
        left_child = 2 * node + 1
        right_child = 2 * node + 2

        self.update_range(left, right, val, left_child, start, mid)
        self.update_range(left, right, val, right_child, mid + 1, end)

        self.tree[node] = self.tree[left_child] + self.tree[right_child]

    def query_range(self, left, right, node=0, start=0, end=None):
        """
        Query sum in range [left, right]
        Time Complexity: O(log n)
        """
        if end is None:
            end = self.n - 1

        self.propagate(node, start, end)

        if right < start or left > end:
            return 0

        if left <= start and end <= right:
            return self.tree[node]

        mid = (start + end) // 2
        left_child = 2 * node + 1
        right_child = 2 * node + 2

        left_sum = self.query_range(left, right, left_child, start, mid)
        right_sum = self.query_range(left, right, right_child, mid + 1, end)

        return left_sum + right_sum


# ==================== FENWICK TREE (BINARY INDEXED TREE) ====================

class FenwickTree:
    """
    Fenwick Tree (Binary Indexed Tree) for prefix sum queries

    Strengths:
      - Very space efficient O(n)
      - Fast prefix sum queries O(log n)
      - Fast point updates O(log n)
      - Simpler than segment tree

    Weaknesses:
      - Only supports prefix sum queries
      - No range updates (without modifications)
      - Less flexible than segment tree
    """

    def __init__(self, size):
        self.size = size
        self.tree = [0] * (size + 1)

    def update(self, idx, val):
        """
        Update element at index idx by adding val
        Time Complexity: O(log n)
        """
        idx += 1  # 1-based indexing
        while idx <= self.size:
            self.tree[idx] += val
            idx += idx & -idx  # Move to next index

    def query(self, idx):
        """
        Query prefix sum from 0 to idx
        Time Complexity: O(log n)
        """
        idx += 1  # 1-based indexing
        sum_val = 0
        while idx > 0:
            sum_val += self.tree[idx]
            idx -= idx & -idx  # Move to parent
        return sum_val

    def range_query(self, left, right):
        """
        Query sum in range [left, right]
        Time Complexity: O(log n)
        """
        return self.query(right) - self.query(left - 1)

    def build_from_array(self, arr):
        """Build Fenwick tree from array"""
        for i in range(len(arr)):
            self.update(i, arr[i])


# ==================== SPARSE TABLE ====================

class SparseTable:
    """
    Sparse Table for Range Minimum Queries (RMQ)

    Strengths:
      - Very fast range queries O(1)
      - Preprocessing time O(n log n)
      - Space efficient O(n log n)
      - Good for static arrays

    Weaknesses:
      - Only for static arrays (no updates)
      - Higher space usage than segment tree
      - Limited to idempotent operations
    """

    def __init__(self, arr, operation=min):
        self.n = len(arr)
        self.operation = operation
        self.log = [0] * (self.n + 1)

        # Precompute log values
        for i in range(2, self.n + 1):
            self.log[i] = self.log[i // 2] + 1

        # Build sparse table
        self.table = [[0] * (self.log[self.n] + 1) for _ in range(self.n)]

        # Base case
        for i in range(self.n):
            self.table[i][0] = arr[i]

        # Fill table
        for j in range(1, self.log[self.n] + 1):
            for i in range(self.n - (1 << j) + 1):
                left = self.table[i][j - 1]
                right = self.table[i + (1 << (j - 1))][j - 1]
                self.table[i][j] = self.operation(left, right)

    def query(self, left, right):
        """
        Query range [left, right]
        Time Complexity: O(1)
        """
        length = right - left + 1
        k = self.log[length]
        left_val = self.table[left][k]
        right_val = self.table[right - (1 << k) + 1][k]
        return self.operation(left_val, right_val)


# ==================== APPLICATIONS ====================

def count_inversions(arr):
    """
    Count inversions using Fenwick Tree
    Time Complexity: O(n log n)
    Space Complexity: O(n)
    """
    if not arr:
        return 0

    # Coordinate compression
    sorted_arr = sorted(set(arr))
    rank = {val: i for i, val in enumerate(sorted_arr)}

    fenwick = FenwickTree(len(sorted_arr))
    inversions = 0

    for num in reversed(arr):
        r = rank[num]
        # Count elements smaller than current that appear after it
        inversions += fenwick.query(r - 1)
        fenwick.update(r, 1)

    return inversions


def find_kth_smallest(arr, k):
    """
    Find k-th smallest element using counting
    Time Complexity: O(n + max_val)
    """
    if k < 1 or k > len(arr):
        return None

    max_val = max(arr)
    count = [0] * (max_val + 1)

    for num in arr:
        count[num] += 1

    for i in range(max_val + 1):
        k -= count[i]
        if k <= 0:
            return i

    return None


# ==================== MAIN / DEMO ====================

def main():
    print("=== Segment Tree Implementation Demo ===\n")

    # Basic Segment Tree Demo
    print("--- Basic Segment Tree (Sum) ---")
    arr = [1, 3, 5, 7, 9, 11]
    st = SegmentTree(arr)

    print(f"Array: {arr}")
    print(f"Sum of range [1, 3]: {st.query(1, 3)}")  # 3 + 5 + 7 = 15
    print(f"Sum of range [0, 5]: {st.query(0, 5)}")  # 1 + 3 + 5 + 7 + 9 + 11 = 36

    st.update(2, 10)  # Update index 2 to 10
    print(f"After updating index 2 to 10: {st.query(0, 5)}")  # 1 + 3 + 10 + 7 + 9 + 11 = 41

    # Generic Segment Tree Demo
    print("\n--- Generic Segment Tree (Min) ---")
    gst = GenericSegmentTree(arr, min, float('inf'))

    print(f"Array: {arr}")
    print(f"Min of range [1, 4]: {gst.query(1, 4)}")  # min(3, 5, 7, 9) = 3
    print(f"Min of range [0, 2]: {gst.query(0, 2)}")  # min(1, 3, 5) = 1

    gst.update(0, 0)  # Update index 0 to 0
    print(f"After updating index 0 to 0: {gst.query(0, 2)}")  # min(0, 3, 5) = 0

    # Lazy Segment Tree Demo
    print("\n--- Lazy Segment Tree (Range Updates) ---")
    lst = LazySegmentTree([1, 2, 3, 4, 5])

    print("Original array: [1, 2, 3, 4, 5]")
    print(f"Sum of range [0, 4]: {lst.query_range(0, 4)}")  # 15

    lst.update_range(1, 3, 2)  # Add 2 to range [1, 3]
    print("After adding 2 to range [1, 3]:")
    print(f"Sum of range [0, 4]: {lst.query_range(0, 4)}")  # 1 + (2+2) + (3+2) + (4+2) + 5 = 21
    print(f"Sum of range [1, 3]: {lst.query_range(1, 3)}")  # 4 + 5 + 6 = 15

    # Fenwick Tree Demo
    print("\n--- Fenwick Tree (Binary Indexed Tree) ---")
    ft = FenwickTree(6)
    values = [1, 3, 5, 7, 9, 11]

    for i, val in enumerate(values):
        ft.update(i, val)

    print(f"Array: {values}")
    print(f"Prefix sum up to index 2: {ft.query(2)}")  # 1 + 3 + 5 = 9
    print(f"Prefix sum up to index 5: {ft.query(5)}")  # 1 + 3 + 5 + 7 + 9 + 11 = 36
    print(f"Range sum [1, 3]: {ft.range_query(1, 3)}")  # 3 + 5 + 7 = 15

    # Sparse Table Demo
    print("\n--- Sparse Table (Range Min Query) ---")
    sp = SparseTable([7, 2, 3, 0, 5, 10, 3, 12, 18])

    print("Array: [7, 2, 3, 0, 5, 10, 3, 12, 18]")
    print(f"Min of range [0, 4]: {sp.query(0, 4)}")  # min(7, 2, 3, 0, 5) = 0
    print(f"Min of range [3, 7]: {sp.query(3, 7)}")  # min(0, 5, 10, 3, 12) = 0
    print(f"Min of range [6, 8]: {sp.query(6, 8)}")  # min(3, 12, 18) = 3

    # Applications Demo
    print("\n--- Applications ---")

    # Count inversions
    inv_arr = [8, 4, 2, 1]
    inversions = count_inversions(inv_arr)
    print(f"Inversions in {inv_arr}: {inversions}")  # Should be 6

    # Find k-th smallest
    kth_arr = [7, 10, 4, 3, 20, 15]
    k = 3
    kth = find_kth_smallest(kth_arr, k)
    print(f"{k}-th smallest in {kth_arr}: {kth}")  # Should be 7


if __name__ == "__main__":
    main()
