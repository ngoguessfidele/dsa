#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

/*
 * Binary Heap (Min-Heap and Max-Heap)
 * A complete binary tree where parent is smaller (min-heap) or larger (max-heap)
 * than its children. Implemented using arrays for efficiency.
 * 
 * Time Complexity:
 *   - Insert: O(log n)
 *   - Extract Min/Max: O(log n)
 *   - Get Min/Max: O(1)
 *   - Heapify: O(log n)
 *   - Build Heap: O(n)
 *   - Delete: O(log n)
 * Space Complexity: O(n)
 * 
 * Strengths:
 *   - O(1) access to min/max element
 *   - Efficient for priority queue operations
 *   - Cache-friendly (array-based)
 *   - In-place heap sort possible
 *   - Simple implementation
 * 
 * Weaknesses:
 *   - Searching for arbitrary element is O(n)
 *   - Not efficient for merge operations (use Fibonacci heap)
 *   - Decrease/increase key requires knowing position
 */

typedef struct MinHeap {
    int *arr;
    int capacity;
    int size;
} MinHeap;

typedef struct MaxHeap {
    int *arr;
    int capacity;
    int size;
} MaxHeap;

// ==================== MIN HEAP ====================

/*
 * PSEUDOCODE: Create Min Heap - O(1)
 * -----------------------------------
 * CREATE_MIN_HEAP(capacity):
 *   heap ← allocate MinHeap
 *   heap.capacity ← capacity
 *   heap.size ← 0
 *   heap.arr ← allocate array[capacity]
 *   return heap
 */
MinHeap* createMinHeap(int capacity) {
    MinHeap *heap = (MinHeap *)malloc(sizeof(MinHeap));
    heap->capacity = capacity;
    heap->size = 0;
    heap->arr = (int *)malloc(capacity * sizeof(int));
    return heap;
}

// Get parent index
int parent(int i) { return (i - 1) / 2; }

// Get left child index
int leftChild(int i) { return 2 * i + 1; }

// Get right child index
int rightChild(int i) { return 2 * i + 2; }

// Swap two elements
void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

/*
 * PSEUDOCODE: Min Heapify Up (Bubble Up) - O(log n)
 * --------------------------------------------------
 * MIN_HEAPIFY_UP(heap, i):
 *   while i > 0 AND heap.arr[PARENT(i)] > heap.arr[i] do
 *     SWAP(heap.arr[PARENT(i)], heap.arr[i])
 *     i ← PARENT(i)
 *   end while
 */
void minHeapifyUp(MinHeap *heap, int i) {
    while (i > 0 && heap->arr[parent(i)] > heap->arr[i]) {
        swap(&heap->arr[parent(i)], &heap->arr[i]);
        i = parent(i);
    }
}

/*
 * PSEUDOCODE: Min Heapify Down (Bubble Down) - O(log n)
 * ------------------------------------------------------
 * MIN_HEAPIFY_DOWN(heap, i):
 *   smallest ← i
 *   left ← LEFT_CHILD(i)
 *   right ← RIGHT_CHILD(i)
 *   if left < heap.size AND heap.arr[left] < heap.arr[smallest] then
 *     smallest ← left
 *   end if
 *   if right < heap.size AND heap.arr[right] < heap.arr[smallest] then
 *     smallest ← right
 *   end if
 *   if smallest ≠ i then
 *     SWAP(heap.arr[i], heap.arr[smallest])
 *     MIN_HEAPIFY_DOWN(heap, smallest)
 *   end if
 */
void minHeapifyDown(MinHeap *heap, int i) {
    int smallest = i;
    int left = leftChild(i);
    int right = rightChild(i);
    
    if (left < heap->size && heap->arr[left] < heap->arr[smallest]) {
        smallest = left;
    }
    if (right < heap->size && heap->arr[right] < heap->arr[smallest]) {
        smallest = right;
    }
    
    if (smallest != i) {
        swap(&heap->arr[i], &heap->arr[smallest]);
        minHeapifyDown(heap, smallest);
    }
}

