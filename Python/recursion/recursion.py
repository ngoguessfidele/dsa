"""
Recursive Algorithms Implementation in Python
"""

from typing import List, Optional, Any, Dict
from functools import lru_cache


# ==================== FACTORIAL ====================

def factorial(n: int) -> int:
    """
    Calculate factorial of n
    Time Complexity: O(n)
    Space Complexity: O(n) due to recursion stack
    """
    if n < 0:
        raise ValueError("Factorial not defined for negative numbers")
    if n <= 1:
        return 1
    return n * factorial(n - 1)


# ==================== FIBONACCI ====================

def fibonacci(n: int) -> int:
    """
    Calculate nth Fibonacci number (naive recursive)
    Time Complexity: O(2^n)
    Space Complexity: O(n)
    """
    if n < 0:
        raise ValueError("Fibonacci not defined for negative numbers")
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)


def fibonacci_memo(n: int, memo: Dict[int, int] = None) -> int:
    """
    Fibonacci with memoization
    Time Complexity: O(n)
    Space Complexity: O(n)
    """
    if memo is None:
        memo = {}
    if n < 0:
        raise ValueError("Fibonacci not defined for negative numbers")
    if n <= 1:
        return n
    if n in memo:
        return memo[n]
    memo[n] = fibonacci_memo(n - 1, memo) + fibonacci_memo(n - 2, memo)
    return memo[n]


@lru_cache(maxsize=None)
def fibonacci_cached(n: int) -> int:
    """
    Fibonacci using Python's built-in LRU cache
    Time Complexity: O(n)
    Space Complexity: O(n)
    """
    if n < 0:
        raise ValueError("Fibonacci not defined for negative numbers")
    if n <= 1:
        return n
    return fibonacci_cached(n - 1) + fibonacci_cached(n - 2)


# ==================== BINARY SEARCH ====================

def binary_search_recursive(arr: List[int], target: int, left: int = None, right: int = None) -> int:
    """
    Recursive binary search
    Time Complexity: O(log n)
    Space Complexity: O(log n)
    """
    if left is None:
        left = 0
    if right is None:
        right = len(arr) - 1
    
    if left > right:
        return -1
    
    mid = left + (right - left) // 2
    
    if arr[mid] == target:
        return mid
    if arr[mid] > target:
        return binary_search_recursive(arr, target, left, mid - 1)
    return binary_search_recursive(arr, target, mid + 1, right)


# ==================== POWER ====================

