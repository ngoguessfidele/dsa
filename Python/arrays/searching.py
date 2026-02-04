"""
Searching Algorithms in Python

This file contains implementations of various searching algorithms
with time complexity, space complexity, strengths, and weaknesses.
"""

import math

# ==================== LINEAR SEARCH ====================

"""
Linear Search
Time Complexity: O(n)
Space Complexity: O(1)

Strengths:
  - Simple to implement
  - Works on unsorted arrays
  - No preprocessing required
  - Good for small datasets
  - Works on any data structure

Weaknesses:
  - Slow for large datasets O(n)
  - Inefficient compared to binary search for sorted arrays
  - Checks every element in worst case

PSEUDOCODE:
LINEAR_SEARCH(arr, target):
  for i ← 0 to n-1 do
    if arr[i] = target then
      return i
    end if
  end for
  return -1
"""
def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1


# ==================== BINARY SEARCH ====================

"""
Binary Search (Iterative)
Time Complexity: O(log n)
Space Complexity: O(1)

Strengths:
  - Very fast O(log n)
  - Efficient for large sorted datasets
  - Constant space complexity
  - Predictable performance

Weaknesses:
  - Requires sorted array
  - Not suitable for linked lists
  - Preprocessing (sorting) may be expensive
  - Not good for frequently changing data

PSEUDOCODE:
BINARY_SEARCH(arr, target):
  left ← 0
  right ← n - 1
  while left ≤ right do
    mid ← (left + right) / 2
    if arr[mid] = target then
      return mid
    else if arr[mid] < target then
      left ← mid + 1
    else
      right ← mid - 1
    end if
  end while
  return -1
"""
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid = (left + right) // 2
        
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    
    return -1


"""
Binary Search (Recursive)
Time Complexity: O(log n)
Space Complexity: O(log n) for recursion stack

PSEUDOCODE:
BINARY_SEARCH_RECURSIVE(arr, target, left, right):
  if left > right then return -1
  mid ← (left + right) / 2
  if arr[mid] = target then return mid
  if arr[mid] < target then
    return BINARY_SEARCH_RECURSIVE(arr, target, mid+1, right)
  else
    return BINARY_SEARCH_RECURSIVE(arr, target, left, mid-1)
  end if
"""
def binary_search_recursive(arr, target, left=None, right=None):
    if left is None:
        left = 0
    if right is None:
        right = len(arr) - 1
    
    if left > right:
        return -1
    
    mid = (left + right) // 2
    
    if arr[mid] == target:
        return mid
    elif arr[mid] < target:
        return binary_search_recursive(arr, target, mid + 1, right)
    else:
        return binary_search_recursive(arr, target, left, mid - 1)


# ==================== JUMP SEARCH ====================

"""
Jump Search
Time Complexity: O(√n)
Space Complexity: O(1)

Strengths:
  - Better than linear search O(√n)
  - Good for large sorted arrays
  - Jump back only once
  - Works well when jumping is expensive

Weaknesses:
  - Requires sorted array
  - Not as fast as binary search
  - Block size selection affects performance
  - Not optimal for all cases

PSEUDOCODE:
JUMP_SEARCH(arr, target):
  n ← length(arr)
  step ← √n
  prev ← 0
  while arr[min(step, n)-1] < target do
    prev ← step
    step ← step + √n
    if prev ≥ n then return -1
  end while
  // Linear search in block
  while arr[prev] < target do
    prev++
    if prev = min(step, n) then return -1
  end while
  if arr[prev] = target then return prev
  return -1
"""
def jump_search(arr, target):
    n = len(arr)
    step = int(math.sqrt(n))
    prev = 0
    
    # Jump to find the block
    while arr[min(step, n) - 1] < target:
        prev = step
        step += int(math.sqrt(n))
        if prev >= n:
            return -1
    
    # Linear search in the block
    while arr[prev] < target:
        prev += 1
        if prev == min(step, n):
            return -1
    
    if arr[prev] == target:
        return prev
    
    return -1


# ==================== INTERPOLATION SEARCH ====================

"""
Interpolation Search
Time Complexity: O(log log n) for uniformly distributed data, O(n) worst case
Space Complexity: O(1)

Strengths:
  - Very fast for uniformly distributed data
  - Better than binary search for uniform distribution
  - O(log log n) average case

Weaknesses:
  - Requires sorted array
  - Poor performance for non-uniform distribution
  - O(n) worst case
  - Requires numeric keys

PSEUDOCODE:
INTERPOLATION_SEARCH(arr, target):
  low ← 0, high ← n - 1
  while low ≤ high AND target ≥ arr[low] AND target ≤ arr[high] do
    if low = high then
      if arr[low] = target then return low
      return -1
    end if
    // Estimate position using interpolation formula
    pos ← low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low])
    if arr[pos] = target then return pos
    if arr[pos] < target then low ← pos + 1
    else high ← pos - 1
  end while
  return -1
"""
def interpolation_search(arr, target):
    low, high = 0, len(arr) - 1
    
    while low <= high and target >= arr[low] and target <= arr[high]:
        if low == high:
            if arr[low] == target:
                return low
            return -1
        
        # Interpolation formula
        pos = low + int(((target - arr[low]) * (high - low)) / (arr[high] - arr[low]))
        
        if arr[pos] == target:
            return pos
        
        if arr[pos] < target:
            low = pos + 1
        else:
            high = pos - 1
    
    return -1