/*
 * PSEUDOCODE: Min Heap Insert - O(log n)
 * ---------------------------------------
 * MIN_HEAP_INSERT(heap, key):
 *   if heap.size ≥ heap.capacity then
 *     print "Heap overflow"
 *     return
 *   end if
 *   heap.arr[heap.size] ← key
 *   heap.size++
 *   MIN_HEAPIFY_UP(heap, heap.size - 1)
 */
void minHeapInsert(MinHeap *heap, int key) {
    if (heap->size >= heap->capacity) {
        printf("Heap overflow!\n");
        return;
    }
    
    heap->arr[heap->size] = key;
    heap->size++;
    minHeapifyUp(heap, heap->size - 1);
}

/*
 * PSEUDOCODE: Get Minimum - O(1)
 * -------------------------------
 * GET_MIN(heap):
 *   if heap.size ≤ 0 then return INT_MAX
 *   return heap.arr[0]
 */
int getMin(MinHeap *heap) {
    if (heap->size <= 0) {
        return INT_MAX;
    }
    return heap->arr[0];
}

/*
 * PSEUDOCODE: Extract Minimum - O(log n)
 * ---------------------------------------
 * EXTRACT_MIN(heap):
 *   if heap.size ≤ 0 then return INT_MAX
 *   if heap.size = 1 then
 *     heap.size--
 *     return heap.arr[0]
 *   end if
 *   root ← heap.arr[0]
 *   heap.arr[0] ← heap.arr[heap.size - 1]
 *   heap.size--
 *   MIN_HEAPIFY_DOWN(heap, 0)
 *   return root
 */
int extractMin(MinHeap *heap) {
    if (heap->size <= 0) {
        return INT_MAX;
    }
    if (heap->size == 1) {
        heap->size--;
        return heap->arr[0];
    }
    
    int root = heap->arr[0];
    heap->arr[0] = heap->arr[heap->size - 1];
    heap->size--;
    minHeapifyDown(heap, 0);
    
    return root;
}

/*
 * PSEUDOCODE: Decrease Key - O(log n)
 * ------------------------------------
 * DECREASE_KEY(heap, i, newVal):
 *   if newVal > heap.arr[i] then
 *     print "New value greater than current"
 *     return
 *   end if
 *   heap.arr[i] ← newVal
 *   MIN_HEAPIFY_UP(heap, i)
 */
void decreaseKey(MinHeap *heap, int i, int newVal) {
    if (newVal > heap->arr[i]) {
        printf("New value is greater than current value\n");
        return;
    }
    
    heap->arr[i] = newVal;
    minHeapifyUp(heap, i);
}

/*
 * PSEUDOCODE: Delete Element at Index - O(log n)
 * -----------------------------------------------
 * MIN_HEAP_DELETE(heap, i):
 *   DECREASE_KEY(heap, i, INT_MIN)  // Move to root
 *   EXTRACT_MIN(heap)               // Remove root
 */
void minHeapDelete(MinHeap *heap, int i) {
    decreaseKey(heap, i, INT_MIN);
    extractMin(heap);
}

/*
 * PSEUDOCODE: Build Min Heap from Array - O(n)
 * ---------------------------------------------
 * BUILD_MIN_HEAP(heap, arr, n):
 *   for i ← 0 to n-1 do
 *     heap.arr[i] ← arr[i]
 *   end for
 *   heap.size ← n
 *   // Heapify from last non-leaf node
 *   for i ← (n-2)/2 down to 0 do
 *     MIN_HEAPIFY_DOWN(heap, i)
 *   end for
 */
void buildMinHeap(MinHeap *heap, int arr[], int n) {
    for (int i = 0; i < n; i++) {
        heap->arr[i] = arr[i];
    }
    heap->size = n;
    
    // Heapify from last non-leaf node
    for (int i = (n - 2) / 2; i >= 0; i--) {
        minHeapifyDown(heap, i);
    }
}

// Print heap
void printMinHeap(MinHeap *heap) {
    printf("Min Heap: ");
    for (int i = 0; i < heap->size; i++) {
        printf("%d ", heap->arr[i]);
    }
    printf("\n");
}

// Free heap
void freeMinHeap(MinHeap *heap) {
    free(heap->arr);
    free(heap);
}

// ==================== MAX HEAP ====================

