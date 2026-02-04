#include <stdio.h>

/*
 * Linear Search
 * Time Complexity: O(n) in worst and average case, O(1) best case
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Simple to implement
 *   - Works on unsorted arrays
 *   - No preprocessing required
 *   - Works on any data structure (arrays, linked lists)
 *   - Good for small datasets
 *   - Can find multiple occurrences easily
 * 
 * Weaknesses:
 *   - Slow for large datasets
 *   - Does not utilize any ordering in data
 *   - Inefficient compared to other search algorithms
 *
 * PSEUDOCODE:
 * -----------
 * LINEAR_SEARCH(arr, n, target):
 *   for i ← 0 to n-1 do
 *     if arr[i] = target then
 *       return i
 *     end if
 *   end for
 *   return -1
 */
int linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}

/*
 * Binary Search (Iterative)
 * Time Complexity: O(log n) in worst and average case, O(1) best case
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Very efficient for large sorted datasets
 *   - Logarithmic time complexity
 *   - No extra space needed (iterative version)
 *   - Predictable performance
 *   - Foundation for many other algorithms
 * 
 * Weaknesses:
 *   - Requires sorted array (preprocessing cost)
 *   - Not efficient for small arrays (linear search may be faster)
 *   - Only works on random-access data structures
 *   - Insertion/deletion requires re-sorting
 *
 * PSEUDOCODE:
 * -----------
 * BINARY_SEARCH(arr, n, target):
 *   left ← 0
 *   right ← n - 1
 *   while left <= right do
 *     mid ← left + (right - left) / 2
 *     if arr[mid] = target then
 *       return mid
 *     else if arr[mid] < target then
 *       left ← mid + 1
 *     else
 *       right ← mid - 1
 *     end if
 *   end while
 *   return -1
 */
int binarySearch(int arr[], int n, int target) {
    int left = 0, right = n - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return -1;
}

/*
 * Binary Search (Recursive)
 * Time Complexity: O(log n) in worst and average case, O(1) best case
 * Space Complexity: O(log n) due to recursion stack
 * 
 * Strengths:
 *   - Clean and elegant implementation
 *   - Easy to understand divide-and-conquer approach
 *   - Same efficiency as iterative version
 * 
 * Weaknesses:
 *   - Uses O(log n) stack space for recursion
 *   - Risk of stack overflow for very large arrays
 *   - Slightly slower due to function call overhead
 *   - Requires sorted array
 *
 * PSEUDOCODE:
 * -----------
 * BINARY_SEARCH_RECURSIVE(arr, left, right, target):
 *   if left <= right then
 *     mid ← left + (right - left) / 2
 *     if arr[mid] = target then
 *       return mid
 *     else if arr[mid] < target then
 *       return BINARY_SEARCH_RECURSIVE(arr, mid + 1, right, target)
 *     else
 *       return BINARY_SEARCH_RECURSIVE(arr, left, mid - 1, target)
 *     end if
 *   end if
 *   return -1
 */
int binarySearchRecursive(int arr[], int left, int right, int target) {
    if (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            return binarySearchRecursive(arr, mid + 1, right, target);
        } else {
            return binarySearchRecursive(arr, left, mid - 1, target);
        }
    }
    return -1;
}

/*
 * Jump Search
 * Time Complexity: O(√n) - optimal block size is √n
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Better than linear search for sorted arrays
 *   - Only jumps backward once (unlike binary search)
 *   - Good for systems where jumping back is costly
 *   - Works well when binary search is not suitable
 *   - Simpler to implement than binary search
 * 
 * Weaknesses:
 *   - Requires sorted array
 *   - Slower than binary search
 *   - Optimal only when jump size is √n
 *   - Not as widely used as binary search
 *
 * PSEUDOCODE:
 * -----------
 * JUMP_SEARCH(arr, n, target):
 *   step ← √n
 *   prev ← 0
 *   // Jump ahead
 *   while arr[min(step, n) - 1] < target do
 *     prev ← step
 *     step ← step + √n
 *     if prev >= n then
 *       return -1
 *   end while
 *   // Linear search in block
 *   while arr[prev] < target do
 *     prev ← prev + 1
 *     if prev = min(step, n) then
 *       return -1
 *   end while
 *   if arr[prev] = target then
 *     return prev
 *   return -1
 */
