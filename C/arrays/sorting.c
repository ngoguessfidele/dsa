#include <stdio.h>
#include <stdlib.h>

/*
 * PSEUDOCODE: Swap
 * ----------------
 * SWAP(a, b):
 *   temp ← *a
 *   *a ← *b
 *   *b ← temp
 */
void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

/*
 * Bubble Sort
 * Time Complexity: O(n^2) average and worst, O(n) best (when already sorted with optimization)
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Simple to understand and implement
 *   - Stable sort (preserves relative order of equal elements)
 *   - In-place sorting (no extra memory needed)
 *   - Can detect if array is already sorted (with optimization)
 * 
 * Weaknesses:
 *   - Very slow for large datasets
 *   - Poor performance compared to other O(n^2) algorithms
 *   - Too many swaps compared to selection sort
 *
 * PSEUDOCODE:
 * -----------
 * BUBBLE_SORT(arr, n):
 *   for i ← 0 to n-2 do
 *     for j ← 0 to n-i-2 do
 *       if arr[j] > arr[j+1] then
 *         SWAP(arr[j], arr[j+1])
 *       end if
 *     end for
 *   end for
 */
void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(&arr[j], &arr[j + 1]);
            }
        }
    }
}

/*
 * Selection Sort
 * Time Complexity: O(n^2) in all cases (best, average, worst)
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Simple to understand and implement
 *   - Performs well on small arrays
 *   - Minimum number of swaps: O(n)
 *   - In-place sorting (no extra memory needed)
 * 
 * Weaknesses:
 *   - Always O(n^2) even if array is sorted
 *   - Not stable (may change relative order of equal elements)
 *   - Slow for large datasets
 *   - Does not adapt to partially sorted arrays
 *
 * PSEUDOCODE:
 * -----------
 * SELECTION_SORT(arr, n):
 *   for i ← 0 to n-2 do
 *     minIdx ← i
 *     for j ← i+1 to n-1 do
 *       if arr[j] < arr[minIdx] then
 *         minIdx ← j
 *       end if
 *     end for
 *     SWAP(arr[i], arr[minIdx])
 *   end for
 */
void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        swap(&arr[i], &arr[minIdx]);
    }
}

/*
 * Insertion Sort
 * Time Complexity: O(n^2) average and worst, O(n) best (when already sorted)
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Simple to implement
 *   - Efficient for small datasets
 *   - Adaptive: O(n) for nearly sorted arrays
 *   - Stable sort
 *   - In-place sorting
 *   - Online: can sort as it receives data
 * 
 * Weaknesses:
 *   - Slow for large unsorted datasets
 *   - O(n^2) comparisons and shifts in worst case
 *   - Not suitable for large datasets
 *
 * PSEUDOCODE:
 * -----------
 * INSERTION_SORT(arr, n):
 *   for i ← 1 to n-1 do
 *     key ← arr[i]
 *     j ← i - 1
 *     while j >= 0 AND arr[j] > key do
 *       arr[j+1] ← arr[j]
 *       j ← j - 1
 *     end while
 *     arr[j+1] ← key
 *   end for
 */
void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