/*
 * PSEUDOCODE: Create Max Heap - O(1)
 * -----------------------------------
 * CREATE_MAX_HEAP(capacity):
 *   heap ← allocate MaxHeap
 *   heap.capacity ← capacity
 *   heap.size ← 0
 *   heap.arr ← allocate array[capacity]
 *   return heap
 */
MaxHeap* createMaxHeap(int capacity) {
    MaxHeap *heap = (MaxHeap *)malloc(sizeof(MaxHeap));
    heap->capacity = capacity;
    heap->size = 0;
    heap->arr = (int *)malloc(capacity * sizeof(int));
    return heap;
}

/*
 * PSEUDOCODE: Max Heapify Up - O(log n)
 * --------------------------------------
 * MAX_HEAPIFY_UP(heap, i):
 *   while i > 0 AND heap.arr[PARENT(i)] < heap.arr[i] do
 *     SWAP(heap.arr[PARENT(i)], heap.arr[i])
 *     i ← PARENT(i)
 *   end while
 */
void maxHeapifyUp(MaxHeap *heap, int i) {
    while (i > 0 && heap->arr[parent(i)] < heap->arr[i]) {
        swap(&heap->arr[parent(i)], &heap->arr[i]);
        i = parent(i);
    }
}

/*
 * PSEUDOCODE: Max Heapify Down - O(log n)
 * ----------------------------------------
 * MAX_HEAPIFY_DOWN(heap, i):
 *   largest ← i
 *   left ← LEFT_CHILD(i)
 *   right ← RIGHT_CHILD(i)
 *   if left < heap.size AND heap.arr[left] > heap.arr[largest] then
 *     largest ← left
 *   end if
 *   if right < heap.size AND heap.arr[right] > heap.arr[largest] then
 *     largest ← right
 *   end if
 *   if largest ≠ i then
 *     SWAP(heap.arr[i], heap.arr[largest])
 *     MAX_HEAPIFY_DOWN(heap, largest)
 *   end if
 */
void maxHeapifyDown(MaxHeap *heap, int i) {
    int largest = i;
    int left = leftChild(i);
    int right = rightChild(i);
    
    if (left < heap->size && heap->arr[left] > heap->arr[largest]) {
        largest = left;
    }
    if (right < heap->size && heap->arr[right] > heap->arr[largest]) {
        largest = right;
    }
    
    if (largest != i) {
        swap(&heap->arr[i], &heap->arr[largest]);
        maxHeapifyDown(heap, largest);
    }
}

/*
 * PSEUDOCODE: Max Heap Insert - O(log n)
 * ---------------------------------------
 * MAX_HEAP_INSERT(heap, key):
 *   if heap.size ≥ heap.capacity then
 *     print "Heap overflow"
 *     return
 *   end if
 *   heap.arr[heap.size] ← key
 *   heap.size++
 *   MAX_HEAPIFY_UP(heap, heap.size - 1)
 */
void maxHeapInsert(MaxHeap *heap, int key) {
    if (heap->size >= heap->capacity) {
        printf("Heap overflow!\n");
        return;
    }
    
    heap->arr[heap->size] = key;
    heap->size++;
    maxHeapifyUp(heap, heap->size - 1);
}

/*
 * PSEUDOCODE: Get Maximum - O(1)
 * -------------------------------
 * GET_MAX(heap):
 *   if heap.size ≤ 0 then return INT_MIN
 *   return heap.arr[0]
 */
int getMax(MaxHeap *heap) {
    if (heap->size <= 0) {
        return INT_MIN;
    }
    return heap->arr[0];
}

/*
 * PSEUDOCODE: Extract Maximum - O(log n)
 * ---------------------------------------
 * EXTRACT_MAX(heap):
 *   if heap.size ≤ 0 then return INT_MIN
 *   if heap.size = 1 then
 *     heap.size--
 *     return heap.arr[0]
 *   end if
 *   root ← heap.arr[0]
 *   heap.arr[0] ← heap.arr[heap.size - 1]
 *   heap.size--
 *   MAX_HEAPIFY_DOWN(heap, 0)
 *   return root
 */