def power(base: float, exponent: int) -> float:
    """
    Calculate base^exponent using recursion (fast exponentiation)
    Time Complexity: O(log n)
    Space Complexity: O(log n)
    """
    if exponent == 0:
        return 1
    if exponent < 0:
        return 1 / power(base, -exponent)
    
    half = power(base, exponent // 2)
    if exponent % 2 == 0:
        return half * half
    else:
        return base * half * half


# ==================== GCD (Greatest Common Divisor) ====================

def gcd(a: int, b: int) -> int:
    """
    Calculate GCD using Euclidean algorithm
    Time Complexity: O(log(min(a, b)))
    Space Complexity: O(log(min(a, b)))
    """
    if b == 0:
        return a
    return gcd(b, a % b)


def lcm(a: int, b: int) -> int:
    """Calculate LCM using GCD"""
    return (a // gcd(a, b)) * b


# ==================== SUM OF ARRAY ====================

def sum_array(arr: List[int], n: int = None) -> int:
    """
    Recursive sum of array elements
    Time Complexity: O(n)
    Space Complexity: O(n)
    """
    if n is None:
        n = len(arr)
    if n <= 0:
        return 0
    return arr[n - 1] + sum_array(arr, n - 1)


# ==================== REVERSE STRING ====================

def reverse_string(s: str) -> str:
    """
    Reverse a string recursively
    Time Complexity: O(n)
    Space Complexity: O(n)
    """
    if len(s) <= 1:
        return s
    return reverse_string(s[1:]) + s[0]


# ==================== PALINDROME CHECK ====================

def is_palindrome(s: str, start: int = 0, end: int = None) -> bool:
    """
    Check if string is palindrome
    Time Complexity: O(n)
    Space Complexity: O(n)
    """
    if end is None:
        end = len(s) - 1
    if start >= end:
        return True
    if s[start] != s[end]:
        return False
    return is_palindrome(s, start + 1, end - 1)


# ==================== TOWER OF HANOI ====================

def tower_of_hanoi(n: int, from_rod: str = 'A', to_rod: str = 'C', aux_rod: str = 'B', moves: List[str] = None) -> List[str]:
    """
    Solve Tower of Hanoi puzzle
    Time Complexity: O(2^n)
    Space Complexity: O(n)
    """
    if moves is None:
        moves = []
    
    if n == 0:
        return moves
    
    tower_of_hanoi(n - 1, from_rod, aux_rod, to_rod, moves)
    moves.append(f"Move disk {n} from {from_rod} to {to_rod}")
    tower_of_hanoi(n - 1, aux_rod, to_rod, from_rod, moves)
    
    return moves


# ==================== PERMUTATIONS ====================

def permutations(arr: List[Any], start: int = 0) -> List[List[Any]]:
    """
    Generate all permutations of an array
    Time Complexity: O(n! * n)
    Space Complexity: O(n)
    """
    result = []
    
    if start == len(arr):
        result.append(arr[:])
        return result
    
    for i in range(start, len(arr)):
        arr[start], arr[i] = arr[i], arr[start]
        result.extend(permutations(arr, start + 1))
        arr[start], arr[i] = arr[i], arr[start]  # backtrack
    
    return result


def string_permutations(s: str) -> List[str]:
    """Generate all permutations of a string"""
    return [''.join(p) for p in permutations(list(s))]


# ==================== SUBSETS ====================

def subsets(arr: List[Any], index: int = 0, current: List[Any] = None) -> List[List[Any]]:
    """
    Generate all subsets of an array
    Time Complexity: O(2^n)
    Space Complexity: O(n)
    """
    if current is None:
        current = []
    
    result = [current[:]]
    
    for i in range(index, len(arr)):
        current.append(arr[i])
        result.extend(subsets(arr, i + 1, current))
        current.pop()  # backtrack
    
    return result


# ==================== COMBINATIONS ====================

def combinations(arr: List[Any], k: int, start: int = 0, current: List[Any] = None) -> List[List[Any]]:
    """
    Generate all combinations of size k
    Time Complexity: O(C(n,k) * k)
    Space Complexity: O(k)
    """
    if current is None:
        current = []
    
    result = []
    
    if len(current) == k:
        result.append(current[:])
        return result
    
    for i in range(start, len(arr)):
        current.append(arr[i])
        result.extend(combinations(arr, k, i + 1, current))
        current.pop()  # backtrack
    
    return result


# ==================== MERGE SORT ====================

def merge_sort(arr: List[int]) -> List[int]:
    """
    Recursive merge sort
    Time Complexity: O(n log n)
    Space Complexity: O(n)
    """
    if len(arr) <= 1:
        return arr
    
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    
    return merge(left, right)


def merge(left: List[int], right: List[int]) -> List[int]:
    """Merge two sorted arrays"""
    result = []
    i = j = 0
    
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    
    result.extend(left[i:])
    result.extend(right[j:])
    return result


# ==================== QUICK SORT ====================

def quick_sort(arr: List[int], low: int = 0, high: int = None) -> List[int]:
    """
    Recursive quick sort
    Time Complexity: O(n log n) average, O(n^2) worst
    Space Complexity: O(log n)
    """
    if high is None:
        high = len(arr) - 1
    
    if low >= high:
        return arr
    
    pivot_index = partition(arr, low, high)
    quick_sort(arr, low, pivot_index - 1)
    quick_sort(arr, pivot_index + 1, high)
    
    return arr


def partition(arr: List[int], low: int, high: int) -> int:
    """Partition function for quick sort"""
    pivot = arr[high]
    i = low - 1
    
    for j in range(low, high):
        if arr[j] < pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1


# ==================== N-QUEENS PROBLEM ====================

def solve_n_queens(n: int) -> List[List[str]]:
    """
    Solve N-Queens problem using backtracking
    Time Complexity: O(n!)
    Space Complexity: O(n^2)
    """
    result = []
    board = [['.' for _ in range(n)] for _ in range(n)]
    
    def is_safe(row: int, col: int) -> bool:
        # Check row on left side
        for i in range(col):
            if board[row][i] == 'Q':
                return False
        
        # Check upper diagonal on left side
        i, j = row, col
        while i >= 0 and j >= 0:
            if board[i][j] == 'Q':
                return False
            i -= 1
            j -= 1
        
        # Check lower diagonal on left side
        i, j = row, col
        while i < n and j >= 0:
            if board[i][j] == 'Q':
                return False
            i += 1
            j -= 1
        
        return True
    
    def solve(col: int):
        if col >= n:
            result.append([''.join(row) for row in board])
            return
        
        for i in range(n):
            if is_safe(i, col):
                board[i][col] = 'Q'
                solve(col + 1)
                board[i][col] = '.'  # backtrack
    
    solve(0)
    return result


# ==================== FLOOD FILL ====================

def flood_fill(image: List[List[int]], sr: int, sc: int, new_color: int) -> List[List[int]]:
    """
    Flood fill algorithm (like paint bucket tool)
    Time Complexity: O(m * n)
    Space Complexity: O(m * n)
    """
    rows = len(image)
    cols = len(image[0])
    old_color = image[sr][sc]
    
    if old_color == new_color:
        return image
    
    def fill(row: int, col: int):
        if row < 0 or row >= rows or col < 0 or col >= cols:
            return
        if image[row][col] != old_color:
            return
        
        image[row][col] = new_color
        
        fill(row + 1, col)
        fill(row - 1, col)
        fill(row, col + 1)
        fill(row, col - 1)
    
    fill(sr, sc)
    return image


# ==================== FLATTEN NESTED LIST ====================

def flatten_list(nested: List[Any]) -> List[Any]:
    """
    Recursively flatten a nested list
    Time Complexity: O(n) where n is total elements
    Space Complexity: O(d) where d is max depth
    """
    result = []
    
    for item in nested:
        if isinstance(item, list):
            result.extend(flatten_list(item))
        else:
            result.append(item)
    
    return result


# ==================== DEEP CLONE ====================

def deep_clone(obj: Any) -> Any:
    """
    Deep clone an object recursively
    Time Complexity: O(n)
    Space Complexity: O(n)
    """
    if obj is None or not isinstance(obj, (list, dict)):
        return obj
    
    if isinstance(obj, list):
        return [deep_clone(item) for item in obj]
    
    if isinstance(obj, dict):
        return {key: deep_clone(value) for key, value in obj.items()}
    
    return obj


# ==================== TREE TRAVERSALS ====================

class TreeNode:
    def __init__(self, val: Any):
        self.val = val
        self.left: Optional['TreeNode'] = None
        self.right: Optional['TreeNode'] = None


def inorder_traversal(root: Optional[TreeNode]) -> List[Any]:
    """Inorder traversal (Left, Root, Right)"""
    if root is None:
        return []
    return inorder_traversal(root.left) + [root.val] + inorder_traversal(root.right)


def preorder_traversal(root: Optional[TreeNode]) -> List[Any]:
    """Preorder traversal (Root, Left, Right)"""
    if root is None:
        return []
    return [root.val] + preorder_traversal(root.left) + preorder_traversal(root.right)


def postorder_traversal(root: Optional[TreeNode]) -> List[Any]:
    """Postorder traversal (Left, Right, Root)"""
    if root is None:
        return []
    return postorder_traversal(root.left) + postorder_traversal(root.right) + [root.val]


# ==================== BINARY TREE HEIGHT ====================

def tree_height(root: Optional[TreeNode]) -> int:
    """
    Calculate height of a binary tree
    Time Complexity: O(n)
    Space Complexity: O(h) where h is height
    """
    if root is None:
        return -1
    return 1 + max(tree_height(root.left), tree_height(root.right))


# ==================== MAIN - DEMO ====================

if __name__ == "__main__":
    print("=== Recursive Algorithms Demo ===\n")
    
    # Factorial
    print(f"Factorial of 5: {factorial(5)}")
    
    # Fibonacci
    print(f"Fibonacci(10): {fibonacci(10)}")
    print(f"Fibonacci(30) with memoization: {fibonacci_memo(30)}")
    
    # Power
    print(f"2^10: {power(2, 10)}")
    
    # GCD
    print(f"GCD(48, 18): {gcd(48, 18)}")
    
    # Binary Search
    arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    print(f"Binary search for 7: index {binary_search_recursive(arr, 7)}")
    
    # Sum of array
    print(f"Sum of array: {sum_array(arr)}")
    
    # Palindrome
    print(f"Is 'radar' palindrome? {is_palindrome('radar')}")
    
    # Tower of Hanoi
    print(f"\nTower of Hanoi (3 disks):")
    for move in tower_of_hanoi(3):
        print(f"  {move}")
    
    # Permutations
    print(f"\nPermutations of 'ABC': {string_permutations('ABC')}")
    
    # Subsets
    print(f"\nSubsets of [1, 2, 3]: {subsets([1, 2, 3])}")
    
    # Merge Sort
    unsorted = [64, 34, 25, 12, 22, 11, 90]
    print(f"\nMerge sorted array: {merge_sort(unsorted)}")
    
    # N-Queens
    print(f"\nNumber of 4-Queens solutions: {len(solve_n_queens(4))}")
    
    # Flatten list
    nested = [1, [2, 3, [4, 5]], 6, [7, [8, [9]]]]
    print(f"\nFlattened list: {flatten_list(nested)}")
