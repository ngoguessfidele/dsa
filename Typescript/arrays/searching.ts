/**
 * Searching Algorithms in TypeScript
 * 
 * This file contains implementations of various searching algorithms
 * with proper type annotations.
 */

// ==================== LINEAR SEARCH ====================

/**
 * Linear Search
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Works on unsorted arrays
 *   - Simple implementation
 *   - No preprocessing required
 * 
 * Weaknesses:
 *   - Slow for large datasets
 *   - Not efficient for sorted data
 * 
 * PSEUDOCODE:
 * LINEAR_SEARCH(arr, target):
 *   for i ← 0 to n - 1 do
 *     if arr[i] = target then
 *       return i
 *     end if
 *   end for
 *   return -1
 */
function linearSearch<T>(arr: T[], target: T): number {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}

// ==================== BINARY SEARCH ====================

/**
 * Binary Search (Iterative)
 * Time Complexity: O(log n)
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Very fast O(log n)
 *   - Efficient for large sorted arrays
 *   - Low memory usage
 * 
 * Weaknesses:
 *   - Requires sorted array
 *   - Not suitable for linked lists
 * 
 * PSEUDOCODE:
 * BINARY_SEARCH(arr, target):
 *   left ← 0
 *   right ← n - 1
 *   
 *   while left ≤ right do
 *     mid ← left + (right - left) / 2
 *     if arr[mid] = target then
 *       return mid
 *     else if arr[mid] < target then
 *       left ← mid + 1
 *     else
 *       right ← mid - 1
 *     end if
 *   end while
 *   
 *   return -1
 */
