/**
 * Singly Linked List Implementation in JavaScript
 * 
 * This file contains a complete implementation of a singly linked list
 * with all common operations including pseudocode, time/space complexity.
 */

// ==================== NODE CLASS ====================

/**
 * Node class for Singly Linked List
 */
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

// ==================== SINGLY LINKED LIST CLASS ====================

/**
 * Singly Linked List
 * 
 * Strengths:
 *   - Dynamic size
 *   - Efficient insertion/deletion at beginning O(1)
 *   - Memory efficient (no pre-allocation)
 *   - No memory waste
 * 
 * Weaknesses:
 *   - No random access O(n) to reach element
 *   - Extra memory for pointers
 *   - Not cache friendly
 *   - Cannot traverse backwards
 */
class SinglyLinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    // ==================== INSERTION OPERATIONS ====================

    /**
     * Insert at the beginning
     * Time Complexity: O(1)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * INSERT_AT_BEGINNING(data):
     *   newNode ← CREATE_NODE(data)
     *   newNode.next ← head
     *   head ← newNode
     *   size ← size + 1
     */
    insertAtBeginning(data) {
        const newNode = new Node(data);
        newNode.next = this.head;
        this.head = newNode;
        this.size++;
    }

    /**
     * Insert at the end
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * INSERT_AT_END(data):
     *   newNode ← CREATE_NODE(data)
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
    insertAtEnd(data) {
        const newNode = new Node(data);
        
        if (this.head === null) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next !== null) {
                current = current.next;
            }
            current.next = newNode;
        }
        this.size++;
    }

    /**
     * Insert at specific position
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * INSERT_AT_POSITION(data, position):
     *   if position < 0 OR position > size then return false
     *   if position = 0 then
     *     INSERT_AT_BEGINNING(data)
     *   else
     *     newNode ← CREATE_NODE(data)
     *     current ← head
     *     for i ← 0 to position-2 do
     *       current ← current.next
     *     end for
     *     newNode.next ← current.next
     *     current.next ← newNode
     *     size ← size + 1
     *   end if
     *   return true
     */
    insertAtPosition(data, position) {
        if (position < 0 || position > this.size) {
            return false;
        }
        
        if (position === 0) {
            this.insertAtBeginning(data);
            return true;
        }
        
        const newNode = new Node(data);
        let current = this.head;
        
        for (let i = 0; i < position - 1; i++) {
            current = current.next;
        }
        
        newNode.next = current.next;
        current.next = newNode;
        this.size++;
        return true;
    }

    // ==================== DELETION OPERATIONS ====================

    /**
     * Delete from beginning
     * Time Complexity: O(1)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * DELETE_FROM_BEGINNING():
     *   if head = null then return null
     *   data ← head.data
     *   head ← head.next
     *   size ← size - 1
     *   return data
     */
    deleteFromBeginning() {
        if (this.head === null) {
            return null;
        }
        
        const data = this.head.data;
        this.head = this.head.next;
        this.size--;
        return data;
    }

    /**
     * Delete from end
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * DELETE_FROM_END():
     *   if head = null then return null
     *   if head.next = null then
     *     data ← head.data
     *     head ← null
     *     size ← size - 1
     *     return data
     *   end if
     *   current ← head
     *   while current.next.next ≠ null do
     *     current ← current.next
     *   end while
     *   data ← current.next.data
     *   current.next ← null
     *   size ← size - 1
     *   return data
     */
    deleteFromEnd() {
        if (this.head === null) {
            return null;
        }
        
        if (this.head.next === null) {
            const data = this.head.data;
            this.head = null;
            this.size--;
            return data;
        }
        
        let current = this.head;
        while (current.next.next !== null) {
            current = current.next;
        }
        
        const data = current.next.data;
        current.next = null;
        this.size--;
        return data;
    }

    /**
     * Delete at specific position
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * DELETE_AT_POSITION(position):
     *   if position < 0 OR position >= size then return null
     *   if position = 0 then
     *     return DELETE_FROM_BEGINNING()
     *   end if
     *   current ← head
     *   for i ← 0 to position-2 do
     *     current ← current.next
     *   end for
     *   data ← current.next.data
     *   current.next ← current.next.next
     *   size ← size - 1
     *   return data
     */
    deleteAtPosition(position) {
        if (position < 0 || position >= this.size) {
            return null;
        }
        
        if (position === 0) {
            return this.deleteFromBeginning();
        }
        
        let current = this.head;
        for (let i = 0; i < position - 1; i++) {
            current = current.next;
        }
        
        const data = current.next.data;
        current.next = current.next.next;
        this.size--;
        return data;
    }

    /**
     * Delete by value
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * DELETE_BY_VALUE(value):
     *   if head = null then return false
     *   if head.data = value then
     *     DELETE_FROM_BEGINNING()
     *     return true
     *   end if
     *   current ← head
     *   while current.next ≠ null AND current.next.data ≠ value do
     *     current ← current.next
     *   end while
     *   if current.next = null then return false
     *   current.next ← current.next.next
     *   size ← size - 1
     *   return true
     */
    deleteByValue(value) {
        if (this.head === null) {
            return false;
        }
        
        if (this.head.data === value) {
            this.deleteFromBeginning();
            return true;
        }
        
        let current = this.head;
        while (current.next !== null && current.next.data !== value) {
            current = current.next;
        }
        
        if (current.next === null) {
            return false;
        }
        
        current.next = current.next.next;
        this.size--;
        return true;
    }

    // ==================== SEARCH OPERATIONS ====================

    /**
     * Search for element
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * SEARCH(value):
     *   current ← head
     *   index ← 0
     *   while current ≠ null do
     *     if current.data = value then return index
     *     current ← current.next
     *     index ← index + 1
     *   end while
     *   return -1
     */
    search(value) {
        let current = this.head;
        let index = 0;
        
        while (current !== null) {
            if (current.data === value) {
                return index;
            }
            current = current.next;
            index++;
        }
        
        return -1;
    }

    /**
     * Get element at position
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * GET(position):
     *   if position < 0 OR position >= size then return null
     *   current ← head
     *   for i ← 0 to position-1 do
     *     current ← current.next
     *   end for
     *   return current.data
     */
    get(position) {
        if (position < 0 || position >= this.size) {
            return null;
        }
        
        let current = this.head;
        for (let i = 0; i < position; i++) {
            current = current.next;
        }
        
        return current.data;
    }

    // ==================== UTILITY OPERATIONS ====================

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
    reverse() {
        let prev = null;
        let current = this.head;
        
        while (current !== null) {
            const next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }
        
        this.head = prev;
    }

    /**
     * Check if list is empty
     * Time Complexity: O(1)
     * Space Complexity: O(1)
     */
    isEmpty() {
        return this.head === null;
    }

    /**
     * Get size of list
     * Time Complexity: O(1)
     * Space Complexity: O(1)
     */
    getSize() {
        return this.size;
    }

    /**
     * Convert to array
     * Time Complexity: O(n)
     * Space Complexity: O(n)
     */
    toArray() {
        const result = [];
        let current = this.head;
        
        while (current !== null) {
            result.push(current.data);
            current = current.next;
        }
        
        return result;
    }

    /**
     * Print the list
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     */
    print() {
        const elements = [];
        let current = this.head;
        
        while (current !== null) {
            elements.push(current.data);
            current = current.next;
        }
        
        console.log(elements.join(" -> ") + " -> NULL");
    }

    /**
     * Detect cycle in linked list (Floyd's Algorithm)
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * HAS_CYCLE():
     *   if head = null then return false
     *   slow ← head
     *   fast ← head
     *   while fast ≠ null AND fast.next ≠ null do
     *     slow ← slow.next
     *     fast ← fast.next.next
     *     if slow = fast then return true
     *   end while
     *   return false
     */
    hasCycle() {
        if (this.head === null) {
            return false;
        }
        
        let slow = this.head;
        let fast = this.head;
        
        while (fast !== null && fast.next !== null) {
            slow = slow.next;
            fast = fast.next.next;
            
            if (slow === fast) {
                return true;
            }
        }
        
        return false;
    }

    /**
     * Find middle element
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * GET_MIDDLE():
     *   if head = null then return null
     *   slow ← head
     *   fast ← head
     *   while fast.next ≠ null AND fast.next.next ≠ null do
     *     slow ← slow.next
     *     fast ← fast.next.next
     *   end while
     *   return slow.data
     */
    getMiddle() {
        if (this.head === null) {
            return null;
        }
        
        let slow = this.head;
        let fast = this.head;
        
        while (fast.next !== null && fast.next.next !== null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        
        return slow.data;
    }

    /**
     * Remove duplicates from sorted list
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * REMOVE_DUPLICATES():
     *   if head = null then return
     *   current ← head
     *   while current.next ≠ null do
     *     if current.data = current.next.data then
     *       current.next ← current.next.next
     *       size ← size - 1
     *     else
     *       current ← current.next
     *     end if
     *   end while
     */
    removeDuplicates() {
        if (this.head === null) {
            return;
        }
        
        let current = this.head;
        
        while (current.next !== null) {
            if (current.data === current.next.data) {
                current.next = current.next.next;
                this.size--;
            } else {
                current = current.next;
            }
        }
    }

    /**
     * Get nth node from end
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * GET_NTH_FROM_END(n):
     *   if n <= 0 OR n > size then return null
     *   first ← head
     *   second ← head
     *   for i ← 0 to n-1 do
     *     first ← first.next
     *   end for
     *   while first ≠ null do
     *     first ← first.next
     *     second ← second.next
     *   end while
     *   return second.data
     */
    getNthFromEnd(n) {
        if (n <= 0 || n > this.size) {
            return null;
        }
        
        let first = this.head;
        let second = this.head;
        
        // Move first n nodes ahead
        for (let i = 0; i < n; i++) {
            first = first.next;
        }
        
        // Move both until first reaches end
        while (first !== null) {
            first = first.next;
            second = second.next;
        }
        
        return second.data;
    }
}