int jumpSearch(int arr[], int n, int target) {
    int step = 1;
    while (step * step < n) step++;
    
    int prev = 0;
    while (arr[(step < n ? step : n) - 1] < target) {
        prev = step;
        step += (int)(step);
        if (prev >= n) return -1;
    }
    
    while (arr[prev] < target) {
        prev++;
        if (prev == (step < n ? step : n)) return -1;
    }
    
    if (arr[prev] == target) return prev;
    return -1;
}

/*
 * Interpolation Search
 * Time Complexity: O(log log n) for uniformly distributed data, O(n) worst case
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Faster than binary search for uniformly distributed data
 *   - Uses value distribution to estimate position
 *   - Excellent for large, uniformly distributed datasets
 *   - O(log log n) is significantly faster than O(log n) for large n
 * 
 * Weaknesses:
 *   - Requires sorted array
 *   - Degrades to O(n) for non-uniform distributions
 *   - More complex implementation than binary search
 *   - Can perform poorly with clustered data
 *   - Requires numerical data for interpolation formula
 *
 * PSEUDOCODE:
 * -----------
 * INTERPOLATION_SEARCH(arr, n, target):
 *   low ← 0
 *   high ← n - 1
 *   while low <= high AND target >= arr[low] AND target <= arr[high] do
 *     if low = high then
 *       if arr[low] = target then return low
 *       return -1
 *     end if
 *     // Estimate position using interpolation formula
 *     pos ← low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low])
 *     if arr[pos] = target then
 *       return pos
 *     else if arr[pos] < target then
 *       low ← pos + 1
 *     else
 *       high ← pos - 1
 *     end if
 *   end while
 *   return -1
 */
int interpolationSearch(int arr[], int n, int target) {
    int low = 0, high = n - 1;
    
    while (low <= high && target >= arr[low] && target <= arr[high]) {
        if (low == high) {
            if (arr[low] == target) return low;
            return -1;
        }
        
        int pos = low + (((double)(high - low) / (arr[high] - arr[low])) * (target - arr[low]));
        
        if (arr[pos] == target) {
            return pos;
        } else if (arr[pos] < target) {
            low = pos + 1;
        } else {
            high = pos - 1;
        }
    }
    return -1;
}

/*
 * Find Minimum in Array
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 *
 * PSEUDOCODE:
 * -----------
 * FIND_MIN(arr, n):
 *   min ← arr[0]
 *   for i ← 1 to n-1 do
 *     if arr[i] < min then
 *       min ← arr[i]
 *   end for
 *   return min
 */
int findMin(int arr[], int n) {
    int min = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] < min) min = arr[i];
    }
    return min;
}

/*
 * Find Maximum in Array
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 *
 * PSEUDOCODE:
 * -----------
 * FIND_MAX(arr, n):
 *   max ← arr[0]
 *   for i ← 1 to n-1 do
 *     if arr[i] > max then
 *       max ← arr[i]
 *   end for
 *   return max
 */
int findMax(int arr[], int n) {
    int max = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > max) max = arr[i];
    }
    return max;
}

int main() {
    int arr[] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    int n = sizeof(arr) / sizeof(arr[0]);
    int target = 23;

    printf("Array: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\n");

    printf("Linear Search for %d: index %d\n", target, linearSearch(arr, n, target));
    printf("Binary Search for %d: index %d\n", target, binarySearch(arr, n, target));
    printf("Binary Search (Recursive) for %d: index %d\n", target, binarySearchRecursive(arr, 0, n - 1, target));
    printf("Interpolation Search for %d: index %d\n", target, interpolationSearch(arr, n, target));
    printf("Min: %d, Max: %d\n", findMin(arr, n), findMax(arr, n));

    return 0;
}
