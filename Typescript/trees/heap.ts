/**
 * Heap and Priority Queue Implementation in TypeScript
 * 
 * Binary heap implementation for min-heap, max-heap, and priority queue.
 */

// ==================== MIN HEAP CLASS ====================

/**
 * Min Heap
 * 
 * Time Complexities:
 *   - Insert: O(log n)
 *   - Extract Min: O(log n)
 *   - Peek: O(1)
 *   - Build Heap: O(n)
 * 
 * Space Complexity: O(n)
 * 
 * Strengths:
 *   - Efficient priority queue operations
 *   - O(1) access to minimum
 *   - In-place heap sort
 * 
 * Weaknesses:
 *   - O(n) search
 *   - Not stable
 */
class MinHeap<T> {
    protected heap: T[];
    
    constructor(arr: T[] = []) {
        this.heap = [];
        if (arr.length > 0) {
            this.buildHeap(arr);
        }
    }
    
    /**
     * Get parent index
     */
    protected parent(i: number): number {
        return Math.floor((i - 1) / 2);
    }
    
    /**
     * Get left child index
     */
    protected leftChild(i: number): number {
        return 2 * i + 1;
    }
    
    /**
     * Get right child index
     */
    protected rightChild(i: number): number {
        return 2 * i + 2;
    }
    
    /**
     * Swap two elements
     */
    protected swap(i: number, j: number): void {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }
    
    /**
     * Get heap size
     */
    get size(): number {
        return this.heap.length;
    }
    
    /**
     * Check if heap is empty
     */
    isEmpty(): boolean {
        return this.heap.length === 0;
    }
    
    /**
     * Peek at minimum element
     * Time Complexity: O(1)
     * 
     * PSEUDOCODE:
     * PEEK():
     *   return heap[0] if not empty else null
     */
    peek(): T | undefined {
        return this.heap[0];
    }
    
    /**
     * Heapify up (bubble up)
     * Time Complexity: O(log n)
     * 
     * PSEUDOCODE:
     * HEAPIFY_UP(index):
     *   while index > 0 AND heap[parent(index)] > heap[index] do
     *     swap heap[parent(index)] and heap[index]
     *     index ← parent(index)
     *   end while
     */
    protected heapifyUp(index: number): void {
        while (index > 0 && this.heap[this.parent(index)] > this.heap[index]) {
            this.swap(this.parent(index), index);
            index = this.parent(index);
        }
    }
    
    /**
     * Heapify down (bubble down)
     * Time Complexity: O(log n)
     * 
     * PSEUDOCODE:
     * HEAPIFY_DOWN(index):
     *   smallest ← index
     *   left ← leftChild(index)
     *   right ← rightChild(index)
     *   
     *   if left < size AND heap[left] < heap[smallest] then
     *     smallest ← left
     *   end if
     *   if right < size AND heap[right] < heap[smallest] then
     *     smallest ← right
     *   end if
     *   
     *   if smallest ≠ index then
     *     swap heap[index] and heap[smallest]
     *     HEAPIFY_DOWN(smallest)
     *   end if
     */
    protected heapifyDown(index: number): void {
        let smallest = index;
        const left = this.leftChild(index);
        const right = this.rightChild(index);
        
        if (left < this.size && this.heap[left] < this.heap[smallest]) {
            smallest = left;
        }
        
        if (right < this.size && this.heap[right] < this.heap[smallest]) {
            smallest = right;
        }
        
        if (smallest !== index) {
            this.swap(index, smallest);
            this.heapifyDown(smallest);
        }
    }
    
    /**
     * Insert a value
     * Time Complexity: O(log n)
     * 
     * PSEUDOCODE:
     * INSERT(value):
     *   heap.append(value)
     *   HEAPIFY_UP(size - 1)
     */
    insert(value: T): void {
        this.heap.push(value);
        this.heapifyUp(this.size - 1);
    }
    
    /**
     * Extract minimum element
     * Time Complexity: O(log n)
     * 
     * PSEUDOCODE:
     * EXTRACT_MIN():
     *   if heap is empty then return null
     *   min ← heap[0]
     *   heap[0] ← heap[size - 1]
     *   heap.removeLast()
     *   HEAPIFY_DOWN(0)
     *   return min
     */
    extractMin(): T | undefined {
        if (this.isEmpty()) {
            return undefined;
        }
        
        const min = this.heap[0];
        this.heap[0] = this.heap[this.size - 1];
        this.heap.pop();
        this.heapifyDown(0);
        
        return min;
    }
    
    /**
     * Build heap from array
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * BUILD_HEAP(arr):
     *   heap ← arr
     *   for i ← size/2 - 1 down to 0 do
     *     HEAPIFY_DOWN(i)
     *   end for
     */
    buildHeap(arr: T[]): void {
        this.heap = [...arr];
        
        for (let i = Math.floor(this.size / 2) - 1; i >= 0; i--) {
            this.heapifyDown(i);
        }
    }
    