# ==================== EXPONENTIAL SEARCH ====================

"""
Exponential Search
Time Complexity: O(log n)
Space Complexity: O(1) iterative, O(log n) recursive binary search

Strengths:
  - Good for unbounded searches
  - Works well when element is near the beginning
  - Useful for infinite arrays

Weaknesses:
  - Requires sorted array
  - More comparisons than binary search for elements at the end

PSEUDOCODE:
EXPONENTIAL_SEARCH(arr, target):
  if arr[0] = target then return 0
  i ← 1
  while i < n AND arr[i] ≤ target do
    i ← i * 2
  end while
  return BINARY_SEARCH(arr, target, i/2, min(i, n-1))
"""
def exponential_search(arr, target):
    n = len(arr)
    
    if arr[0] == target:
        return 0
    
    # Find range for binary search
    i = 1
    while i < n and arr[i] <= target:
        i *= 2
    
    # Binary search in the found range
    left = i // 2
    right = min(i, n - 1)
    
    while left <= right:
        mid = (left + right) // 2
        
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    
    return -1


# ==================== TERNARY SEARCH ====================

"""
Ternary Search
Time Complexity: O(log₃ n)
Space Complexity: O(1) iterative, O(log n) recursive

Strengths:
  - Useful for finding maximum/minimum of unimodal function
  - Divides into 3 parts

Weaknesses:
  - More comparisons per iteration than binary search
  - Requires sorted array for searching

PSEUDOCODE:
TERNARY_SEARCH(arr, target):
  left ← 0, right ← n - 1
  while left ≤ right do
    mid1 ← left + (right - left) / 3
    mid2 ← right - (right - left) / 3
    if arr[mid1] = target then return mid1
    if arr[mid2] = target then return mid2
    if target < arr[mid1] then right ← mid1 - 1
    else if target > arr[mid2] then left ← mid2 + 1
    else left ← mid1 + 1, right ← mid2 - 1
  end while
  return -1
"""
def ternary_search(arr, target):
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid1 = left + (right - left) // 3
        mid2 = right - (right - left) // 3
        
        if arr[mid1] == target:
            return mid1
        if arr[mid2] == target:
            return mid2
        
        if target < arr[mid1]:
            right = mid1 - 1
        elif target > arr[mid2]:
            left = mid2 + 1
        else:
            left = mid1 + 1
            right = mid2 - 1
    
    return -1


# ==================== UTILITY FUNCTIONS ====================

def find_min(arr):
    """Find minimum element in array"""
    if not arr:
        return None
    min_val = arr[0]
    for i in range(1, len(arr)):
        if arr[i] < min_val:
            min_val = arr[i]
    return min_val


def find_max(arr):
    """Find maximum element in array"""
    if not arr:
        return None
    max_val = arr[0]
    for i in range(1, len(arr)):
        if arr[i] > max_val:
            max_val = arr[i]
    return max_val


# ==================== MAIN / DEMO ====================

def main():
    sorted_arr = [2, 3, 4, 10, 40, 50, 60, 70, 80, 90, 100]
    targets = [10, 50, 100, 5, 200]
    
    print("=== Searching Algorithms Demo ===\n")
    print(f"Sorted Array: {sorted_arr}\n")
    
    for target in targets:
        print(f"Searching for: {target}")
        print(f"  Linear Search: index {linear_search(sorted_arr, target)}")
        print(f"  Binary Search (Iterative): index {binary_search(sorted_arr, target)}")
        print(f"  Binary Search (Recursive): index {binary_search_recursive(sorted_arr, target)}")
        print(f"  Jump Search: index {jump_search(sorted_arr, target)}")
        print(f"  Interpolation Search: index {interpolation_search(sorted_arr, target)}")
        print(f"  Exponential Search: index {exponential_search(sorted_arr, target)}")
        print(f"  Ternary Search: index {ternary_search(sorted_arr, target)}")
        print()
    
    print(f"Minimum: {find_min(sorted_arr)}")
    print(f"Maximum: {find_max(sorted_arr)}")


if __name__ == "__main__":
    main()
