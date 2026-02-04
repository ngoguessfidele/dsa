/**
 * Sorting Algorithms in TypeScript
 * 
 * This file contains implementations of common sorting algorithms
 * with proper type annotations.
 */

// ==================== BUBBLE SORT ====================

/**
 * Bubble Sort
 * Time Complexity: O(n²) average and worst, O(n) best (already sorted)
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Simple implementation
 *   - In-place sorting
 *   - Stable sort
 *   - Adaptive (O(n) when nearly sorted)
 * 
 * Weaknesses:
 *   - O(n²) time complexity
 *   - Slow for large datasets
 *   - Many swap operations
 * 
 * PSEUDOCODE:
 * BUBBLE_SORT(arr):
 *   n ← length(arr)
 *   for i ← 0 to n - 1 do
 *     swapped ← false
 *     for j ← 0 to n - i - 2 do
 *       if arr[j] > arr[j + 1] then
 *         swap arr[j] and arr[j + 1]
 *         swapped ← true
 *       end if
 *     end for
 *     if NOT swapped then break
 *   end for
 *   return arr
 */
function bubbleSort<T>(arr: T[]): T[] {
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
 *   - O(n²) time complexity always
 *   - Not adaptive
 *   - Not stable
 * 
 * PSEUDOCODE:
 * SELECTION_SORT(arr):
 *   n ← length(arr)
 *   for i ← 0 to n - 1 do
 *     minIdx ← i
 *     for j ← i + 1 to n - 1 do
 *       if arr[j] < arr[minIdx] then
 *         minIdx ← j
 *       end if
 *     end for
 *     if minIdx ≠ i then
 *       swap arr[i] and arr[minIdx]
 *     end if
 *   end for
 *   return arr
 */
function selectionSort<T>(arr: T[]): T[] {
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
 * Time Complexity: O(n²) average and worst, O(n) best
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Simple implementation
 *   - Efficient for small data
 *   - Stable sort
 *   - Adaptive (efficient for nearly sorted)
 *   - Online (can sort as data arrives)
 * 
 * Weaknesses:
 *   - O(n²) time complexity
 *   - Slow for large datasets
 * 
 * PSEUDOCODE:
 * INSERTION_SORT(arr):
 *   n ← length(arr)
 *   for i ← 1 to n - 1 do
 *     key ← arr[i]
 *     j ← i - 1
 *     while j ≥ 0 AND arr[j] > key do
 *       arr[j + 1] ← arr[j]
 *       j ← j - 1
 *     end while
 *     arr[j + 1] ← key
 *   end for
 *   return arr
 */
function insertionSort<T>(arr: T[]): T[] {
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
 *   - Guaranteed O(n log n)
 *   - Stable sort
 *   - Parallelizable
 *   - Good for linked lists
 *   - Predictable performance
 * 
 * Weaknesses:
 *   - O(n) extra space
 *   - Not in-place
 *   - Slower than quicksort in practice
 * 
 * PSEUDOCODE:
 * MERGE_SORT(arr):
 *   if length(arr) ≤ 1 then
 *     return arr
 *   end if
 *   
 *   mid ← length(arr) / 2
 *   left ← MERGE_SORT(arr[0..mid-1])
 *   right ← MERGE_SORT(arr[mid..n-1])
 *   
 *   return MERGE(left, right)
 * 
 * MERGE(left, right):
 *   result ← empty array
 *   while left and right are not empty do
 *     if left[0] ≤ right[0] then
 *       result.append(left.removeFirst())
 *     else
 *       result.append(right.removeFirst())
 *     end if
 *   end while
 *   return result + remaining elements
 */
function merge<T>(left: T[], right: T[]): T[] {
    const result: T[] = [];
    let i = 0, j = 0;
    
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            result.push(left[i++]);
        } else {
            result.push(right[j++]);
        }
    }
    
    return result.concat(left.slice(i)).concat(right.slice(j));
}

function mergeSort<T>(arr: T[]): T[] {
    if (arr.length <= 1) {
        return arr;
    }
    
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    
    return merge(left, right);
}

// ==================== QUICK SORT ====================

/**
 * Quick Sort
 * Time Complexity: O(n log n) average, O(n²) worst
 * Space Complexity: O(log n) average for recursion stack
 * 
 * Strengths:
 *   - Very fast in practice
 *   - In-place (low memory)
 *   - Cache-friendly
 *   - Parallelizable
 * 
 * Weaknesses:
 *   - O(n²) worst case
 *   - Not stable
 *   - Pivot selection matters
 * 
 * PSEUDOCODE:
 * QUICK_SORT(arr, low, high):
 *   if low < high then
 *     pivotIdx ← PARTITION(arr, low, high)
 *     QUICK_SORT(arr, low, pivotIdx - 1)
 *     QUICK_SORT(arr, pivotIdx + 1, high)
 *   end if
 * 
 * PARTITION(arr, low, high):
 *   pivot ← arr[high]
 *   i ← low - 1
 *   for j ← low to high - 1 do
 *     if arr[j] < pivot then
 *       i ← i + 1
 *       swap arr[i] and arr[j]
 *     end if
 *   end for
 *   swap arr[i + 1] and arr[high]
 *   return i + 1
 */
function partition<T>(arr: T[], low: number, high: number): number {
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

function quickSortHelper<T>(arr: T[], low: number, high: number): void {
    if (low < high) {
        const pivotIdx = partition(arr, low, high);
        quickSortHelper(arr, low, pivotIdx - 1);
        quickSortHelper(arr, pivotIdx + 1, high);
    }
}

function quickSort<T>(arr: T[]): T[] {
    quickSortHelper(arr, 0, arr.length - 1);
    return arr;
}

// ==================== HEAP SORT ====================

/**
 * Heap Sort
 * Time Complexity: O(n log n) in all cases
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Guaranteed O(n log n)
 *   - In-place sorting
 *   - No worst case degradation
 * 
 * Weaknesses:
 *   - Not stable
 *   - Poor cache performance
 *   - Slower than quicksort in practice
 * 
 * PSEUDOCODE:
 * HEAPIFY(arr, n, i):
 *   largest ← i
 *   left ← 2 * i + 1
 *   right ← 2 * i + 2
 *   
 *   if left < n AND arr[left] > arr[largest] then
 *     largest ← left
 *   end if
 *   if right < n AND arr[right] > arr[largest] then
 *     largest ← right
 *   end if
 *   if largest ≠ i then
 *     swap arr[i] and arr[largest]
 *     HEAPIFY(arr, n, largest)
 *   end if
 * 
 * HEAP_SORT(arr):
 *   n ← length(arr)
 *   // Build max heap
 *   for i ← n/2 - 1 down to 0 do
 *     HEAPIFY(arr, n, i)
 *   end for
 *   // Extract elements
 *   for i ← n - 1 down to 1 do
 *     swap arr[0] and arr[i]
 *     HEAPIFY(arr, i, 0)
 *   end for
 *   return arr
 */
function heapify<T>(arr: T[], n: number, i: number): void {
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

function heapSort<T>(arr: T[]): T[] {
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
function insertionSortRange<T>(arr: T[], left: number, right: number): void {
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
function timMerge<T>(arr: T[], left: number, mid: number, right: number): void {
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

function timSort<T>(arr: T[]): T[] {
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

// ==================== COUNTING SORT ====================

/**
 * Counting Sort
 * Time Complexity: O(n + k) where k is the range of input
 * Space Complexity: O(k)
 * 
 * Strengths:
 *   - Linear time for small range
 *   - Stable sort
 *   - Very fast for specific use cases
 * 
 * Weaknesses:
 *   - Only works for integers
 *   - Requires known range
 *   - Space proportional to range
 * 
 * PSEUDOCODE:
 * COUNTING_SORT(arr):
 *   max ← maximum element in arr
 *   count ← array of size max + 1, all zeros
 *   
 *   for each num in arr do
 *     count[num]++
 *   end for
 *   
 *   idx ← 0
 *   for i ← 0 to max do
 *     while count[i] > 0 do
 *       arr[idx++] ← i
 *       count[i]--
 *     end while
 *   end for
 *   return arr
 */
function countingSort(arr: number[]): number[] {
    if (arr.length === 0) return arr;
    
    const max = Math.max(...arr);
    const min = Math.min(...arr);
    const range = max - min + 1;
    const count = new Array(range).fill(0);
    
    // Count occurrences
    for (const num of arr) {
        count[num - min]++;
    }
    
    // Reconstruct array
    let idx = 0;
    for (let i = 0; i < range; i++) {
        while (count[i] > 0) {
            arr[idx++] = i + min;
            count[i]--;
        }
    }
    
    return arr;
}

// ==================== RADIX SORT ====================

/**
 * Radix Sort
 * Time Complexity: O(d * (n + k)) where d is digits, k is base
 * Space Complexity: O(n + k)
 * 
 * Strengths:
 *   - Linear time for fixed-length integers
 *   - Stable sort
 *   - Fast for integers with few digits
 * 
 * Weaknesses:
 *   - Only works for integers/strings
 *   - Requires extra space
 * 
 * PSEUDOCODE:
 * RADIX_SORT(arr):
 *   max ← maximum element in arr
 *   for exp ← 1; max / exp > 0; exp ← exp * 10 do
 *     COUNTING_SORT_BY_DIGIT(arr, exp)
 *   end for
 *   return arr
 */
function countingSortByDigit(arr: number[], exp: number): void {
    const n = arr.length;
    const output = new Array(n).fill(0);
    const count = new Array(10).fill(0);
    
    // Count occurrences of digits
    for (let i = 0; i < n; i++) {
        const digit = Math.floor(arr[i] / exp) % 10;
        count[digit]++;
    }
    
    // Cumulative count
    for (let i = 1; i < 10; i++) {
        count[i] += count[i - 1];
    }
    
    // Build output array
    for (let i = n - 1; i >= 0; i--) {
        const digit = Math.floor(arr[i] / exp) % 10;
        output[count[digit] - 1] = arr[i];
        count[digit]--;
    }
    
    // Copy to original
    for (let i = 0; i < n; i++) {
        arr[i] = output[i];
    }
}

function radixSort(arr: number[]): number[] {
    if (arr.length === 0) return arr;
    
    const max = Math.max(...arr);
    
    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
        countingSortByDigit(arr, exp);
    }
    
    return arr;
}

// ==================== MAIN / DEMO ====================

function main(): void {
    console.log("=== Sorting Algorithms Demo (TypeScript) ===\n");
    
    const testArray = [64, 34, 25, 12, 22, 11, 90];
    
    console.log("Original array:", testArray);
    
    // Bubble Sort
    console.log("\n--- Bubble Sort ---");
    console.log("Result:", bubbleSort([...testArray]));
    
    // Selection Sort
    console.log("\n--- Selection Sort ---");
    console.log("Result:", selectionSort([...testArray]));
    
    // Insertion Sort
    console.log("\n--- Insertion Sort ---");
    console.log("Result:", insertionSort([...testArray]));
    
    // Merge Sort
    console.log("\n--- Merge Sort ---");
    console.log("Result:", mergeSort([...testArray]));
    
    // Quick Sort
    console.log("\n--- Quick Sort ---");
    console.log("Result:", quickSort([...testArray]));
    
    // Heap Sort
    console.log("\n--- Heap Sort ---");
    console.log("Result:", heapSort([...testArray]));
    
    // Tim Sort
    console.log("\n--- Tim Sort ---");
    console.log("Result:", timSort([...testArray]));
    
    // Counting Sort
    console.log("\n--- Counting Sort ---");
    console.log("Result:", countingSort([...testArray]));
    
    // Radix Sort
    console.log("\n--- Radix Sort ---");
    console.log("Result:", radixSort([...testArray]));
    
    // Test with strings (generic functions)
    console.log("\n--- Sorting Strings ---");
    const strArray = ["banana", "apple", "cherry", "date"];
    console.log("Original:", strArray);
    console.log("Bubble Sort:", bubbleSort([...strArray]));
    console.log("Merge Sort:", mergeSort([...strArray]));
}

// Export for use as module
export {
    bubbleSort,
    selectionSort,
    insertionSort,
    merge,
    mergeSort,
    partition,
    quickSort,
    heapify,
    heapSort,
    timSort,
    countingSort,
    radixSort
};

// Run demo
main();