    /**
     * Get heap as array
     */
    toArray(): T[] {
        return [...this.heap];
    }
}

// ==================== MAX HEAP CLASS ====================

/**
 * Max Heap
 * 
 * Same as Min Heap but maintains max element at root.
 */
class MaxHeap<T> extends MinHeap<T> {
    constructor(arr: T[] = []) {
        super(arr);
    }
    
    /**
     * Heapify up for max heap
     */
    protected heapifyUp(index: number): void {
        while (index > 0 && this.heap[this.parent(index)] < this.heap[index]) {
            this.swap(this.parent(index), index);
            index = this.parent(index);
        }
    }
    
    /**
     * Heapify down for max heap
     */
    protected heapifyDown(index: number): void {
        let largest = index;
        const left = this.leftChild(index);
        const right = this.rightChild(index);
        
        if (left < this.size && this.heap[left] > this.heap[largest]) {
            largest = left;
        }
        
        if (right < this.size && this.heap[right] > this.heap[largest]) {
            largest = right;
        }
        
        if (largest !== index) {
            this.swap(index, largest);
            this.heapifyDown(largest);
        }
    }
    
    /**
     * Extract maximum element
     */
    extractMax(): T | undefined {
        return this.extractMin(); // Reuses parent logic with overridden heapifyDown
    }
}

// ==================== PRIORITY QUEUE CLASS ====================

interface PriorityQueueItem<T> {
    value: T;
    priority: number;
}

/**
 * Priority Queue
 * 
 * Uses min heap internally - lower priority number = higher priority
 */
class PriorityQueue<T> {
    private heap: PriorityQueueItem<T>[];
    
    constructor() {
        this.heap = [];
    }
    
    private parent(i: number): number {
        return Math.floor((i - 1) / 2);
    }
    
    private leftChild(i: number): number {
        return 2 * i + 1;
    }
    
    private rightChild(i: number): number {
        return 2 * i + 2;
    }
    
    private swap(i: number, j: number): void {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }
    
    get size(): number {
        return this.heap.length;
    }
    
    isEmpty(): boolean {
        return this.heap.length === 0;
    }
    
    /**
     * Heapify up for priority queue
     */
    private heapifyUp(index: number): void {
        while (index > 0 && this.heap[this.parent(index)].priority > this.heap[index].priority) {
            this.swap(this.parent(index), index);
            index = this.parent(index);
        }
    }
    
    /**
     * Heapify down for priority queue
     */
    private heapifyDown(index: number): void {
        let smallest = index;
        const left = this.leftChild(index);
        const right = this.rightChild(index);
        
        if (left < this.size && this.heap[left].priority < this.heap[smallest].priority) {
            smallest = left;
        }
        
        if (right < this.size && this.heap[right].priority < this.heap[smallest].priority) {
            smallest = right;
        }
        
        if (smallest !== index) {
            this.swap(index, smallest);
            this.heapifyDown(smallest);
        }
    }
    
    /**
     * Enqueue with priority
     * Time Complexity: O(log n)
     * 
     * PSEUDOCODE:
     * ENQUEUE(value, priority):
     *   heap.append({value, priority})
     *   HEAPIFY_UP(size - 1)
     */
    enqueue(value: T, priority: number): void {
        this.heap.push({ value, priority });
        this.heapifyUp(this.size - 1);
    }
    
    /**
     * Dequeue highest priority element
     * Time Complexity: O(log n)
     * 
     * PSEUDOCODE:
     * DEQUEUE():
     *   if heap is empty then return null
     *   item ← heap[0]
     *   heap[0] ← heap[size - 1]
     *   heap.removeLast()
     *   HEAPIFY_DOWN(0)
     *   return item.value
     */
    dequeue(): T | undefined {
        if (this.isEmpty()) {
            return undefined;
        }
        
        const item = this.heap[0];
        this.heap[0] = this.heap[this.size - 1];
        this.heap.pop();
        this.heapifyDown(0);
        
        return item.value;
    }
    
    /**
     * Peek at highest priority element
     * Time Complexity: O(1)
     */
    peek(): T | undefined {
        return this.heap[0]?.value;
    }
    
    /**
     * Get priority of front element
     */
    peekPriority(): number | undefined {
        return this.heap[0]?.priority;
    }
}

// ==================== HEAP SORT ====================

