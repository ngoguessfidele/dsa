/**
 * Singly Linked List Implementation in TypeScript
 * 
 * A linked list where each node points to the next node.
 */

// ==================== NODE CLASS ====================

/**
 * Node for Singly Linked List
 */
class ListNode<T> {
    data: T;
    next: ListNode<T> | null;
    
    constructor(data: T) {
        this.data = data;
        this.next = null;
    }
}

// ==================== SINGLY LINKED LIST CLASS ====================

/**
 * Singly Linked List
 * 
 * Time Complexities:
 *   - Insert at head: O(1)
 *   - Insert at tail: O(n) without tail pointer, O(1) with
 *   - Insert at position: O(n)
 *   - Delete at head: O(1)
 *   - Delete at position: O(n)
 *   - Search: O(n)
 *   - Access by index: O(n)
 * 
 * Space Complexity: O(n)
 * 
 * Strengths:
 *   - Dynamic size
 *   - Efficient insertion/deletion at head
 *   - No memory wastage
 * 
 * Weaknesses:
 *   - No random access
 *   - Extra memory for pointers
 *   - Not cache-friendly
 */
class SinglyLinkedList<T> {
    head: ListNode<T> | null;
    private _size: number;
    
    constructor() {
        this.head = null;
        this._size = 0;
    }
    
    /**
     * Get the size of the list
     * Time Complexity: O(1)
     * 
     * PSEUDOCODE:
     * SIZE():
     *   return _size
     */
    get size(): number {
        return this._size;
    }
    
    /**
     * Check if list is empty
     * Time Complexity: O(1)
     * 
     * PSEUDOCODE:
     * IS_EMPTY():
     *   return head = null
     */
    isEmpty(): boolean {
        return this.head === null;
    }
    
    /**
     * Insert at the beginning
     * Time Complexity: O(1)
     * 
     * PSEUDOCODE:
     * INSERT_AT_HEAD(data):
     *   newNode ← new Node(data)
     *   newNode.next ← head
     *   head ← newNode
     *   size ← size + 1
     */
    insertAtHead(data: T): void {
        const newNode = new ListNode(data);
        newNode.next = this.head;
        this.head = newNode;
        this._size++;
    }
    