int extractMax(MaxHeap *heap) {
    if (heap->size <= 0) {
        return INT_MIN;
    }
    if (heap->size == 1) {
        heap->size--;
        return heap->arr[0];
    }
    
    int root = heap->arr[0];
    heap->arr[0] = heap->arr[heap->size - 1];
    heap->size--;
    maxHeapifyDown(heap, 0);
    
    return root;
}

/*
 * PSEUDOCODE: Build Max Heap from Array - O(n)
 * ---------------------------------------------
 * BUILD_MAX_HEAP(heap, arr, n):
 *   for i ← 0 to n-1 do
 *     heap.arr[i] ← arr[i]
 *   end for
 *   heap.size ← n
 *   for i ← (n-2)/2 down to 0 do
 *     MAX_HEAPIFY_DOWN(heap, i)
 *   end for
 */
void buildMaxHeap(MaxHeap *heap, int arr[], int n) {
    for (int i = 0; i < n; i++) {
        heap->arr[i] = arr[i];
    }
    heap->size = n;
    
    for (int i = (n - 2) / 2; i >= 0; i--) {
        maxHeapifyDown(heap, i);
    }
}

/*
 * PSEUDOCODE: Print Max Heap - O(n)
 * ----------------------------------
 * PRINT_MAX_HEAP(heap):
 *   for i ← 0 to heap.size-1 do
 *     print heap.arr[i]
 *   end for
 */
void printMaxHeap(MaxHeap *heap) {
    printf("Max Heap: ");
    for (int i = 0; i < heap->size; i++) {
        printf("%d ", heap->arr[i]);
    }
    printf("\n");
}

/*
 * PSEUDOCODE: Free Max Heap - O(1)
 * ---------------------------------
 * FREE_MAX_HEAP(heap):
 *   free(heap.arr)
 *   free(heap)
 */
void freeMaxHeap(MaxHeap *heap) {
    free(heap->arr);
    free(heap);
}

// ==================== HEAP SORT ====================

/*
 * PSEUDOCODE: Heap Sort - O(n log n)
 * -----------------------------------
 * HEAP_SORT(arr, n):
 *   // Step 1: Build max heap
 *   for i ← n/2 - 1 down to 0 do
 *     MAX_HEAPIFY(arr, n, i)
 *   end for
 *   
 *   // Step 2: Extract elements one by one
 *   for i ← n-1 down to 1 do
 *     SWAP(arr[0], arr[i])   // Move max to end
 *     MAX_HEAPIFY(arr, i, 0) // Heapify reduced heap
 *   end for
 *
 * Time: O(n log n), Space: O(1) - in-place
 */
void heapSort(int arr[], int n) {
    // Build max heap
    for (int i = n / 2 - 1; i >= 0; i--) {
        // Inline max heapify
        int largest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;
        
        while (1) {
            if (left < n && arr[left] > arr[largest]) largest = left;
            if (right < n && arr[right] > arr[largest]) largest = right;
            
            if (largest != i) {
                swap(&arr[i], &arr[largest]);
                i = largest;
                left = 2 * i + 1;
                right = 2 * i + 2;
                largest = i;
            } else {
                break;
            }
        }
    }
    
    // Extract elements one by one
    for (int i = n - 1; i > 0; i--) {
        swap(&arr[0], &arr[i]);
        
        // Heapify reduced heap
        int j = 0;
        while (1) {
            int largest = j;
            int left = 2 * j + 1;
            int right = 2 * j + 2;
            
            if (left < i && arr[left] > arr[largest]) largest = left;
            if (right < i && arr[right] > arr[largest]) largest = right;
            
            if (largest != j) {
                swap(&arr[j], &arr[largest]);
                j = largest;
            } else {
                break;
            }
        }
    }
}

// ==================== K LARGEST/SMALLEST ====================

/*
 * PSEUDOCODE: K Smallest Elements - O(n log k)
 * ---------------------------------------------
 * K_SMALLEST(arr, n, k):
 *   heap ← CREATE_MAX_HEAP(k)
 *   for i ← 0 to n-1 do
 *     if heap.size < k then
 *       MAX_HEAP_INSERT(heap, arr[i])
 *     else if arr[i] < GET_MAX(heap) then
 *       EXTRACT_MAX(heap)
 *       MAX_HEAP_INSERT(heap, arr[i])
 *     end if
 *   end for
 *   // heap contains k smallest elements
 */
