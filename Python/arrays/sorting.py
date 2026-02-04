"""
Sorting Algorithms in Python

This file contains implementations of various sorting algorithms
with time complexity, space complexity, strengths, and weaknesses.
"""

# ==================== BUBBLE SORT ====================

"""
Bubble Sort
Time Complexity: O(n²) worst/average, O(n) best (when already sorted)
Space Complexity: O(1)

Strengths:
  - Simple to understand and implement
  - In-place sorting (no extra memory)
  - Stable sort (maintains relative order of equal elements)
  - Adaptive - O(n) when nearly sorted

Weaknesses:
  - Very slow for large datasets O(n²)
  - Not suitable for large unsorted arrays
  - Many swaps compared to other algorithms

PSEUDOCODE:
BUBBLE_SORT(arr):
  n ← length(arr)
  for i ← 0 to n-2 do
    swapped ← false
    for j ← 0 to n-i-2 do
      if arr[j] > arr[j+1] then
        SWAP(arr[j], arr[j+1])
        swapped ← true
      end if
    end for
    if not swapped then break
  end for
"""
def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr


# ==================== SELECTION SORT ====================

"""
Selection Sort
Time Complexity: O(n²) in all cases
Space Complexity: O(1)

Strengths:
  - Simple implementation
  - In-place sorting
  - Minimum number of swaps O(n)
  - Good for small arrays

Weaknesses:
  - Always O(n²) - not adaptive
  - Not stable (can change relative order)
  - Slow for large datasets

PSEUDOCODE:
SELECTION_SORT(arr):
  n ← length(arr)
  for i ← 0 to n-2 do
    minIdx ← i
    for j ← i+1 to n-1 do
      if arr[j] < arr[minIdx] then
        minIdx ← j
      end if
    end for
    if minIdx ≠ i then
      SWAP(arr[i], arr[minIdx])
    end if
  end for
"""
def selection_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        if min_idx != i:
            arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr


# ==================== INSERTION SORT ====================

"""
Insertion Sort
Time Complexity: O(n²) worst/average, O(n) best
Space Complexity: O(1)

Strengths:
  - Simple implementation
  - Efficient for small datasets
  - Adaptive - O(n) for nearly sorted arrays
  - Stable sort
  - In-place sorting
  - Online - can sort as data arrives

Weaknesses:
  - O(n²) worst case
  - Not suitable for large datasets
  - More writes than selection sort

PSEUDOCODE:
INSERTION_SORT(arr):
  for i ← 1 to n-1 do
    key ← arr[i]
    j ← i - 1
    while j ≥ 0 and arr[j] > key do
      arr[j+1] ← arr[j]
      j ← j - 1
    end while
    arr[j+1] ← key
  end for
"""
def insertion_sort(arr):
    n = len(arr)
    for i in range(1, n):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr


# ==================== MERGE SORT ====================

"""
Merge Sort
Time Complexity: O(n log n) in all cases
Space Complexity: O(n)

Strengths:
  - Guaranteed O(n log n) performance
  - Stable sort
  - Predictable performance
  - Good for linked lists
  - Parallelizable

Weaknesses:
  - O(n) extra space required
  - Slower for small arrays (overhead)
  - Not in-place
  - Not adaptive

PSEUDOCODE:
MERGE_SORT(arr, left, right):
  if left < right then
    mid ← (left + right) / 2
    MERGE_SORT(arr, left, mid)
    MERGE_SORT(arr, mid+1, right)
    MERGE(arr, left, mid, right)
  end if

MERGE(arr, left, mid, right):
  Create temp arrays L and R
  Copy data to L and R
  Merge L and R back into arr
"""
def merge(arr, left, mid, right):
    left_arr = arr[left:mid + 1]
    right_arr = arr[mid + 1:right + 1]
    
    i = j = 0
    k = left
    
    while i < len(left_arr) and j < len(right_arr):
        if left_arr[i] <= right_arr[j]:
            arr[k] = left_arr[i]
            i += 1
        else:
            arr[k] = right_arr[j]
            j += 1
        k += 1
    
    while i < len(left_arr):
        arr[k] = left_arr[i]
        i += 1
        k += 1
    
    while j < len(right_arr):
        arr[k] = right_arr[j]
        j += 1
        k += 1


def merge_sort(arr, left=None, right=None):
    if left is None:
        left = 0
    if right is None:
        right = len(arr) - 1
    
    if left < right:
        mid = (left + right) // 2
        merge_sort(arr, left, mid)
        merge_sort(arr, mid + 1, right)
        merge(arr, left, mid, right)
    
    return arr


# ==================== QUICK SORT ====================