    /**
     * Insert at the end
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * INSERT_AT_TAIL(data):
     *   newNode ← new Node(data)
     *   if head = null then
     *     head ← newNode
     *   else
     *     current ← head
     *     while current.next ≠ null do
     *       current ← current.next
     *     end while
     *     current.next ← newNode
     *   end if
     *   size ← size + 1
     */
    insertAtTail(data: T): void {
        const newNode = new ListNode(data);
        
        if (!this.head) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = newNode;
        }
        this._size++;
    }
    
    /**
     * Insert at a specific position
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * INSERT_AT_POSITION(data, position):
     *   if position < 0 OR position > size then
     *     return false
     *   end if
     *   if position = 0 then
     *     INSERT_AT_HEAD(data)
     *     return true
     *   end if
     *   
     *   newNode ← new Node(data)
     *   current ← head
     *   for i ← 0 to position - 2 do
     *     current ← current.next
     *   end for
     *   newNode.next ← current.next
     *   current.next ← newNode
     *   size ← size + 1
     *   return true
     */
    insertAtPosition(data: T, position: number): boolean {
        if (position < 0 || position > this._size) {
            return false;
        }
        
        if (position === 0) {
            this.insertAtHead(data);
            return true;
        }
        
        const newNode = new ListNode(data);
        let current = this.head;
        
        for (let i = 0; i < position - 1; i++) {
            current = current!.next;
        }
        
        newNode.next = current!.next;
        current!.next = newNode;
        this._size++;
        return true;
    }
    
    /**
     * Delete from the beginning
     * Time Complexity: O(1)
     * 
     * PSEUDOCODE:
     * DELETE_AT_HEAD():
     *   if head = null then
     *     return null
     *   end if
     *   data ← head.data
     *   head ← head.next
     *   size ← size - 1
     *   return data
     */
    deleteAtHead(): T | null {
        if (!this.head) {
            return null;
        }
        
        const data = this.head.data;
        this.head = this.head.next;
        this._size--;
        return data;
    }
    
    /**
     * Delete from the end
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * DELETE_AT_TAIL():
     *   if head = null then
     *     return null
     *   end if
     *   if head.next = null then
     *     data ← head.data
     *     head ← null
     *     size ← size - 1
     *     return data
     *   end if
     *   
     *   current ← head
     *   while current.next.next ≠ null do
     *     current ← current.next
     *   end while
     *   data ← current.next.data
     *   current.next ← null
     *   size ← size - 1
     *   return data
     */
    deleteAtTail(): T | null {
        if (!this.head) {
            return null;
        }
        
        if (!this.head.next) {
            const data = this.head.data;
            this.head = null;
            this._size--;
            return data;
        }
        
        let current = this.head;
        while (current.next!.next) {
            current = current.next!;
        }
        
        const data = current.next!.data;
        current.next = null;
        this._size--;
        return data;
    }
    
    /**
     * Delete at a specific position
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * DELETE_AT_POSITION(position):
     *   if position < 0 OR position ≥ size then
     *     return null
     *   end if
     *   if position = 0 then
     *     return DELETE_AT_HEAD()
     *   end if
     *   
     *   current ← head
     *   for i ← 0 to position - 2 do
     *     current ← current.next
     *   end for
     *   data ← current.next.data
     *   current.next ← current.next.next
     *   size ← size - 1
     *   return data
     */
    deleteAtPosition(position: number): T | null {
        if (position < 0 || position >= this._size) {
            return null;
        }
        
        if (position === 0) {
            return this.deleteAtHead();
        }
        
        let current = this.head;
        for (let i = 0; i < position - 1; i++) {
            current = current!.next;
        }
        
        const data = current!.next!.data;
        current!.next = current!.next!.next;
        this._size--;
        return data;
    }
    
    /**
     * Delete by value
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * DELETE_VALUE(value):
     *   if head = null then
     *     return false
     *   end if
     *   if head.data = value then
     *     DELETE_AT_HEAD()
     *     return true
     *   end if
     *   
     *   current ← head
     *   while current.next ≠ null AND current.next.data ≠ value do
     *     current ← current.next
     *   end while
     *   
     *   if current.next = null then
     *     return false
     *   end if
     *   current.next ← current.next.next
     *   size ← size - 1
     *   return true
     */
    deleteValue(value: T): boolean {
        if (!this.head) {
            return false;
        }
        
        if (this.head.data === value) {
            this.deleteAtHead();
            return true;
        }
        
        let current = this.head;
        while (current.next && current.next.data !== value) {
            current = current.next;
        }
        
        if (!current.next) {
            return false;
        }
        
        current.next = current.next.next;
        this._size--;
        return true;
    }
    
    /**
     * Search for a value
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * SEARCH(value):
     *   current ← head
     *   index ← 0
     *   while current ≠ null do
     *     if current.data = value then
     *       return index
     *     end if
     *     current ← current.next
     *     index ← index + 1
     *   end while
     *   return -1
     */
    search(value: T): number {
        let current = this.head;
        let index = 0;
        
        while (current) {
            if (current.data === value) {
                return index;
            }
            current = current.next;
            index++;
        }
        
        return -1;
    }
    
    /**
     * Get element at index
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * GET(index):
     *   if index < 0 OR index ≥ size then
     *     return null
     *   end if
     *   current ← head
     *   for i ← 0 to index - 1 do
     *     current ← current.next
     *   end for
     *   return current.data
     */
    get(index: number): T | null {
        if (index < 0 || index >= this._size) {
            return null;
        }
        
        let current = this.head;
        for (let i = 0; i < index; i++) {
            current = current!.next;
        }
        
        return current!.data;
    }
    
    /**
     * Reverse the list
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * REVERSE():
     *   prev ← null
     *   current ← head
     *   while current ≠ null do
     *     next ← current.next
     *     current.next ← prev
     *     prev ← current
     *     current ← next
     *   end while
     *   head ← prev
     */
    reverse(): void {
        let prev: ListNode<T> | null = null;
        let current = this.head;
        
        while (current) {
            const next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }
        
        this.head = prev;
    }
    
    /**
     * Detect cycle in the list
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * HAS_CYCLE():
     *   slow ← head
     *   fast ← head
     *   while fast ≠ null AND fast.next ≠ null do
     *     slow ← slow.next
     *     fast ← fast.next.next
     *     if slow = fast then
     *       return true
     *     end if
     *   end while
     *   return false
     */
    hasCycle(): boolean {
        let slow = this.head;
        let fast = this.head;
        
        while (fast && fast.next) {
            slow = slow!.next;
            fast = fast.next.next;
            
            if (slow === fast) {
                return true;
            }
        }
        
        return false;
    }
    
    /**
     * Get the middle element
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * GET_MIDDLE():
     *   slow ← head
     *   fast ← head
     *   while fast ≠ null AND fast.next ≠ null do
     *     slow ← slow.next
     *     fast ← fast.next.next
     *   end while
     *   return slow.data
     */
    getMiddle(): T | null {
        if (!this.head) {
            return null;
        }
        
        let slow: ListNode<T> | null = this.head;
        let fast: ListNode<T> | null = this.head;
        
        while (fast && fast.next) {
            slow = slow!.next;
            fast = fast.next.next;
        }
        
        return slow!.data;
    }
    
    /**
     * Get nth element from end
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * GET_NTH_FROM_END(n):
     *   first ← head
     *   second ← head
     *   
     *   // Move first n nodes ahead
     *   for i ← 0 to n - 1 do
     *     if first = null then return null
     *     first ← first.next
     *   end for
     *   
     *   // Move both until first reaches end
     *   while first ≠ null do
     *     first ← first.next
     *     second ← second.next
     *   end while
     *   
     *   return second.data
     */
    getNthFromEnd(n: number): T | null {
        let first: ListNode<T> | null = this.head;
        let second: ListNode<T> | null = this.head;
        
        // Move first n nodes ahead
        for (let i = 0; i < n; i++) {
            if (!first) return null;
            first = first.next;
        }
        
        // Move both until first reaches end
        while (first) {
            first = first.next;
            second = second!.next;
        }
        
        return second ? second.data : null;
    }
    
    /**
     * Remove duplicates from sorted list
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * REMOVE_DUPLICATES():
     *   current ← head
     *   while current ≠ null AND current.next ≠ null do
     *     if current.data = current.next.data then
     *       current.next ← current.next.next
     *       size ← size - 1
     *     else
     *       current ← current.next
     *     end if
     *   end while
     */
    removeDuplicates(): void {
        let current = this.head;
        
        while (current && current.next) {
            if (current.data === current.next.data) {
                current.next = current.next.next;
                this._size--;
            } else {
                current = current.next;
            }
        }
    }
    
    /**
     * Convert list to array
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * TO_ARRAY():
     *   arr ← empty array
     *   current ← head
     *   while current ≠ null do
     *     arr.append(current.data)
     *     current ← current.next
     *   end while
     *   return arr
     */
    toArray(): T[] {
        const arr: T[] = [];
        let current = this.head;
        
        while (current) {
            arr.push(current.data);
            current = current.next;
        }
        
        return arr;
    }
    
    /**
     * Print the list
     * Time Complexity: O(n)
     */
    print(): void {
        const arr = this.toArray();
        console.log(arr.join(" -> ") + " -> null");
    }
}

