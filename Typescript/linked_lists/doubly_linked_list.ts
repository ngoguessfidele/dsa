/**
 * Doubly Linked List Implementation in TypeScript
 * 
 * A linked list where each node has pointers to both next and previous nodes.
 */

// ==================== NODE CLASS ====================

/**
 * Node for Doubly Linked List
 */
class DoublyListNode<T> {
    data: T;
    prev: DoublyListNode<T> | null;
    next: DoublyListNode<T> | null;
    
    constructor(data: T) {
        this.data = data;
        this.prev = null;
        this.next = null;
    }
}

// ==================== DOUBLY LINKED LIST CLASS ====================

/**
 * Doubly Linked List
 * 
 * Time Complexities:
 *   - Insert at head: O(1)
 *   - Insert at tail: O(1) with tail pointer
 *   - Insert at position: O(n)
 *   - Delete at head: O(1)
 *   - Delete at tail: O(1) with tail pointer
 *   - Delete at position: O(n)
 *   - Search: O(n)
 * 
 * Space Complexity: O(n)
 * 
 * Strengths:
 *   - Bidirectional traversal
 *   - O(1) deletion when node is known
 *   - O(1) insertion at both ends
 * 
 * Weaknesses:
 *   - Extra memory for prev pointers
 *   - More complex than singly linked list
 */
class DoublyLinkedList<T> {
    head: DoublyListNode<T> | null;
    tail: DoublyListNode<T> | null;
    private _size: number;
    
    constructor() {
        this.head = null;
        this.tail = null;
        this._size = 0;
    }
    
    /**
     * Get the size of the list
     * Time Complexity: O(1)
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
     *   if head = null then
     *     head ← tail ← newNode
     *   else
     *     newNode.next ← head
     *     head.prev ← newNode
     *     head ← newNode
     *   end if
     *   size ← size + 1
     */
    insertAtHead(data: T): void {
        const newNode = new DoublyListNode(data);
        
        if (!this.head) {
            this.head = this.tail = newNode;
        } else {
            newNode.next = this.head;
            this.head.prev = newNode;
            this.head = newNode;
        }
        this._size++;
    }
    
