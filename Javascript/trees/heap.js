/**
 * Heap Implementation in JavaScript
 * 
 * A complete binary tree that satisfies the heap property.
 * Min-Heap: Parent ≤ Children
 * Max-Heap: Parent ≥ Children
 */

// ==================== MIN HEAP CLASS ====================

/**
 * Min Heap
 * 
 * Strengths:
 *   - O(1) access to minimum element
 *   - O(log n) insertion and deletion
 *   - Efficient for priority queues
 *   - Cache-friendly (array-based)
 * 
 * Weaknesses:
 *   - O(n) search for arbitrary element
 *   - Not suitable for general searching
 *   - O(n) to delete arbitrary element
 */
class MinHeap {
    constructor() {
        this.heap = [];
    }

    // ==================== HELPER METHODS ====================

    getParentIndex(i) {
        return Math.floor((i - 1) / 2);
    }

    getLeftChildIndex(i) {
        return 2 * i + 1;
    }

    getRightChildIndex(i) {
        return 2 * i + 2;
    }

    hasParent(i) {
        return this.getParentIndex(i) >= 0;
    }

    hasLeftChild(i) {
        return this.getLeftChildIndex(i) < this.heap.length;
    }

    hasRightChild(i) {
        return this.getRightChildIndex(i) < this.heap.length;
    }

    parent(i) {
        return this.heap[this.getParentIndex(i)];
    }

    leftChild(i) {
        return this.heap[this.getLeftChildIndex(i)];
    }

    rightChild(i) {
        return this.heap[this.getRightChildIndex(i)];
    }

    swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }

    // ==================== INSERTION ====================

    /**
     * Insert element into heap
     * Time Complexity: O(log n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * INSERT(value):
     *   heap.append(value)
     *   HEAPIFY_UP(heap.length - 1)
     * 
     * HEAPIFY_UP(index):
     *   while index > 0 AND heap[PARENT(index)] > heap[index] do
     *     SWAP(heap[PARENT(index)], heap[index])
     *     index ← PARENT(index)
     *   end while
     */
    insert(value) {
        this.heap.push(value);
        this.heapifyUp(this.heap.length - 1);
    }

    heapifyUp(index) {
        while (this.hasParent(index) && this.parent(index) > this.heap[index]) {
            const parentIndex = this.getParentIndex(index);
            this.swap(parentIndex, index);
            index = parentIndex;
        }
    }

    // ==================== EXTRACTION ====================

    /**
     * Extract minimum element
     * Time Complexity: O(log n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * EXTRACT_MIN():
     *   if heap is empty then return null
     *   min ← heap[0]
     *   heap[0] ← heap[heap.length - 1]
     *   heap.removeLast()
     *   HEAPIFY_DOWN(0)
     *   return min
     * 
     * HEAPIFY_DOWN(index):
     *   while HAS_LEFT_CHILD(index) do
     *     smallerChildIndex ← LEFT_CHILD_INDEX(index)
     *     if HAS_RIGHT_CHILD(index) AND RIGHT_CHILD(index) < LEFT_CHILD(index) then
     *       smallerChildIndex ← RIGHT_CHILD_INDEX(index)
     *     end if
     *     if heap[index] ≤ heap[smallerChildIndex] then break
     *     SWAP(heap[index], heap[smallerChildIndex])
     *     index ← smallerChildIndex
     *   end while
     */
    extractMin() {
        if (this.heap.length === 0) {
            return null;
        }
        
        const min = this.heap[0];
        this.heap[0] = this.heap[this.heap.length - 1];
        this.heap.pop();
        this.heapifyDown(0);
        
        return min;
    }

    heapifyDown(index) {
        while (this.hasLeftChild(index)) {
            let smallerChildIndex = this.getLeftChildIndex(index);
            
            if (this.hasRightChild(index) && this.rightChild(index) < this.leftChild(index)) {
                smallerChildIndex = this.getRightChildIndex(index);
            }
            
            if (this.heap[index] <= this.heap[smallerChildIndex]) {
                break;
            }
            
            this.swap(index, smallerChildIndex);
            index = smallerChildIndex;
        }
    }

    // ==================== UTILITY ====================

    /**
     * Peek at minimum element
     * Time Complexity: O(1)
     */
    peek() {
        return this.heap.length > 0 ? this.heap[0] : null;
    }

    /**
     * Get size of heap
     */
    size() {
        return this.heap.length;
    }

    /**
     * Check if heap is empty
     */
    isEmpty() {
        return this.heap.length === 0;
    }

    /**
     * Build heap from array
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * BUILD_HEAP(array):
     *   heap ← array
     *   for i ← (n/2 - 1) downto 0 do
     *     HEAPIFY_DOWN(i)
     *   end for
     */
    buildHeap(array) {
        this.heap = [...array];
        
        // Start from last non-leaf node
        for (let i = Math.floor(this.heap.length / 2) - 1; i >= 0; i--) {
            this.heapifyDown(i);
        }
    }

    /**
     * Get array representation
     */
    toArray() {
        return [...this.heap];
    }

    /**
     * Print heap
     */
    print() {
        console.log(this.heap.join(", "));
    }
}