/**
 * Heap Sort
 * Time Complexity: O(n log n)
 * Space Complexity: O(1) in-place
 * 
 * Strengths:
 *   - Guaranteed O(n log n)
 *   - In-place sorting
 * 
 * Weaknesses:
 *   - Not stable
 *   - Poor cache performance
 * 
 * PSEUDOCODE:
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
function heapSort<T>(arr: T[]): T[] {
    const n = arr.length;
    
    const heapify = (size: number, i: number): void => {
        let largest = i;
        const left = 2 * i + 1;
        const right = 2 * i + 2;
        
        if (left < size && arr[left] > arr[largest]) {
            largest = left;
        }
        
        if (right < size && arr[right] > arr[largest]) {
            largest = right;
        }
        
        if (largest !== i) {
            [arr[i], arr[largest]] = [arr[largest], arr[i]];
            heapify(size, largest);
        }
    };
    
    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(n, i);
    }
    
    // Extract elements
    for (let i = n - 1; i > 0; i--) {
        [arr[0], arr[i]] = [arr[i], arr[0]];
        heapify(i, 0);
    }
    
    return arr;
}

/**
 * Find k largest elements
 * Time Complexity: O(n log k)
 * 
 * PSEUDOCODE:
 * K_LARGEST(arr, k):
 *   minHeap ← new MinHeap()
 *   for each num in arr do
 *     minHeap.insert(num)
 *     if minHeap.size > k then
 *       minHeap.extractMin()
 *     end if
 *   end for
 *   return minHeap elements
 */
function kLargestElements<T>(arr: T[], k: number): T[] {
    const minHeap = new MinHeap<T>();
    
    for (const num of arr) {
        minHeap.insert(num);
        if (minHeap.size > k) {
            minHeap.extractMin();
        }
    }
    
    return minHeap.toArray();
}

/**
 * Find k smallest elements
 * Time Complexity: O(n log k)
 */
function kSmallestElements<T>(arr: T[], k: number): T[] {
    const maxHeap = new MaxHeap<T>();
    
    for (const num of arr) {
        maxHeap.insert(num);
        if (maxHeap.size > k) {
            maxHeap.extractMax();
        }
    }
    
    return maxHeap.toArray();
}

// ==================== MAIN / DEMO ====================

function main(): void {
    console.log("=== Heap and Priority Queue Demo (TypeScript) ===\n");
    
    // Min Heap
    console.log("--- Min Heap ---");
    const minHeap = new MinHeap<number>();
    [5, 3, 8, 1, 9, 2].forEach(n => minHeap.insert(n));
    console.log("After inserting [5, 3, 8, 1, 9, 2]:");
    console.log("Heap array:", minHeap.toArray());
    console.log("Peek (min):", minHeap.peek());
    console.log("Extract min:", minHeap.extractMin());
    console.log("After extract:", minHeap.toArray());
    
    // Max Heap
    console.log("\n--- Max Heap ---");
    const maxHeap = new MaxHeap<number>();
    [5, 3, 8, 1, 9, 2].forEach(n => maxHeap.insert(n));
    console.log("After inserting [5, 3, 8, 1, 9, 2]:");
    console.log("Heap array:", maxHeap.toArray());
    console.log("Peek (max):", maxHeap.peek());
    console.log("Extract max:", maxHeap.extractMax());
    console.log("After extract:", maxHeap.toArray());
    
    // Build heap from array
    console.log("\n--- Build Heap from Array ---");
    const arr = [4, 10, 3, 5, 1];
    const heapFromArray = new MinHeap(arr);
    console.log(`Original: [${arr.join(", ")}]`);
    console.log(`Min heap: [${heapFromArray.toArray().join(", ")}]`);
    
    // Priority Queue
    console.log("\n--- Priority Queue ---");
    const pq = new PriorityQueue<string>();
    pq.enqueue("Low priority task", 3);
    pq.enqueue("High priority task", 1);
    pq.enqueue("Medium priority task", 2);
    console.log("Enqueued: High(1), Medium(2), Low(3)");
    console.log("Dequeue order:");
    while (!pq.isEmpty()) {
        console.log(`  - ${pq.dequeue()}`);
    }
    
    // Heap Sort
    console.log("\n--- Heap Sort ---");
    const unsorted = [64, 34, 25, 12, 22, 11, 90];
    console.log(`Original: [${unsorted.join(", ")}]`);
    console.log(`Sorted: [${heapSort([...unsorted]).join(", ")}]`);
    
    // K largest/smallest
    console.log("\n--- K Largest/Smallest ---");
    const nums = [3, 2, 1, 5, 6, 4];
    const k = 3;
    console.log(`Array: [${nums.join(", ")}], k = ${k}`);
    console.log(`${k} largest: [${kLargestElements(nums, k).join(", ")}]`);
    console.log(`${k} smallest: [${kSmallestElements(nums, k).join(", ")}]`);
}

// Export for use as module
export {
    MinHeap,
    MaxHeap,
    PriorityQueue,
    heapSort,
    kLargestElements,
    kSmallestElements
};

// Run demo
main();