    /**
     * Insert at the end
     * Time Complexity: O(1)
     * 
     * PSEUDOCODE:
     * INSERT_AT_TAIL(data):
     *   newNode ← new Node(data)
     *   if tail = null then
     *     head ← tail ← newNode
     *   else
     *     newNode.prev ← tail
     *     tail.next ← newNode
     *     tail ← newNode
     *   end if
     *   size ← size + 1
     */
    insertAtTail(data: T): void {
        const newNode = new DoublyListNode(data);
        
        if (!this.tail) {
            this.head = this.tail = newNode;
        } else {
            newNode.prev = this.tail;
            this.tail.next = newNode;
            this.tail = newNode;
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
     *   if position = size then
     *     INSERT_AT_TAIL(data)
     *     return true
     *   end if
     *   
     *   newNode ← new Node(data)
     *   current ← head
     *   for i ← 0 to position - 1 do
     *     current ← current.next
     *   end for
     *   
     *   newNode.prev ← current.prev
     *   newNode.next ← current
     *   current.prev.next ← newNode
     *   current.prev ← newNode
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
        
        if (position === this._size) {
            this.insertAtTail(data);
            return true;
        }
        
        const newNode = new DoublyListNode(data);
        let current = this.head;
        
        for (let i = 0; i < position; i++) {
            current = current!.next;
        }
        
        newNode.prev = current!.prev;
        newNode.next = current;
        current!.prev!.next = newNode;
        current!.prev = newNode;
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
     *   if head = tail then
     *     head ← tail ← null
     *   else
     *     head ← head.next
     *     head.prev ← null
     *   end if
     *   size ← size - 1
     *   return data
     */
    deleteAtHead(): T | null {
        if (!this.head) {
            return null;
        }
        
        const data = this.head.data;
        
        if (this.head === this.tail) {
            this.head = this.tail = null;
        } else {
            this.head = this.head.next;
            this.head!.prev = null;
        }
        
        this._size--;
        return data;
    }
    
    /**
     * Delete from the end
     * Time Complexity: O(1)
     * 
     * PSEUDOCODE:
     * DELETE_AT_TAIL():
     *   if tail = null then
     *     return null
     *   end if
     *   data ← tail.data
     *   if head = tail then
     *     head ← tail ← null
     *   else
     *     tail ← tail.prev
     *     tail.next ← null
     *   end if
     *   size ← size - 1
     *   return data
     */
    deleteAtTail(): T | null {
        if (!this.tail) {
            return null;
        }
        
        const data = this.tail.data;
        
        if (this.head === this.tail) {
            this.head = this.tail = null;
        } else {
            this.tail = this.tail.prev;
            this.tail!.next = null;
        }
        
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
     *   if position = size - 1 then
     *     return DELETE_AT_TAIL()
     *   end if
     *   
     *   current ← head
     *   for i ← 0 to position - 1 do
     *     current ← current.next
     *   end for
     *   
     *   data ← current.data
     *   current.prev.next ← current.next
     *   current.next.prev ← current.prev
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
        
        if (position === this._size - 1) {
            return this.deleteAtTail();
        }
        
        let current = this.head;
        for (let i = 0; i < position; i++) {
            current = current!.next;
        }
        
        const data = current!.data;
        current!.prev!.next = current!.next;
        current!.next!.prev = current!.prev;
        this._size--;
        return data;
    }
    
    /**
     * Delete by value
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * DELETE_VALUE(value):
     *   current ← head
     *   while current ≠ null do
     *     if current.data = value then
     *       if current = head then
     *         DELETE_AT_HEAD()
     *       else if current = tail then
     *         DELETE_AT_TAIL()
     *       else
     *         current.prev.next ← current.next
     *         current.next.prev ← current.prev
     *         size ← size - 1
     *       end if
     *       return true
     *     end if
     *     current ← current.next
     *   end while
     *   return false
     */
    deleteValue(value: T): boolean {
        let current = this.head;
        
        while (current) {
            if (current.data === value) {
                if (current === this.head) {
                    this.deleteAtHead();
                } else if (current === this.tail) {
                    this.deleteAtTail();
                } else {
                    current.prev!.next = current.next;
                    current.next!.prev = current.prev;
                    this._size--;
                }
                return true;
            }
            current = current.next;
        }
        
        return false;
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
     *   
     *   // Optimize: start from closer end
     *   if index < size / 2 then
     *     current ← head
     *     for i ← 0 to index - 1 do
     *       current ← current.next
     *     end for
     *   else
     *     current ← tail
     *     for i ← size - 1 down to index + 1 do
     *       current ← current.prev
     *     end for
     *   end if
     *   return current.data
     */
    get(index: number): T | null {
        if (index < 0 || index >= this._size) {
            return null;
        }
        
        let current: DoublyListNode<T> | null;
        
        // Optimize: start from closer end
        if (index < this._size / 2) {
            current = this.head;
            for (let i = 0; i < index; i++) {
                current = current!.next;
            }
        } else {
            current = this.tail;
            for (let i = this._size - 1; i > index; i--) {
                current = current!.prev;
            }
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
     *   current ← head
     *   temp ← null
     *   
     *   while current ≠ null do
     *     temp ← current.prev
     *     current.prev ← current.next
     *     current.next ← temp
     *     current ← current.prev
     *   end while
     *   
     *   // Swap head and tail
     *   temp ← head
     *   head ← tail
     *   tail ← temp
     */
    reverse(): void {
        let current = this.head;
        let temp: DoublyListNode<T> | null = null;
        
        while (current) {
            temp = current.prev;
            current.prev = current.next;
            current.next = temp;
            current = current.prev;
        }
        
        // Swap head and tail
        temp = this.head;
        this.head = this.tail;
        this.tail = temp;
    }
    
    /**
     * Check if list is palindrome
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * IS_PALINDROME():
     *   left ← head
     *   right ← tail
     *   
     *   while left ≠ right AND left.prev ≠ right do
     *     if left.data ≠ right.data then
     *       return false
     *     end if
     *     left ← left.next
     *     right ← right.prev
     *   end while
     *   
     *   return true
     */
    isPalindrome(): boolean {
        let left = this.head;
        let right = this.tail;
        
        while (left && right && left !== right && left.prev !== right) {
            if (left.data !== right.data) {
                return false;
            }
            left = left.next;
            right = right.prev;
        }
        
        return true;
    }
    
    /**
     * Traverse forward
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * TRAVERSE_FORWARD():
     *   result ← empty array
     *   current ← head
     *   while current ≠ null do
     *     result.append(current.data)
     *     current ← current.next
     *   end while
     *   return result
     */
    traverseForward(): T[] {
        const result: T[] = [];
        let current = this.head;
        
        while (current) {
            result.push(current.data);
            current = current.next;
        }
        
        return result;
    }
    
    /**
     * Traverse backward
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * TRAVERSE_BACKWARD():
     *   result ← empty array
     *   current ← tail
     *   while current ≠ null do
     *     result.append(current.data)
     *     current ← current.prev
     *   end while
     *   return result
     */
    traverseBackward(): T[] {
        const result: T[] = [];
        let current = this.tail;
        
        while (current) {
            result.push(current.data);
            current = current.prev;
        }
        
        return result;
    }
    
    /**
     * Swap nodes at positions i and j
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * SWAP_NODES(i, j):
     *   if i = j then return
     *   
     *   nodeI ← GET_NODE_AT(i)
     *   nodeJ ← GET_NODE_AT(j)
     *   
     *   // Swap data
     *   temp ← nodeI.data
     *   nodeI.data ← nodeJ.data
     *   nodeJ.data ← temp
     */
    swapNodes(i: number, j: number): boolean {
        if (i === j || i < 0 || j < 0 || i >= this._size || j >= this._size) {
            return false;
        }
        
        let nodeI = this.head;
        let nodeJ = this.head;
        
        for (let k = 0; k < i; k++) {
            nodeI = nodeI!.next;
        }
        
        for (let k = 0; k < j; k++) {
            nodeJ = nodeJ!.next;
        }
        
        // Swap data
        const temp = nodeI!.data;
        nodeI!.data = nodeJ!.data;
        nodeJ!.data = temp;
        
        return true;
    }
    
    /**
     * Convert list to array
     * Time Complexity: O(n)
     */
    toArray(): T[] {
        return this.traverseForward();
    }
    
    /**
     * Print the list
     * Time Complexity: O(n)
     */
    print(): void {
        const arr = this.toArray();
        console.log("null <-> " + arr.join(" <-> ") + " <-> null");
    }
    
    /**
     * Print forward
     */
    printForward(): void {
        console.log("Forward:", this.traverseForward().join(" -> "));
    }
    
    /**
     * Print backward
     */
    printBackward(): void {
        console.log("Backward:", this.traverseBackward().join(" -> "));
    }
}

// ==================== MAIN / DEMO ====================

function main(): void {
    console.log("=== Doubly Linked List Demo (TypeScript) ===\n");
    
    const list = new DoublyLinkedList<number>();
    
    // Insert operations
    console.log("--- Insert Operations ---");
    list.insertAtTail(1);
    list.insertAtTail(2);
    list.insertAtTail(3);
    list.insertAtHead(0);
    list.insertAtPosition(4, 4);
    list.print();
    console.log("Size:", list.size);
    
    // Traversal
    console.log("\n--- Bidirectional Traversal ---");
    list.printForward();
    list.printBackward();
    
    // Search and access
    console.log("\n--- Search and Access ---");
    console.log("Index of 2:", list.search(2));
    console.log("Element at index 3:", list.get(3));
    
    // Delete operations
    console.log("\n--- Delete Operations ---");
    list.deleteAtHead();
    console.log("After deleteAtHead:");
    list.print();
    
    list.deleteAtTail();
    console.log("After deleteAtTail:");
    list.print();
    
    list.deleteAtPosition(1);
    console.log("After deleteAtPosition(1):");
    list.print();
    
    // Rebuild for more tests
    const list2 = new DoublyLinkedList<number>();
    list2.insertAtTail(1);
    list2.insertAtTail(2);
    list2.insertAtTail(3);
    list2.insertAtTail(2);
    list2.insertAtTail(1);
    
    // Palindrome check
    console.log("\n--- Palindrome Check ---");
    console.log("List:");
    list2.print();
    console.log("Is palindrome:", list2.isPalindrome());
    
    // Reverse
    console.log("\n--- Reverse ---");
    const list3 = new DoublyLinkedList<number>();
    list3.insertAtTail(1);
    list3.insertAtTail(2);
    list3.insertAtTail(3);
    list3.insertAtTail(4);
    console.log("Original:");
    list3.print();
    list3.reverse();
    console.log("Reversed:");
    list3.print();
    
    // Swap nodes
    console.log("\n--- Swap Nodes ---");
    const list4 = new DoublyLinkedList<number>();
    list4.insertAtTail(1);
    list4.insertAtTail(2);
    list4.insertAtTail(3);
    list4.insertAtTail(4);
    console.log("Original:");
    list4.print();
    list4.swapNodes(1, 3);
    console.log("After swapping indices 1 and 3:");
    list4.print();
}

// Export for use as module
export { DoublyListNode, DoublyLinkedList };

// Run demo
main();
