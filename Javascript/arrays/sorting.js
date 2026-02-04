/**
 * Sorting Algorithms in JavaScript
 * 
 * This file contains implementations of various sorting algorithms
 * with time complexity, space complexity, strengths, and weaknesses.
 */

// ==================== BUBBLE SORT ====================

/**
 * Bubble Sort
 * Time Complexity: O(n²) worst/average, O(n) best (when already sorted)
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Simple to understand and implement
 *   - In-place sorting (no extra memory)
 *   - Stable sort (maintains relative order of equal elements)
 *   - Adaptive - O(n) when nearly sorted
 * 
 * Weaknesses:
 *   - Very slow for large datasets O(n²)
 *   - Not suitable for large unsorted arrays
 *   - Many swaps compared to other algorithms
 * 
 * PSEUDOCODE:
 * BUBBLE_SORT(arr):
 *   n ← length(arr)
 *   for i ← 0 to n-2 do
 *     swapped ← false
 *     for j ← 0 to n-i-2 do
 *       if arr[j] > arr[j+1] then
 *         SWAP(arr[j], arr[j+1])
 *         swapped ← true
 *       end if
 *     end for
 *     if not swapped then break
 *   end for
 */
function bubbleSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapped = true;
            }
        }
        if (!swapped) break;
    }
    return arr;
}

// ==================== SELECTION SORT ====================

/**
 * Selection Sort
 * Time Complexity: O(n²) in all cases
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Simple implementation
 *   - In-place sorting
 *   - Minimum number of swaps O(n)
 *   - Good for small arrays
 * 
 * Weaknesses:
 *   - Always O(n²) - not adaptive
 *   - Not stable (can change relative order)
 *   - Slow for large datasets
 * 
 * PSEUDOCODE:
 * SELECTION_SORT(arr):
 *   n ← length(arr)
 *   for i ← 0 to n-2 do
 *     minIdx ← i
 *     for j ← i+1 to n-1 do
 *       if arr[j] < arr[minIdx] then
 *         minIdx ← j
 *       end if
 *     end for
 *     if minIdx ≠ i then
 *       SWAP(arr[i], arr[minIdx])
 *     end if
 *   end for
 */
function selectionSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        if (minIdx !== i) {
            [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        }
    }
    return arr;
}

// ==================== INSERTION SORT ====================

/**
 * Insertion Sort
 * Time Complexity: O(n²) worst/average, O(n) best
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Simple implementation
 *   - Efficient for small datasets
 *   - Adaptive - O(n) for nearly sorted arrays
 *   - Stable sort
 *   - In-place sorting
 *   - Online - can sort as data arrives
 * 
 * Weaknesses:
 *   - O(n²) worst case
 *   - Not suitable for large datasets
 *   - More writes than selection sort
 * 
 * PSEUDOCODE:
 * INSERTION_SORT(arr):
 *   for i ← 1 to n-1 do
 *     key ← arr[i]
 *     j ← i - 1
 *     while j ≥ 0 and arr[j] > key do
 *       arr[j+1] ← arr[j]
 *       j ← j - 1
 *     end while
 *     arr[j+1] ← key
 *   end for
 */
function insertionSort(arr) {
    const n = arr.length;
    for (let i = 1; i < n; i++) {
        const key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
    return arr;
}

// ==================== MERGE SORT ====================

/**
 * Merge Sort
 * Time Complexity: O(n log n) in all cases
 * Space Complexity: O(n)
 * 
 * Strengths:
 *   - Guaranteed O(n log n) performance
 *   - Stable sort
 *   - Predictable performance
 *   - Good for linked lists
 *   - Parallelizable
 * 
 * Weaknesses:
 *   - O(n) extra space required
 *   - Slower for small arrays (overhead)
 *   - Not in-place
 *   - Not adaptive
 * 
 * PSEUDOCODE:
 * MERGE_SORT(arr, left, right):
 *   if left < right then
 *     mid ← (left + right) / 2
 *     MERGE_SORT(arr, left, mid)
 *     MERGE_SORT(arr, mid+1, right)
 *     MERGE(arr, left, mid, right)
 *   end if
 * 
 * MERGE(arr, left, mid, right):
 *   Create temp arrays L and R
 *   Copy data to L and R
 *   Merge L and R back into arr
 */
function merge(arr, left, mid, right) {
    const n1 = mid - left + 1;
    const n2 = right - mid;
    
    const L = arr.slice(left, mid + 1);
    const R = arr.slice(mid + 1, right + 1);
    
    let i = 0, j = 0, k = left;
    
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) {
            arr[k] = L[i];
            i++;
        } else {
            arr[k] = R[j];
            j++;
        }
        k++;
    }
    
    while (i < n1) {
        arr[k] = L[i];
        i++;
        k++;
    }
    
    while (j < n2) {
        arr[k] = R[j];
        j++;
        k++;
    }
}