/*
 * Merge Sort
 * Time Complexity: O(n log n) in all cases (best, average, worst)
 * Space Complexity: O(n) - requires auxiliary array
 * 
 * Strengths:
 *   - Guaranteed O(n log n) performance
 *   - Stable sort
 *   - Predictable performance regardless of input
 *   - Excellent for linked lists (no extra space needed)
 *   - Parallelizable: divide and conquer approach
 *   - Good for external sorting (large files)
 * 
 * Weaknesses:
 *   - Requires O(n) extra space for arrays
 *   - Slower than Quick Sort in practice for arrays
 *   - Not in-place for arrays
 *   - Overkill for small datasets
 *
 * PSEUDOCODE:
 * -----------
 * MERGE_SORT(arr, left, right):
 *   if left < right then
 *     mid ← left + (right - left) / 2
 *     MERGE_SORT(arr, left, mid)
 *     MERGE_SORT(arr, mid + 1, right)
 *     MERGE(arr, left, mid, right)
 *   end if
 *
 * MERGE(arr, left, mid, right):
 *   n1 ← mid - left + 1
 *   n2 ← right - mid
 *   create arrays L[n1], R[n2]
 *   copy arr[left..mid] to L
 *   copy arr[mid+1..right] to R
 *   i ← 0, j ← 0, k ← left
 *   while i < n1 AND j < n2 do
 *     if L[i] <= R[j] then
 *       arr[k++] ← L[i++]
 *     else
 *       arr[k++] ← R[j++]
 *   end while
 *   copy remaining elements of L and R to arr
 */

// Merge function for Merge Sort
void merge(int arr[], int left, int mid, int right) {
    int n1 = mid - left + 1;
    int n2 = right - mid;

    int *L = (int *)malloc(n1 * sizeof(int));
    int *R = (int *)malloc(n2 * sizeof(int));

    for (int i = 0; i < n1; i++) L[i] = arr[left + i];
    for (int j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];

    int i = 0, j = 0, k = left;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) {
            arr[k++] = L[i++];
        } else {
            arr[k++] = R[j++];
        }
    }

    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];

    free(L);
    free(R);
}

void mergeSort(int arr[], int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}

/*
 * Quick Sort
 * Time Complexity: O(n log n) average, O(n^2) worst (rare with good pivot)
 * Space Complexity: O(log n) for recursion stack
 * 
 * Strengths:
 *   - Fastest general-purpose sorting algorithm in practice
 *   - In-place sorting (only O(log n) stack space)
 *   - Cache-friendly due to sequential access
 *   - Highly optimizable with pivot selection strategies
 *   - Works well with virtual memory
 * 
 * Weaknesses:
 *   - O(n^2) worst case with poor pivot selection
 *   - Not stable
 *   - Recursive: stack overflow risk for large arrays
 *   - Performance depends on pivot selection
 *
 * PSEUDOCODE:
 * -----------
 * QUICK_SORT(arr, low, high):
 *   if low < high then
 *     pi ← PARTITION(arr, low, high)
 *     QUICK_SORT(arr, low, pi - 1)
 *     QUICK_SORT(arr, pi + 1, high)
 *   end if
 *
 * PARTITION(arr, low, high):
 *   pivot ← arr[high]
 *   i ← low - 1
 *   for j ← low to high - 1 do
 *     if arr[j] < pivot then
 *       i ← i + 1
 *       SWAP(arr[i], arr[j])
 *     end if
 *   end for
 *   SWAP(arr[i + 1], arr[high])
 *   return i + 1
 */

// Partition function for Quick Sort
int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(&arr[i], &arr[j]);
        }
    }
    swap(&arr[i + 1], &arr[high]);
    return i + 1;
}

void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

/*
 * Heap Sort
 * Time Complexity: O(n log n) in all cases (best, average, worst)
 * Space Complexity: O(1) - in-place
 * 
 * Strengths:
 *   - Guaranteed O(n log n) performance
 *   - In-place sorting (no extra memory)
 *   - No worst-case O(n^2) scenario unlike Quick Sort
 *   - Good for finding k largest/smallest elements
 *   - Memory efficient
 * 
 * Weaknesses:
 *   - Not stable
 *   - Poor cache performance (non-sequential access)
 *   - Slower than Quick Sort in practice
 *   - Not adaptive to partially sorted data
 *
 * PSEUDOCODE:
 * -----------
 * HEAP_SORT(arr, n):
 *   // Build max heap
 *   for i ← n/2 - 1 down to 0 do
 *     HEAPIFY(arr, n, i)
 *   end for
 *   // Extract elements one by one
 *   for i ← n - 1 down to 1 do
 *     SWAP(arr[0], arr[i])
 *     HEAPIFY(arr, i, 0)
 *   end for
 *
 * HEAPIFY(arr, n, i):
 *   largest ← i
 *   left ← 2*i + 1
 *   right ← 2*i + 2
 *   if left < n AND arr[left] > arr[largest] then
 *     largest ← left
 *   if right < n AND arr[right] > arr[largest] then
 *     largest ← right
 *   if largest ≠ i then
 *     SWAP(arr[i], arr[largest])
 *     HEAPIFY(arr, n, largest)
 */