// ==================== MAIN / DEMO ====================

function main() {
    console.log("=== Singly Linked List Demo ===\n");
    
    const list = new SinglyLinkedList();
    
    // Insert elements
    console.log("Inserting elements...");
    list.insertAtEnd(10);
    list.insertAtEnd(20);
    list.insertAtEnd(30);
    list.insertAtBeginning(5);
    list.insertAtPosition(15, 2);
    
    console.log("List after insertions:");
    list.print();
    console.log(`Size: ${list.getSize()}`);
    
    // Search
    console.log(`\nSearch for 20: index ${list.search(20)}`);
    console.log(`Search for 100: index ${list.search(100)}`);
    
    // Get elements
    console.log(`\nElement at position 2: ${list.get(2)}`);
    console.log(`Middle element: ${list.getMiddle()}`);
    console.log(`2nd element from end: ${list.getNthFromEnd(2)}`);
    
    // Delete
    console.log("\nDeleting from beginning...");
    list.deleteFromBeginning();
    list.print();
    
    console.log("Deleting from end...");
    list.deleteFromEnd();
    list.print();
    
    console.log("Deleting value 15...");
    list.deleteByValue(15);
    list.print();
    
    // Reverse
    console.log("\nReversing list...");
    list.reverse();
    list.print();
    
    // Has cycle
    console.log(`\nHas cycle: ${list.hasCycle()}`);
    
    console.log("\nConverted to array:", list.toArray());
}

// Export for use as module
module.exports = {
    Node,
    SinglyLinkedList
};

// Run demo if this is the main module
if (require.main === module) {
    main();
}