function mergeSort(arr, left = 0, right = arr.length - 1) {
    if (left < right) {
        const mid = Math.floor((left + right) / 2);
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
    return arr;
}

// ==================== QUICK SORT ====================

/**
 * Quick Sort
 * Time Complexity: O(n log n) average, O(n²) worst case
 * Space Complexity: O(log n) for recursion stack
 * 
 * Strengths:
 *   - Very fast in practice O(n log n) average
 *   - In-place sorting
 *   - Cache-friendly
 *   - Tail-recursive optimization possible
 * 
 * Weaknesses:
 *   - O(n²) worst case (poor pivot selection)
 *   - Not stable
 *   - Not adaptive
 *   - Recursion can cause stack overflow
 * 
 * PSEUDOCODE:
 * QUICK_SORT(arr, low, high):
 *   if low < high then
 *     pi ← PARTITION(arr, low, high)
 *     QUICK_SORT(arr, low, pi-1)
 *     QUICK_SORT(arr, pi+1, high)
 *   end if
 * 
 * PARTITION(arr, low, high):
 *   pivot ← arr[high]
 *   i ← low - 1
 *   for j ← low to high-1 do
 *     if arr[j] < pivot then
 *       i ← i + 1
 *       SWAP(arr[i], arr[j])
 *     end if
 *   end for
 *   SWAP(arr[i+1], arr[high])
 *   return i + 1
 */
function partition(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1;
    
    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }
    
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
}

function quickSort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        const pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
    return arr;
}

// ==================== HEAP SORT ====================

/**
 * Heap Sort
 * Time Complexity: O(n log n) in all cases
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Guaranteed O(n log n) performance
 *   - In-place sorting
 *   - No worst case scenario like Quick Sort
 *   - Good for finding k largest/smallest elements
 * 
 * Weaknesses:
 *   - Not stable
 *   - Not adaptive
 *   - Poor cache performance
 *   - Slower in practice than Quick Sort
 * 
 * PSEUDOCODE:
 * HEAP_SORT(arr):
 *   n ← length(arr)
 *   // Build max heap
 *   for i ← n/2 - 1 down to 0 do
 *     HEAPIFY(arr, n, i)
 *   end for
 *   // Extract elements
 *   for i ← n-1 down to 1 do
 *     SWAP(arr[0], arr[i])
 *     HEAPIFY(arr, i, 0)
 *   end for
 */
function heapify(arr, n, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    
    if (left < n && arr[left] > arr[largest]) {
        largest = left;
    }
    
    if (right < n && arr[right] > arr[largest]) {
        largest = right;
    }
    
    if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        heapify(arr, n, largest);
    }
}

function heapSort(arr) {
    const n = arr.length;
    
    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    
    // Extract elements
    for (let i = n - 1; i > 0; i--) {
        [arr[0], arr[i]] = [arr[i], arr[0]];
        heapify(arr, i, 0);
    }
    
    return arr;
}

// ==================== TIM SORT ====================