"""
Quick Sort
Time Complexity: O(n log n) average, O(n²) worst case
Space Complexity: O(log n) for recursion stack

Strengths:
  - Very fast in practice O(n log n) average
  - In-place sorting
  - Cache-friendly
  - Tail-recursive optimization possible

Weaknesses:
  - O(n²) worst case (poor pivot selection)
  - Not stable
  - Not adaptive
  - Recursion can cause stack overflow

PSEUDOCODE:
QUICK_SORT(arr, low, high):
  if low < high then
    pi ← PARTITION(arr, low, high)
    QUICK_SORT(arr, low, pi-1)
    QUICK_SORT(arr, pi+1, high)
  end if

PARTITION(arr, low, high):
  pivot ← arr[high]
  i ← low - 1
  for j ← low to high-1 do
    if arr[j] < pivot then
      i ← i + 1
      SWAP(arr[i], arr[j])
    end if
  end for
  SWAP(arr[i+1], arr[high])
  return i + 1
"""
def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    
    for j in range(low, high):
        if arr[j] < pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1


def quick_sort(arr, low=None, high=None):
    if low is None:
        low = 0
    if high is None:
        high = len(arr) - 1
    
    if low < high:
        pi = partition(arr, low, high)
        quick_sort(arr, low, pi - 1)
        quick_sort(arr, pi + 1, high)
    
    return arr


# ==================== HEAP SORT ====================

"""
Heap Sort
Time Complexity: O(n log n) in all cases
Space Complexity: O(1)

Strengths:
  - Guaranteed O(n log n) performance
  - In-place sorting
  - No worst case scenario like Quick Sort
  - Good for finding k largest/smallest elements

Weaknesses:
  - Not stable
  - Not adaptive
  - Poor cache performance
  - Slower in practice than Quick Sort

PSEUDOCODE:
HEAP_SORT(arr):
  n ← length(arr)
  // Build max heap
  for i ← n/2 - 1 down to 0 do
    HEAPIFY(arr, n, i)
  end for
  // Extract elements
  for i ← n-1 down to 1 do
    SWAP(arr[0], arr[i])
    HEAPIFY(arr, i, 0)
  end for
"""
def heapify(arr, n, i):
    largest = i
    left = 2 * i + 1
    right = 2 * i + 2
    
    if left < n and arr[left] > arr[largest]:
        largest = left
    
    if right < n and arr[right] > arr[largest]:
        largest = right
    
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)


def heap_sort(arr):
    n = len(arr)
    
    # Build max heap
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    
    # Extract elements
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        heapify(arr, i, 0)
    
    return arr


# ==================== TIM SORT ====================

"""
Tim Sort
Time Complexity: O(n log n) worst case, O(n) best case (already sorted)
Space Complexity: O(n)

Strengths:
  - Hybrid algorithm combining Merge Sort and Insertion Sort
  - Stable sort
  - Adaptive: O(n) for nearly sorted arrays
  - Takes advantage of existing order in data (natural runs)
  - Used as default sort in Python, Java, and Android
  - Excellent real-world performance
  - Guaranteed O(n log n) worst case

Weaknesses:
  - Requires O(n) extra space
  - More complex implementation than simple sorts
  - Overhead may not be worth it for small arrays
  - Not in-place

PSEUDOCODE:
TIM_SORT(arr):
  RUN ← 32  // minimum run size
  n ← length(arr)
  
  // Sort individual runs using insertion sort
  for i ← 0 to n-1 step RUN do
    INSERTION_SORT_RANGE(arr, i, min(i + RUN - 1, n - 1))
  end for
  
  // Merge runs, doubling size each iteration
  size ← RUN
  while size < n do
    for left ← 0 to n-1 step 2*size do
      mid ← left + size - 1
      right ← min(left + 2*size - 1, n - 1)
      if mid < right then
        MERGE(arr, left, mid, right)
      end if
    end for
    size ← size * 2
  end while
"""

TIM_SORT_RUN = 32


def insertion_sort_range(arr, left, right):
    """Insertion sort for a specific range [left, right]"""
    for i in range(left + 1, right + 1):
        key = arr[i]
        j = i - 1
        while j >= left and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key


def tim_merge(arr, left, mid, right):
    """Merge function for Tim Sort"""
    left_arr = arr[left:mid + 1]
    right_arr = arr[mid + 1:right + 1]
    
    i = j = 0
    k = left
    
    while i < len(left_arr) and j < len(right_arr):
        if left_arr[i] <= right_arr[j]:
            arr[k] = left_arr[i]
            i += 1
        else:
            arr[k] = right_arr[j]
            j += 1
        k += 1
    
    while i < len(left_arr):
        arr[k] = left_arr[i]
        i += 1
        k += 1
    
    while j < len(right_arr):
        arr[k] = right_arr[j]
        j += 1
        k += 1


