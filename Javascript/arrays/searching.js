/**
 * Searching Algorithms in JavaScript
 * 
 * This file contains implementations of various searching algorithms
 * with time complexity, space complexity, strengths, and weaknesses.
 */

// ==================== LINEAR SEARCH ====================

/**
 * Linear Search
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Simple to implement
 *   - Works on unsorted arrays
 *   - No preprocessing required
 *   - Good for small datasets
 *   - Works on any data structure
 * 
 * Weaknesses:
 *   - Slow for large datasets O(n)
 *   - Inefficient compared to binary search for sorted arrays
 *   - Checks every element in worst case
 * 
 * PSEUDOCODE:
 * LINEAR_SEARCH(arr, target):
 *   for i ← 0 to n-1 do
 *     if arr[i] = target then
 *       return i
 *     end if
 *   end for
 *   return -1
 */
function linearSearch(arr, target) {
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
 *   - Efficient for large sorted datasets
 *   - Constant space complexity
 *   - Predictable performance
 * 
 * Weaknesses:
 *   - Requires sorted array
 *   - Not suitable for linked lists
 *   - Preprocessing (sorting) may be expensive
 *   - Not good for frequently changing data
 * 
 * PSEUDOCODE:
 * BINARY_SEARCH(arr, target):
 *   left ← 0
 *   right ← n - 1
 *   while left ≤ right do
 *     mid ← (left + right) / 2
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
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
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
 *   if left > right then return -1
 *   mid ← (left + right) / 2
 *   if arr[mid] = target then return mid
 *   if arr[mid] < target then
 *     return BINARY_SEARCH_RECURSIVE(arr, target, mid+1, right)
 *   else
 *     return BINARY_SEARCH_RECURSIVE(arr, target, left, mid-1)
 *   end if
 */
function binarySearchRecursive(arr, target, left = 0, right = arr.length - 1) {
    if (left > right) {
        return -1;
    }
    
    const mid = Math.floor((left + right) / 2);
    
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
 *   - Better than linear search O(√n)
 *   - Good for large sorted arrays
 *   - Jump back only once
 *   - Works well when jumping is expensive
 * 
 * Weaknesses:
 *   - Requires sorted array
 *   - Not as fast as binary search
 *   - Block size selection affects performance
 *   - Not optimal for all cases
 * 
 * PSEUDOCODE:
 * JUMP_SEARCH(arr, target):
 *   n ← length(arr)
 *   step ← √n
 *   prev ← 0
 *   while arr[min(step, n)-1] < target do
 *     prev ← step
 *     step ← step + √n
 *     if prev ≥ n then return -1
 *   end while
 *   // Linear search in block
 *   while arr[prev] < target do
 *     prev++
 *     if prev = min(step, n) then return -1
 *   end while
 *   if arr[prev] = target then return prev
 *   return -1
 */
function jumpSearch(arr, target) {
    const n = arr.length;
    const step = Math.floor(Math.sqrt(n));
    let prev = 0;
    
    // Jump to find the block
    while (arr[Math.min(step, n) - 1] < target) {
        prev = step;
        if (prev >= n) {
            return -1;
        }
    }
    
    // Linear search in the block
    while (arr[prev] < target) {
        prev++;
        if (prev === Math.min(step, n)) {
            return -1;
        }
    }
    
    if (arr[prev] === target) {
        return prev;
    }
    
    return -1;
}

// ==================== INTERPOLATION SEARCH ====================

/**
 * Interpolation Search
 * Time Complexity: O(log log n) for uniformly distributed data, O(n) worst case
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Very fast for uniformly distributed data
 *   - Better than binary search for uniform distribution
 *   - O(log log n) average case
 * 
 * Weaknesses:
 *   - Requires sorted array
 *   - Poor performance for non-uniform distribution
 *   - O(n) worst case
 *   - Requires numeric keys
 * 
 * PSEUDOCODE:
 * INTERPOLATION_SEARCH(arr, target):
 *   low ← 0, high ← n - 1
 *   while low ≤ high AND target ≥ arr[low] AND target ≤ arr[high] do
 *     if low = high then
 *       if arr[low] = target then return low
 *       return -1
 *     end if
 *     // Estimate position using interpolation formula
 *     pos ← low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low])
 *     if arr[pos] = target then return pos
 *     if arr[pos] < target then low ← pos + 1
 *     else high ← pos - 1
 *   end while
 *   return -1
 */
function interpolationSearch(arr, target) {
    let low = 0;
    let high = arr.length - 1;
    
    while (low <= high && target >= arr[low] && target <= arr[high]) {
        if (low === high) {
            if (arr[low] === target) return low;
            return -1;
        }
        
        // Interpolation formula
        const pos = low + Math.floor(
            ((target - arr[low]) * (high - low)) / (arr[high] - arr[low])
        );
        
        if (arr[pos] === target) {
            return pos;
        }
        
        if (arr[pos] < target) {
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
 * Space Complexity: O(1) iterative, O(log n) recursive binary search
 * 
 * Strengths:
 *   - Good for unbounded searches
 *   - Works well when element is near the beginning
 *   - Useful for infinite arrays
 * 
 * Weaknesses:
 *   - Requires sorted array
 *   - More comparisons than binary search for elements at the end
 * 
 * PSEUDOCODE:
 * EXPONENTIAL_SEARCH(arr, target):
 *   if arr[0] = target then return 0
 *   i ← 1
 *   while i < n AND arr[i] ≤ target do
 *     i ← i * 2
 *   end while
 *   return BINARY_SEARCH(arr, target, i/2, min(i, n-1))
 */
function exponentialSearch(arr, target) {
    const n = arr.length;
    
    if (arr[0] === target) {
        return 0;
    }
    
    // Find range for binary search
    let i = 1;
    while (i < n && arr[i] <= target) {
        i *= 2;
    }
    
    // Binary search in the found range
    let left = Math.floor(i / 2);
    let right = Math.min(i, n - 1);
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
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

// ==================== UTILITY FUNCTIONS ====================

/**
 * Find minimum element in array
 */
function findMin(arr) {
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
 * Find maximum element in array
 */
function findMax(arr) {
    if (arr.length === 0) return undefined;
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// ==================== MAIN / DEMO ====================

function main() {
    const sortedArr = [2, 3, 4, 10, 40, 50, 60, 70, 80, 90, 100];
    const targets = [10, 50, 100, 5, 200];
    
    console.log("=== Searching Algorithms Demo ===\n");
    console.log(`Sorted Array: [${sortedArr.join(", ")}]\n`);
    
    for (const target of targets) {
        console.log(`Searching for: ${target}`);
        console.log(`  Linear Search: index ${linearSearch(sortedArr, target)}`);
        console.log(`  Binary Search (Iterative): index ${binarySearch(sortedArr, target)}`);
        console.log(`  Binary Search (Recursive): index ${binarySearchRecursive(sortedArr, target)}`);
        console.log(`  Jump Search: index ${jumpSearch(sortedArr, target)}`);
        console.log(`  Interpolation Search: index ${interpolationSearch(sortedArr, target)}`);
        console.log(`  Exponential Search: index ${exponentialSearch(sortedArr, target)}`);
        console.log();
    }
    
    console.log(`Minimum: ${findMin(sortedArr)}`);
    console.log(`Maximum: ${findMax(sortedArr)}`);
}

// Export functions for use as module
module.exports = {
    linearSearch,
    binarySearch,
    binarySearchRecursive,
    jumpSearch,
    interpolationSearch,
    exponentialSearch,
    findMin,
    findMax
};

// Run demo if this is the main module
if (require.main === module) {
    main();
}