function binarySearch(arr: number[], target: number): number {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right) {
        const mid = Math.floor(left + (right - left) / 2);
        
        if (arr[mid] === target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    return -1;
}

/**
 * Binary Search (Recursive)
 * Time Complexity: O(log n)
 * Space Complexity: O(log n) for recursion stack
 * 
 * PSEUDOCODE:
 * BINARY_SEARCH_RECURSIVE(arr, target, left, right):
 *   if left > right then
 *     return -1
 *   end if
 *   
 *   mid ← left + (right - left) / 2
 *   
 *   if arr[mid] = target then
 *     return mid
 *   else if arr[mid] < target then
 *     return BINARY_SEARCH_RECURSIVE(arr, target, mid + 1, right)
 *   else
 *     return BINARY_SEARCH_RECURSIVE(arr, target, left, mid - 1)
 *   end if
 */
function binarySearchRecursive(
    arr: number[],
    target: number,
    left: number = 0,
    right: number = arr.length - 1
): number {
    if (left > right) {
        return -1;
    }
    
    const mid = Math.floor(left + (right - left) / 2);
    
    if (arr[mid] === target) {
        return mid;
    } else if (arr[mid] < target) {
        return binarySearchRecursive(arr, target, mid + 1, right);
    } else {
        return binarySearchRecursive(arr, target, left, mid - 1);
    }
}

// ==================== JUMP SEARCH ====================

/**
 * Jump Search
 * Time Complexity: O(√n)
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Better than linear for sorted arrays
 *   - Fewer comparisons than linear
 *   - Good for large arrays where binary search isn't ideal
 * 
 * Weaknesses:
 *   - Requires sorted array
 *   - Not as fast as binary search
 * 
 * PSEUDOCODE:
 * JUMP_SEARCH(arr, target):
 *   n ← length(arr)
 *   step ← √n
 *   prev ← 0
 *   
 *   while arr[min(step, n) - 1] < target do
 *     prev ← step
 *     step ← step + √n
 *     if prev ≥ n then
 *       return -1
 *     end if
 *   end while
 *   
 *   while arr[prev] < target do
 *     prev ← prev + 1
 *     if prev = min(step, n) then
 *       return -1
 *     end if
 *   end while
 *   
 *   if arr[prev] = target then
 *     return prev
 *   end if
 *   return -1
 */
function jumpSearch(arr: number[], target: number): number {
    const n = arr.length;
    const step = Math.floor(Math.sqrt(n));
    let prev = 0;
    
    // Jump ahead
    while (arr[Math.min(step, n) - 1] < target) {
        prev = step;
        const newStep = prev + Math.floor(Math.sqrt(n));
        if (prev >= n) {
            return -1;
        }
        if (newStep >= n) {
            break;
        }
    }
    
    // Linear search in block
    while (prev < Math.min(step + Math.floor(Math.sqrt(n)), n) && arr[prev] < target) {
        prev++;
    }
    
    if (prev < n && arr[prev] === target) {
        return prev;
    }
    
    return -1;
}

// ==================== INTERPOLATION SEARCH ====================

/**
 * Interpolation Search
 * Time Complexity: O(log log n) average for uniform distribution, O(n) worst
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Very fast for uniformly distributed data
 *   - Better than binary search for uniform data
 * 
 * Weaknesses:
 *   - Requires sorted array
 *   - Poor performance for non-uniform data
 *   - O(n) worst case
 * 
 * PSEUDOCODE:
 * INTERPOLATION_SEARCH(arr, target):
 *   low ← 0
 *   high ← n - 1
 *   
 *   while low ≤ high AND target ≥ arr[low] AND target ≤ arr[high] do
 *     if low = high then
 *       if arr[low] = target then return low
 *       else return -1
 *     end if
 *     
 *     pos ← low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low])
 *     
 *     if arr[pos] = target then
 *       return pos
 *     else if arr[pos] < target then
 *       low ← pos + 1
 *     else
 *       high ← pos - 1
 *     end if
 *   end while
 *   
 *   return -1
 */
function interpolationSearch(arr: number[], target: number): number {
    let low = 0;
    let high = arr.length - 1;
    
    while (low <= high && target >= arr[low] && target <= arr[high]) {
        if (low === high) {
            if (arr[low] === target) return low;
            return -1;
        }
        
        // Probe position formula
        const pos = low + Math.floor(
            ((target - arr[low]) * (high - low)) / (arr[high] - arr[low])
        );
        
        if (arr[pos] === target) {
            return pos;
        } else if (arr[pos] < target) {
            low = pos + 1;
        } else {
            high = pos - 1;
        }
    }
    
    return -1;
}

// ==================== EXPONENTIAL SEARCH ====================

/**
 * Exponential Search
 * Time Complexity: O(log n)
 * Space Complexity: O(1) iterative, O(log n) recursive
 * 
 * Strengths:
 *   - Good for unbounded/infinite arrays
 *   - Useful when target is near beginning
 *   - Combines with binary search
 * 
 * Weaknesses:
 *   - Requires sorted array
 *   - Slightly more overhead than binary search
 * 
 * PSEUDOCODE:
 * EXPONENTIAL_SEARCH(arr, target):
 *   if arr[0] = target then
 *     return 0
 *   end if
 *   
 *   i ← 1
 *   while i < n AND arr[i] ≤ target do
 *     i ← i * 2
 *   end while
 *   
 *   return BINARY_SEARCH(arr, target, i/2, min(i, n-1))
 */
function exponentialSearch(arr: number[], target: number): number {
    const n = arr.length;
    
    if (n === 0) return -1;
    if (arr[0] === target) return 0;
    
    // Find range
    let i = 1;
    while (i < n && arr[i] <= target) {
        i *= 2;
    }
    
    // Binary search in range
    let left = Math.floor(i / 2);
    let right = Math.min(i, n - 1);
    
    while (left <= right) {
        const mid = Math.floor(left + (right - left) / 2);
        
        if (arr[mid] === target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    return -1;
}

// ==================== TERNARY SEARCH ====================

/**
 * Ternary Search
 * Time Complexity: O(log₃ n)
 * Space Complexity: O(1) iterative, O(log n) recursive
 * 
 * Strengths:
 *   - Can find maximum/minimum of unimodal function
 *   - Divides into three parts
 * 
 * Weaknesses:
 *   - More comparisons than binary search
 *   - Requires sorted array for searching
 * 
 * PSEUDOCODE:
 * TERNARY_SEARCH(arr, target):
 *   left ← 0
 *   right ← n - 1
 *   
 *   while left ≤ right do
 *     mid1 ← left + (right - left) / 3
 *     mid2 ← right - (right - left) / 3
 *     
 *     if arr[mid1] = target then return mid1
 *     if arr[mid2] = target then return mid2
 *     
 *     if target < arr[mid1] then
 *       right ← mid1 - 1
 *     else if target > arr[mid2] then
 *       left ← mid2 + 1
 *     else
 *       left ← mid1 + 1
 *       right ← mid2 - 1
 *     end if
 *   end while
 *   
 *   return -1
 */
function ternarySearch(arr: number[], target: number): number {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right) {
        const mid1 = left + Math.floor((right - left) / 3);
        const mid2 = right - Math.floor((right - left) / 3);
        
        if (arr[mid1] === target) return mid1;
        if (arr[mid2] === target) return mid2;
        
        if (target < arr[mid1]) {
            right = mid1 - 1;
        } else if (target > arr[mid2]) {
            left = mid2 + 1;
        } else {
            left = mid1 + 1;
            right = mid2 - 1;
        }
    }
    
    return -1;
}

// ==================== FIND MIN/MAX ====================

/**
 * Find Minimum Element
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * 
 * PSEUDOCODE:
 * FIND_MIN(arr):
 *   min ← arr[0]
 *   for i ← 1 to n - 1 do
 *     if arr[i] < min then
 *       min ← arr[i]
 *     end if
 *   end for
 *   return min
 */
function findMin<T>(arr: T[]): T | undefined {
    if (arr.length === 0) return undefined;
    
    let min = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    return min;
}

/**
 * Find Maximum Element
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * 
 * PSEUDOCODE:
 * FIND_MAX(arr):
 *   max ← arr[0]
 *   for i ← 1 to n - 1 do
 *     if arr[i] > max then
 *       max ← arr[i]
 *     end if
 *   end for
 *   return max
 */
function findMax<T>(arr: T[]): T | undefined {
    if (arr.length === 0) return undefined;
    
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// ==================== LOWER/UPPER BOUND ====================

/**
 * Lower Bound (First element >= target)
 * Time Complexity: O(log n)
 * Space Complexity: O(1)
 * 
 * PSEUDOCODE:
 * LOWER_BOUND(arr, target):
 *   left ← 0
 *   right ← n
 *   
 *   while left < right do
 *     mid ← left + (right - left) / 2
 *     if arr[mid] < target then
 *       left ← mid + 1
 *     else
 *       right ← mid
 *     end if
 *   end while
 *   
 *   return left
 */
function lowerBound(arr: number[], target: number): number {
    let left = 0;
    let right = arr.length;
    
    while (left < right) {
        const mid = Math.floor(left + (right - left) / 2);
        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    
    return left;
}

/**
 * Upper Bound (First element > target)
 * Time Complexity: O(log n)
 * Space Complexity: O(1)
 * 
 * PSEUDOCODE:
 * UPPER_BOUND(arr, target):
 *   left ← 0
 *   right ← n
 *   
 *   while left < right do
 *     mid ← left + (right - left) / 2
 *     if arr[mid] ≤ target then
 *       left ← mid + 1
 *     else
 *       right ← mid
 *     end if
 *   end while
 *   
 *   return left
 */
function upperBound(arr: number[], target: number): number {
    let left = 0;
    let right = arr.length;
    
    while (left < right) {
        const mid = Math.floor(left + (right - left) / 2);
        if (arr[mid] <= target) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    
    return left;
}

// ==================== MAIN / DEMO ====================

function main(): void {
    console.log("=== Searching Algorithms Demo (TypeScript) ===\n");
    
    const sortedArray = [2, 3, 4, 10, 12, 15, 18, 20, 25, 40];
    const target = 15;
    
    console.log("Array:", sortedArray);
    console.log("Target:", target);
    
    // Linear Search
    console.log("\n--- Linear Search ---");
    console.log("Index:", linearSearch(sortedArray, target));
    
    // Binary Search
    console.log("\n--- Binary Search (Iterative) ---");
    console.log("Index:", binarySearch(sortedArray, target));
    
    // Binary Search Recursive
    console.log("\n--- Binary Search (Recursive) ---");
    console.log("Index:", binarySearchRecursive(sortedArray, target));
    
    // Jump Search
    console.log("\n--- Jump Search ---");
    console.log("Index:", jumpSearch(sortedArray, target));
    
    // Interpolation Search
    console.log("\n--- Interpolation Search ---");
    console.log("Index:", interpolationSearch(sortedArray, target));
    
    // Exponential Search
    console.log("\n--- Exponential Search ---");
    console.log("Index:", exponentialSearch(sortedArray, target));
    
    // Ternary Search
    console.log("\n--- Ternary Search ---");
    console.log("Index:", ternarySearch(sortedArray, target));
    
    // Find Min/Max
    console.log("\n--- Find Min/Max ---");
    console.log("Min:", findMin(sortedArray));
    console.log("Max:", findMax(sortedArray));
    
    // Lower/Upper Bound
    console.log("\n--- Lower/Upper Bound ---");
    console.log("Lower Bound of 15:", lowerBound(sortedArray, target));
    console.log("Upper Bound of 15:", upperBound(sortedArray, target));
    
    // Test with not found
    console.log("\n--- Search for non-existent element (100) ---");
    console.log("Binary Search:", binarySearch(sortedArray, 100));
    console.log("Linear Search:", linearSearch(sortedArray, 100));
}

// Export for use as module
export {
    linearSearch,
    binarySearch,
    binarySearchRecursive,
    jumpSearch,
    interpolationSearch,
    exponentialSearch,
    ternarySearch,
    findMin,
    findMax,
    lowerBound,
    upperBound
};

// Run demo
main();