def tim_sort(arr):
    n = len(arr)
    
    # Sort individual subarrays of size RUN using insertion sort
    for i in range(0, n, TIM_SORT_RUN):
        insertion_sort_range(arr, i, min(i + TIM_SORT_RUN - 1, n - 1))
    
    # Start merging from size RUN, doubling the size each iteration
    size = TIM_SORT_RUN
    while size < n:
        # Pick starting point of left sub array
        for left in range(0, n, 2 * size):
            # Find ending point of left sub array (mid+1 is start of right)
            mid = left + size - 1
            right = min(left + 2 * size - 1, n - 1)
            
            # Merge sub arrays arr[left...mid] and arr[mid+1...right]
            if mid < right:
                tim_merge(arr, left, mid, right)
        
        size *= 2
    
    return arr


# ==================== COUNTING SORT ====================

"""
Counting Sort
Time Complexity: O(n + k) where k is the range of input
Space Complexity: O(k)

Strengths:
  - Linear time for small range
  - Stable sort
  - Very fast for specific use cases

Weaknesses:
  - Only works for integers
  - Requires known range
  - Space proportional to range

PSEUDOCODE:
COUNTING_SORT(arr):
  max ← maximum element in arr
  count ← array of size max + 1, all zeros
  
  for each num in arr do
    count[num]++
  end for
  
  idx ← 0
  for i ← 0 to max do
    while count[i] > 0 do
      arr[idx++] ← i
      count[i]--
    end while
  end for
  return arr
"""
def counting_sort(arr):
    if not arr:
        return arr
    
    min_val = min(arr)
    max_val = max(arr)
    range_val = max_val - min_val + 1
    count = [0] * range_val
    
    # Count occurrences
    for num in arr:
        count[num - min_val] += 1
    
    # Reconstruct array
    idx = 0
    for i in range(range_val):
        while count[i] > 0:
            arr[idx] = i + min_val
            idx += 1
            count[i] -= 1
    
    return arr


# ==================== RADIX SORT ====================

"""
Radix Sort
Time Complexity: O(d * (n + k)) where d is digits, k is base
Space Complexity: O(n + k)

Strengths:
  - Linear time for fixed-length integers
  - Stable sort
  - Fast for integers with few digits

Weaknesses:
  - Only works for integers/strings
  - Requires extra space

PSEUDOCODE:
RADIX_SORT(arr):
  max ← maximum element in arr
  for exp ← 1; max / exp > 0; exp ← exp * 10 do
    COUNTING_SORT_BY_DIGIT(arr, exp)
  end for
  return arr
"""
def counting_sort_by_digit(arr, exp):
    n = len(arr)
    output = [0] * n
    count = [0] * 10
    
    # Count occurrences of digits
    for i in range(n):
        digit = (arr[i] // exp) % 10
        count[digit] += 1
    
    # Cumulative count
    for i in range(1, 10):
        count[i] += count[i - 1]
    
    # Build output array
    for i in range(n - 1, -1, -1):
        digit = (arr[i] // exp) % 10
        output[count[digit] - 1] = arr[i]
        count[digit] -= 1
    
    # Copy to original
    for i in range(n):
        arr[i] = output[i]


def radix_sort(arr):
    if not arr:
        return arr
    
    max_val = max(arr)
    exp = 1
    
    while max_val // exp > 0:
        counting_sort_by_digit(arr, exp)
        exp *= 10
    
    return arr


# ==================== UTILITY FUNCTIONS ====================

def print_array(arr, message="Array"):
    print(f"{message}: {arr}")


# ==================== MAIN / DEMO ====================

def main():
    print("=== Sorting Algorithms Demo (Python) ===\n")
    
    test_cases = [
        [64, 34, 25, 12, 22, 11, 90],
        [5, 4, 3, 2, 1],
        [1, 2, 3, 4, 5],
        [3, 1, 4, 1, 5, 9, 2, 6]
    ]
    
    for original in test_cases:
        print(f"Original: {original}")
        
        arr = original.copy()
        bubble_sort(arr)
        print(f"Bubble Sort: {arr}")
        
        arr = original.copy()
        selection_sort(arr)
        print(f"Selection Sort: {arr}")
        
        arr = original.copy()
        insertion_sort(arr)
        print(f"Insertion Sort: {arr}")
        
        arr = original.copy()
        merge_sort(arr)
        print(f"Merge Sort: {arr}")
        
        arr = original.copy()
        quick_sort(arr)
        print(f"Quick Sort: {arr}")
        
        arr = original.copy()
        heap_sort(arr)
        print(f"Heap Sort: {arr}")
        
        arr = original.copy()
        tim_sort(arr)
        print(f"Tim Sort: {arr}")
        
        arr = original.copy()
        counting_sort(arr)
        print(f"Counting Sort: {arr}")
        
        arr = original.copy()
        radix_sort(arr)
        print(f"Radix Sort: {arr}")
        
        print()
    
    # Test with strings (for comparison-based sorts)
    print("--- Sorting Strings ---")
    str_array = ["banana", "apple", "cherry", "date"]
    print(f"Original: {str_array}")
    print(f"Bubble Sort: {bubble_sort(str_array.copy())}")
    print(f"Tim Sort: {tim_sort(str_array.copy())}")


if __name__ == "__main__":
    main()