// Heapify function for Heap Sort
void heapify(int arr[], int n, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;

    if (largest != i) {
        swap(&arr[i], &arr[largest]);
        heapify(arr, n, largest);
    }
}

void heapSort(int arr[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    for (int i = n - 1; i > 0; i--) {
        swap(&arr[0], &arr[i]);
        heapify(arr, i, 0);
    }
}

/*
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
 * -----------
 * TIM_SORT(arr, n):
 *   RUN ← 32  // minimum run size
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
 *
 * INSERTION_SORT_RANGE(arr, left, right):
 *   for i ← left + 1 to right do
 *     key ← arr[i]
 *     j ← i - 1
 *     while j >= left AND arr[j] > key do
 *       arr[j+1] ← arr[j]
 *       j ← j - 1
 *     end while
 *     arr[j+1] ← key
 *   end for
 */

#define TIM_SORT_RUN 32

// Minimum of two integers
int minVal(int a, int b) {
    return (a < b) ? a : b;
}

// Insertion sort for a specific range [left, right]
void insertionSortRange(int arr[], int left, int right) {
    for (int i = left + 1; i <= right; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= left && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

// Merge function for Tim Sort (same logic as merge sort)
void timMerge(int arr[], int left, int mid, int right) {
    int len1 = mid - left + 1;
    int len2 = right - mid;

    int *leftArr = (int *)malloc(len1 * sizeof(int));
    int *rightArr = (int *)malloc(len2 * sizeof(int));

    for (int i = 0; i < len1; i++) leftArr[i] = arr[left + i];
    for (int i = 0; i < len2; i++) rightArr[i] = arr[mid + 1 + i];

    int i = 0, j = 0, k = left;

    while (i < len1 && j < len2) {
        if (leftArr[i] <= rightArr[j]) {
            arr[k++] = leftArr[i++];
        } else {
            arr[k++] = rightArr[j++];
        }
    }

    while (i < len1) arr[k++] = leftArr[i++];
    while (j < len2) arr[k++] = rightArr[j++];

    free(leftArr);
    free(rightArr);
}

void timSort(int arr[], int n) {
    // Sort individual subarrays of size RUN using insertion sort
    for (int i = 0; i < n; i += TIM_SORT_RUN) {
        insertionSortRange(arr, i, minVal(i + TIM_SORT_RUN - 1, n - 1));
    }

    // Start merging from size RUN, doubling the size each iteration
    for (int size = TIM_SORT_RUN; size < n; size = 2 * size) {
        // Pick starting point of left sub array
        for (int left = 0; left < n; left += 2 * size) {
            // Find ending point of left sub array (mid+1 is start of right)
            int mid = left + size - 1;
            int right = minVal(left + 2 * size - 1, n - 1);

            // Merge sub arrays arr[left...mid] and arr[mid+1...right]
            if (mid < right) {
                timMerge(arr, left, mid, right);
            }
        }
    }
}

// Print array utility
void printArray(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");
}

int main() {
    int arr[] = {64, 34, 25, 12, 22, 11, 90};
    int n = sizeof(arr) / sizeof(arr[0]);

    printf("Original array: ");
    printArray(arr, n);

    // Test Quick Sort
    quickSort(arr, 0, n - 1);
    printf("Sorted array (Quick Sort): ");
    printArray(arr, n);

    return 0;
}