// ==================== UTILITY FUNCTIONS ====================

/**
 * Merge two sorted linked lists
 * Time Complexity: O(n + m)
 * Space Complexity: O(1)
 * 
 * PSEUDOCODE:
 * MERGE_SORTED_LISTS(l1, l2):
 *   dummy ← new Node(0)
 *   current ← dummy
 *   
 *   while l1 ≠ null AND l2 ≠ null do
 *     if l1.data ≤ l2.data then
 *       current.next ← l1
 *       l1 ← l1.next
 *     else
 *       current.next ← l2
 *       l2 ← l2.next
 *     end if
 *     current ← current.next
 *   end while
 *   
 *   current.next ← l1 if l1 ≠ null else l2
 *   return dummy.next
 */
function mergeSortedLists<T>(
    l1: ListNode<T> | null,
    l2: ListNode<T> | null
): ListNode<T> | null {
    const dummy = new ListNode<T>(null as any);
    let current = dummy;
    
    while (l1 && l2) {
        if (l1.data <= l2.data) {
            current.next = l1;
            l1 = l1.next;
        } else {
            current.next = l2;
            l2 = l2.next;
        }
        current = current.next;
    }
    
    current.next = l1 || l2;
    return dummy.next;
}

// ==================== MAIN / DEMO ====================

function main(): void {
    console.log("=== Singly Linked List Demo (TypeScript) ===\n");
    
    const list = new SinglyLinkedList<number>();
    
    // Insert operations
    console.log("--- Insert Operations ---");
    list.insertAtTail(1);
    list.insertAtTail(2);
    list.insertAtTail(3);
    list.insertAtHead(0);
    list.insertAtPosition(4, 4);
    list.print();
    console.log("Size:", list.size);
    
    // Search operations
    console.log("\n--- Search Operations ---");
    console.log("Index of 2:", list.search(2));
    console.log("Element at index 3:", list.get(3));
    console.log("Middle element:", list.getMiddle());
    console.log("2nd from end:", list.getNthFromEnd(2));
    
    // Delete operations
    console.log("\n--- Delete Operations ---");
    list.deleteAtHead();
    console.log("After deleteAtHead:");
    list.print();
    
    list.deleteAtTail();
    console.log("After deleteAtTail:");
    list.print();
    
    // Reverse
    console.log("\n--- Reverse ---");
    list.reverse();
    console.log("After reverse:");
    list.print();
    
    // Cycle detection
    console.log("\n--- Cycle Detection ---");
    console.log("Has cycle:", list.hasCycle());
    
    // Merge sorted lists
    console.log("\n--- Merge Sorted Lists ---");
    const list1 = new SinglyLinkedList<number>();
    const list2 = new SinglyLinkedList<number>();
    
    list1.insertAtTail(1);
    list1.insertAtTail(3);
    list1.insertAtTail(5);
    
    list2.insertAtTail(2);
    list2.insertAtTail(4);
    list2.insertAtTail(6);
    
    console.log("List 1:");
    list1.print();
    console.log("List 2:");
    list2.print();
    
    const merged = mergeSortedLists(list1.head, list2.head);
    const mergedList = new SinglyLinkedList<number>();
    mergedList.head = merged;
    console.log("Merged:");
    mergedList.print();
}

// Export for use as module
export { ListNode, SinglyLinkedList, mergeSortedLists };

// Run demo
main();