void kSmallest(int arr[], int n, int k) {
    MaxHeap *heap = createMaxHeap(k);
    
    for (int i = 0; i < n; i++) {
        if (heap->size < k) {
            maxHeapInsert(heap, arr[i]);
        } else if (arr[i] < getMax(heap)) {
            extractMax(heap);
            maxHeapInsert(heap, arr[i]);
        }
    }
    
    printf("%d smallest elements: ", k);
    for (int i = 0; i < heap->size; i++) {
        printf("%d ", heap->arr[i]);
    }
    printf("\n");
    
    freeMaxHeap(heap);
}

/*
 * PSEUDOCODE: K Largest Elements - O(n log k)
 * --------------------------------------------
 * K_LARGEST(arr, n, k):
 *   heap ← CREATE_MIN_HEAP(k)
 *   for i ← 0 to n-1 do
 *     if heap.size < k then
 *       MIN_HEAP_INSERT(heap, arr[i])
 *     else if arr[i] > GET_MIN(heap) then
 *       EXTRACT_MIN(heap)
 *       MIN_HEAP_INSERT(heap, arr[i])
 *     end if
 *   end for
 *   // heap contains k largest elements
 */
void kLargest(int arr[], int n, int k) {
    MinHeap *heap = createMinHeap(k);
    
    for (int i = 0; i < n; i++) {
        if (heap->size < k) {
            minHeapInsert(heap, arr[i]);
        } else if (arr[i] > getMin(heap)) {
            extractMin(heap);
            minHeapInsert(heap, arr[i]);
        }
    }
    
    printf("%d largest elements: ", k);
    for (int i = 0; i < heap->size; i++) {
        printf("%d ", heap->arr[i]);
    }
    printf("\n");
    
    freeMinHeap(heap);
}

int main() {
    printf("=== MIN HEAP ===\n");
    MinHeap *minHeap = createMinHeap(20);
    
    int values[] = {35, 33, 42, 10, 14, 19, 27, 44, 26, 31};
    int n = sizeof(values) / sizeof(values[0]);
    
    printf("Inserting: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", values[i]);
        minHeapInsert(minHeap, values[i]);
    }
    printf("\n");
    
    printMinHeap(minHeap);
    printf("Minimum: %d\n", getMin(minHeap));
    
    printf("Extract Min: %d\n", extractMin(minHeap));
    printMinHeap(minHeap);
    
    freeMinHeap(minHeap);
    
    printf("\n=== MAX HEAP ===\n");
    MaxHeap *maxHeap = createMaxHeap(20);
    
    printf("Building from array: ");
    for (int i = 0; i < n; i++) printf("%d ", values[i]);
    printf("\n");
    
    buildMaxHeap(maxHeap, values, n);
    printMaxHeap(maxHeap);
    printf("Maximum: %d\n", getMax(maxHeap));
    
    printf("Extract Max: %d\n", extractMax(maxHeap));
    printMaxHeap(maxHeap);
    
    freeMaxHeap(maxHeap);
    
    printf("\n=== HEAP SORT ===\n");
    int sortArr[] = {12, 11, 13, 5, 6, 7};
    int sortN = sizeof(sortArr) / sizeof(sortArr[0]);
    
    printf("Before sorting: ");
    for (int i = 0; i < sortN; i++) printf("%d ", sortArr[i]);
    printf("\n");
    
    heapSort(sortArr, sortN);
    
    printf("After sorting: ");
    for (int i = 0; i < sortN; i++) printf("%d ", sortArr[i]);
    printf("\n");
    
    printf("\n=== K SMALLEST/LARGEST ===\n");
    int arr[] = {7, 10, 4, 3, 20, 15, 8, 1, 25, 12};
    int arrN = sizeof(arr) / sizeof(arr[0]);
    
    printf("Array: ");
    for (int i = 0; i < arrN; i++) printf("%d ", arr[i]);
    printf("\n");
    
    kSmallest(arr, arrN, 4);
    kLargest(arr, arrN, 4);
    
    return 0;
}