/**
 * Tim Sort
 * Time Complexity: O(n log n) worst case, O(n) best case (already sorted)
 * Space Complexity: O(n)
 * 
 * Strengths:
 *   - Hybrid algorithm combining Merge Sort and Insertion Sort
 *   - Stable sort
 *   - Adaptive: O(n) for nearly sorted arrays
 *   - Takes advantage of existing order in data (natural runs)
 *   - Used as default sort in Python, Java, and Android
 *   - Excellent real-world performance
 *   - Guaranteed O(n log n) worst case
 * 
 * Weaknesses:
 *   - Requires O(n) extra space
 *   - More complex implementation than simple sorts
 *   - Overhead may not be worth it for small arrays
 *   - Not in-place
 * 
 * PSEUDOCODE:
 * TIM_SORT(arr):
 *   RUN ← 32  // minimum run size
 *   n ← length(arr)
 *   
 *   // Sort individual runs using insertion sort
 *   for i ← 0 to n-1 step RUN do
 *     INSERTION_SORT_RANGE(arr, i, min(i + RUN - 1, n - 1))
 *   end for
 *   
 *   // Merge runs, doubling size each iteration
 *   size ← RUN
 *   while size < n do
 *     for left ← 0 to n-1 step 2*size do
 *       mid ← left + size - 1
 *       right ← min(left + 2*size - 1, n - 1)
 *       if mid < right then
 *         MERGE(arr, left, mid, right)
 *       end if
 *     end for
 *     size ← size * 2
 *   end while
 */

const TIM_SORT_RUN = 32;

// Insertion sort for a specific range [left, right]
function insertionSortRange(arr, left, right) {
    for (let i = left + 1; i <= right; i++) {
        const key = arr[i];
        let j = i - 1;
        while (j >= left && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

// Merge function for Tim Sort
function timMerge(arr, left, mid, right) {
    const len1 = mid - left + 1;
    const len2 = right - mid;
    
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);
    
    let i = 0, j = 0, k = left;
    
    while (i < len1 && j < len2) {
        if (leftArr[i] <= rightArr[j]) {
            arr[k++] = leftArr[i++];
        } else {
            arr[k++] = rightArr[j++];
        }
    }
    
    while (i < len1) arr[k++] = leftArr[i++];
    while (j < len2) arr[k++] = rightArr[j++];
}

function timSort(arr) {
    const n = arr.length;
    
    // Sort individual subarrays of size RUN using insertion sort
    for (let i = 0; i < n; i += TIM_SORT_RUN) {
        insertionSortRange(arr, i, Math.min(i + TIM_SORT_RUN - 1, n - 1));
    }
    
    // Start merging from size RUN, doubling the size each iteration
    for (let size = TIM_SORT_RUN; size < n; size = 2 * size) {
        // Pick starting point of left sub array
        for (let left = 0; left < n; left += 2 * size) {
            // Find ending point of left sub array (mid+1 is start of right)
            const mid = left + size - 1;
            const right = Math.min(left + 2 * size - 1, n - 1);
            
            // Merge sub arrays arr[left...mid] and arr[mid+1...right]
            if (mid < right) {
                timMerge(arr, left, mid, right);
            }
        }
    }
    
    return arr;
}

// ==================== UTILITY FUNCTIONS ====================

function printArray(arr, message = "Array") {
    console.log(`${message}: [${arr.join(", ")}]`);
}

// ==================== MAIN / DEMO ====================

function main() {
    const testCases = [
        [64, 34, 25, 12, 22, 11, 90],
        [5, 4, 3, 2, 1],
        [1, 2, 3, 4, 5],
        [3, 1, 4, 1, 5, 9, 2, 6]
    ];
    
    console.log("=== Sorting Algorithms Demo ===\n");
    
    for (const original of testCases) {
        console.log(`Original: [${original.join(", ")}]`);
        
        let arr = [...original];
        bubbleSort(arr);
        console.log(`Bubble Sort: [${arr.join(", ")}]`);
        
        arr = [...original];
        selectionSort(arr);
        console.log(`Selection Sort: [${arr.join(", ")}]`);
        
        arr = [...original];
        insertionSort(arr);
        console.log(`Insertion Sort: [${arr.join(", ")}]`);
        
        arr = [...original];
        mergeSort(arr);
        console.log(`Merge Sort: [${arr.join(", ")}]`);
        
        arr = [...original];
        quickSort(arr);
        console.log(`Quick Sort: [${arr.join(", ")}]`);
        
        arr = [...original];
        heapSort(arr);
        console.log(`Heap Sort: [${arr.join(", ")}]`);
        
        arr = [...original];
        timSort(arr);
        console.log(`Tim Sort: [${arr.join(", ")}]`);
        
        console.log();
    }
}

// Export functions for use as module
module.exports = {
    bubbleSort,
    selectionSort,
    insertionSort,
    mergeSort,
    quickSort,
    heapSort,
    timSort
};

// Run demo if this is the main module
if (require.main === module) {
    main();
}