// ==================== MAX HEAP CLASS ====================

/**
 * Max Heap
 * 
 * Same as Min Heap but parent ≥ children
 */
class MaxHeap {
    constructor() {
        this.heap = [];
    }

    getParentIndex(i) {
        return Math.floor((i - 1) / 2);
    }

    getLeftChildIndex(i) {
        return 2 * i + 1;
    }

    getRightChildIndex(i) {
        return 2 * i + 2;
    }

    hasParent(i) {
        return this.getParentIndex(i) >= 0;
    }

    hasLeftChild(i) {
        return this.getLeftChildIndex(i) < this.heap.length;
    }

    hasRightChild(i) {
        return this.getRightChildIndex(i) < this.heap.length;
    }

    parent(i) {
        return this.heap[this.getParentIndex(i)];
    }

    leftChild(i) {
        return this.heap[this.getLeftChildIndex(i)];
    }

    rightChild(i) {
        return this.heap[this.getRightChildIndex(i)];
    }

    swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }

    /**
     * Insert element
     * Time Complexity: O(log n)
     */
    insert(value) {
        this.heap.push(value);
        this.heapifyUp(this.heap.length - 1);
    }

    heapifyUp(index) {
        while (this.hasParent(index) && this.parent(index) < this.heap[index]) {
            const parentIndex = this.getParentIndex(index);
            this.swap(parentIndex, index);
            index = parentIndex;
        }
    }

    /**
     * Extract maximum element
     * Time Complexity: O(log n)
     */
    extractMax() {
        if (this.heap.length === 0) {
            return null;
        }
        
        const max = this.heap[0];
        this.heap[0] = this.heap[this.heap.length - 1];
        this.heap.pop();
        this.heapifyDown(0);
        
        return max;
    }

    heapifyDown(index) {
        while (this.hasLeftChild(index)) {
            let largerChildIndex = this.getLeftChildIndex(index);
            
            if (this.hasRightChild(index) && this.rightChild(index) > this.leftChild(index)) {
                largerChildIndex = this.getRightChildIndex(index);
            }
            
            if (this.heap[index] >= this.heap[largerChildIndex]) {
                break;
            }
            
            this.swap(index, largerChildIndex);
            index = largerChildIndex;
        }
    }

    peek() {
        return this.heap.length > 0 ? this.heap[0] : null;
    }

    size() {
        return this.heap.length;
    }

    isEmpty() {
        return this.heap.length === 0;
    }

    buildHeap(array) {
        this.heap = [...array];
        
        for (let i = Math.floor(this.heap.length / 2) - 1; i >= 0; i--) {
            this.heapifyDown(i);
        }
    }

    toArray() {
        return [...this.heap];
    }

    print() {
        console.log(this.heap.join(", "));
    }
}

// ==================== PRIORITY QUEUE ====================

/**
 * Priority Queue using Min Heap
 */
class PriorityQueue {
    constructor(comparator = (a, b) => a.priority - b.priority) {
        this.heap = [];
        this.comparator = comparator;
    }

    /**
     * Enqueue element with priority
     * Time Complexity: O(log n)
     */
    enqueue(element, priority) {
        const node = { element, priority };
        this.heap.push(node);
        this._heapifyUp(this.heap.length - 1);
    }

    /**
     * Dequeue element with highest priority (lowest value)
     * Time Complexity: O(log n)
     */
    dequeue() {
        if (this.heap.length === 0) {
            return null;
        }
        
        const item = this.heap[0];
        this.heap[0] = this.heap[this.heap.length - 1];
        this.heap.pop();
        this._heapifyDown(0);
        
        return item.element;
    }

    _heapifyUp(index) {
        while (index > 0) {
            const parentIndex = Math.floor((index - 1) / 2);
            if (this.comparator(this.heap[parentIndex], this.heap[index]) <= 0) {
                break;
            }
            [this.heap[parentIndex], this.heap[index]] = [this.heap[index], this.heap[parentIndex]];
            index = parentIndex;
        }
    }

    _heapifyDown(index) {
        while (true) {
            let smallest = index;
            const left = 2 * index + 1;
            const right = 2 * index + 2;
            
            if (left < this.heap.length && this.comparator(this.heap[left], this.heap[smallest]) < 0) {
                smallest = left;
            }
            
            if (right < this.heap.length && this.comparator(this.heap[right], this.heap[smallest]) < 0) {
                smallest = right;
            }
            
            if (smallest === index) {
                break;
            }
            
            [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
            index = smallest;
        }
    }

    peek() {
        return this.heap.length > 0 ? this.heap[0].element : null;
    }

    size() {
        return this.heap.length;
    }

    isEmpty() {
        return this.heap.length === 0;
    }
}

// ==================== HEAP SORT ====================

/**
 * Heap Sort
 * Time Complexity: O(n log n)
 * Space Complexity: O(1)
 * 
 * PSEUDOCODE:
 * HEAP_SORT(array):
 *   BUILD_MAX_HEAP(array)
 *   for i ← n-1 downto 1 do
 *     SWAP(array[0], array[i])
 *     HEAPIFY(array, 0, i)
 *   end for
 */
function heapSort(arr) {
    const n = arr.length;
    
    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    
    // Extract elements from heap
    for (let i = n - 1; i > 0; i--) {
        [arr[0], arr[i]] = [arr[i], arr[0]];
        heapify(arr, i, 0);
    }
    
    return arr;
}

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

// ==================== MAIN / DEMO ====================

function main() {
    console.log("=== Heap Demo ===\n");
    
    // Min Heap
    console.log("--- Min Heap ---");
    const minHeap = new MinHeap();
    const values = [35, 33, 42, 10, 14, 19, 27, 44, 26, 31];
    
    console.log(`Inserting values: ${values.join(", ")}`);
    for (const value of values) {
        minHeap.insert(value);
    }
    
    console.log(`Heap: ${minHeap.toArray().join(", ")}`);
    console.log(`Peek (min): ${minHeap.peek()}`);
    console.log(`Size: ${minHeap.size()}`);
    
    console.log("\nExtracting elements:");
    const extracted = [];
    while (!minHeap.isEmpty()) {
        extracted.push(minHeap.extractMin());
    }
    console.log(`Extracted in order: ${extracted.join(", ")}`);
    
    // Max Heap
    console.log("\n--- Max Heap ---");
    const maxHeap = new MaxHeap();
    
    console.log(`Inserting values: ${values.join(", ")}`);
    for (const value of values) {
        maxHeap.insert(value);
    }
    
    console.log(`Heap: ${maxHeap.toArray().join(", ")}`);
    console.log(`Peek (max): ${maxHeap.peek()}`);
    
    console.log("\nExtracting elements:");
    const extractedMax = [];
    while (!maxHeap.isEmpty()) {
        extractedMax.push(maxHeap.extractMax());
    }
    console.log(`Extracted in order: ${extractedMax.join(", ")}`);
    
    // Build heap from array
    console.log("\n--- Build Heap ---");
    const newMinHeap = new MinHeap();
    newMinHeap.buildHeap([5, 3, 8, 1, 2, 9, 4]);
    console.log(`Built min heap: ${newMinHeap.toArray().join(", ")}`);
    
    // Priority Queue
    console.log("\n--- Priority Queue ---");
    const pq = new PriorityQueue();
    pq.enqueue("Task A", 3);
    pq.enqueue("Task B", 1);
    pq.enqueue("Task C", 2);
    pq.enqueue("Task D", 4);
    
    console.log("Dequeuing by priority:");
    while (!pq.isEmpty()) {
        console.log(`  ${pq.dequeue()}`);
    }
    
    // Heap Sort
    console.log("\n--- Heap Sort ---");
    const arr = [64, 34, 25, 12, 22, 11, 90];
    console.log(`Original: ${arr.join(", ")}`);
    heapSort(arr);
    console.log(`Sorted: ${arr.join(", ")}`);
}

// Export for use as module
module.exports = {
    MinHeap,
    MaxHeap,
    PriorityQueue,
    heapSort
};

// Run demo if this is the main module
if (require.main === module) {
    main();
}
