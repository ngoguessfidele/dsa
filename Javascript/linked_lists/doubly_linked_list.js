/**
 * Doubly Linked List Implementation in JavaScript
 * 
 * This file contains a complete implementation of a doubly linked list
 * with all common operations including pseudocode, time/space complexity.
 */

// ==================== NODE CLASS ====================

/**
 * Node class for Doubly Linked List
 */
class Node {
    constructor(data) {
        this.data = data;
        this.prev = null;
        this.next = null;
    }
}

// ==================== DOUBLY LINKED LIST CLASS ====================

/**
 * Doubly Linked List
 * 
 * Strengths:
 *   - Bidirectional traversal
 *   - O(1) deletion when node is known
 *   - Easier to delete previous node
 *   - Can traverse backwards
 * 
 * Weaknesses:
 *   - Extra memory for prev pointer
 *   - More complex implementation
 *   - Extra pointer to maintain
 *   - No random access O(n)
 */
class DoublyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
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
     *   if head = null then
     *     head ← newNode
     *     tail ← newNode
     *   else
     *     newNode.next ← head
     *     head.prev ← newNode
     *     head ← newNode
     *   end if
     *   size ← size + 1
     */
    insertAtBeginning(data) {
        const newNode = new Node(data);
        
        if (this.head === null) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.next = this.head;
            this.head.prev = newNode;
            this.head = newNode;
        }
        
        this.size++;
    }

    /**
     * Insert at the end
     * Time Complexity: O(1)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * INSERT_AT_END(data):
     *   newNode ← CREATE_NODE(data)
     *   if tail = null then
     *     head ← newNode
     *     tail ← newNode
     *   else
     *     newNode.prev ← tail
     *     tail.next ← newNode
     *     tail ← newNode
     *   end if
     *   size ← size + 1
     */
    insertAtEnd(data) {
        const newNode = new Node(data);
        
        if (this.tail === null) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.prev = this.tail;
            this.tail.next = newNode;
            this.tail = newNode;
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
     *   else if position = size then
     *     INSERT_AT_END(data)
     *   else
     *     newNode ← CREATE_NODE(data)
     *     current ← head
     *     for i ← 0 to position-1 do
     *       current ← current.next
     *     end for
     *     newNode.prev ← current.prev
     *     newNode.next ← current
     *     current.prev.next ← newNode
     *     current.prev ← newNode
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
        
        if (position === this.size) {
            this.insertAtEnd(data);
            return true;
        }
        
        const newNode = new Node(data);
        let current = this.head;
        
        for (let i = 0; i < position; i++) {
            current = current.next;
        }
        
        newNode.prev = current.prev;
        newNode.next = current;
        current.prev.next = newNode;
        current.prev = newNode;
        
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
     *   if head = tail then
     *     head ← null
     *     tail ← null
     *   else
     *     head ← head.next
     *     head.prev ← null
     *   end if
     *   size ← size - 1
     *   return data
     */
    deleteFromBeginning() {
        if (this.head === null) {
            return null;
        }
        
        const data = this.head.data;
        
        if (this.head === this.tail) {
            this.head = null;
            this.tail = null;
        } else {
            this.head = this.head.next;
            this.head.prev = null;
        }
        
        this.size--;
        return data;
    }

    /**
     * Delete from end
     * Time Complexity: O(1)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * DELETE_FROM_END():
     *   if tail = null then return null
     *   data ← tail.data
     *   if head = tail then
     *     head ← null
     *     tail ← null
     *   else
     *     tail ← tail.prev
     *     tail.next ← null
     *   end if
     *   size ← size - 1
     *   return data
     */
    deleteFromEnd() {
        if (this.tail === null) {
            return null;
        }
        
        const data = this.tail.data;
        
        if (this.head === this.tail) {
            this.head = null;
            this.tail = null;
        } else {
            this.tail = this.tail.prev;
            this.tail.next = null;
        }
        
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
     *   if position = 0 then return DELETE_FROM_BEGINNING()
     *   if position = size-1 then return DELETE_FROM_END()
     *   current ← head
     *   for i ← 0 to position-1 do
     *     current ← current.next
     *   end for
     *   data ← current.data
     *   current.prev.next ← current.next
     *   current.next.prev ← current.prev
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
        
        if (position === this.size - 1) {
            return this.deleteFromEnd();
        }
        
        let current = this.head;
        for (let i = 0; i < position; i++) {
            current = current.next;
        }
        
        const data = current.data;
        current.prev.next = current.next;
        current.next.prev = current.prev;
        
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
     *   current ← head
     *   while current ≠ null do
     *     if current.data = value then
     *       if current = head then
     *         return DELETE_FROM_BEGINNING()
     *       else if current = tail then
     *         return DELETE_FROM_END()
     *       else
     *         current.prev.next ← current.next
     *         current.next.prev ← current.prev
     *         size ← size - 1
     *         return value
     *       end if
     *     end if
     *     current ← current.next
     *   end while
     *   return null
     */
    deleteByValue(value) {
        let current = this.head;
        
        while (current !== null) {
            if (current.data === value) {
                if (current === this.head) {
                    return this.deleteFromBeginning();
                } else if (current === this.tail) {
                    return this.deleteFromEnd();
                } else {
                    current.prev.next = current.next;
                    current.next.prev = current.prev;
                    this.size--;
                    return value;
                }
            }
            current = current.next;
        }
        
        return null;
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
     *   // Optimize: start from closer end
     *   if position < size/2 then
     *     current ← head
     *     for i ← 0 to position-1 do
     *       current ← current.next
     *     end for
     *   else
     *     current ← tail
     *     for i ← size-1 downto position+1 do
     *       current ← current.prev
     *     end for
     *   end if
     *   return current.data
     */
    get(position) {
        if (position < 0 || position >= this.size) {
            return null;
        }
        
        let current;
        
        // Optimize: start from closer end
        if (position < this.size / 2) {
            current = this.head;
            for (let i = 0; i < position; i++) {
                current = current.next;
            }
        } else {
            current = this.tail;
            for (let i = this.size - 1; i > position; i--) {
                current = current.prev;
            }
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
     *   current ← head
     *   temp ← null
     *   while current ≠ null do
     *     temp ← current.prev
     *     current.prev ← current.next
     *     current.next ← temp
     *     current ← current.prev
     *   end while
     *   // Swap head and tail
     *   temp ← head
     *   head ← tail
     *   tail ← temp
     */
    reverse() {
        let current = this.head;
        let temp = null;
        
        while (current !== null) {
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
     * Get head element
     * Time Complexity: O(1)
     * Space Complexity: O(1)
     */
    getHead() {
        return this.head ? this.head.data : null;
    }

    /**
     * Get tail element
     * Time Complexity: O(1)
     * Space Complexity: O(1)
     */
    getTail() {
        return this.tail ? this.tail.data : null;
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
     * Convert to array (reverse)
     * Time Complexity: O(n)
     * Space Complexity: O(n)
     */
    toArrayReverse() {
        const result = [];
        let current = this.tail;
        
        while (current !== null) {
            result.push(current.data);
            current = current.prev;
        }
        
        return result;
    }

    /**
     * Print list forward
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     */
    printForward() {
        const elements = [];
        let current = this.head;
        
        while (current !== null) {
            elements.push(current.data);
            current = current.next;
        }
        
        console.log("NULL <-> " + elements.join(" <-> ") + " <-> NULL");
    }

    /**
     * Print list backward
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     */
    printBackward() {
        const elements = [];
        let current = this.tail;
        
        while (current !== null) {
            elements.push(current.data);
            current = current.prev;
        }
        
        console.log("NULL <-> " + elements.join(" <-> ") + " <-> NULL");
    }

    /**
     * Check if list is palindrome
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * IS_PALINDROME():
     *   if head = null then return true
     *   front ← head
     *   back ← tail
     *   while front ≠ back AND front.prev ≠ back do
     *     if front.data ≠ back.data then return false
     *     front ← front.next
     *     back ← back.prev
     *   end while
     *   return true
     */
    isPalindrome() {
        if (this.head === null) {
            return true;
        }
        
        let front = this.head;
        let back = this.tail;
        
        while (front !== back && front.prev !== back) {
            if (front.data !== back.data) {
                return false;
            }
            front = front.next;
            back = back.prev;
        }
        
        return true;
    }

    /**
     * Swap nodes at positions i and j
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     */
    swapNodes(i, j) {
        if (i === j || i < 0 || j < 0 || i >= this.size || j >= this.size) {
            return false;
        }
        
        // Ensure i < j
        if (i > j) {
            [i, j] = [j, i];
        }
        
        // Find nodes at positions i and j
        let nodeI = this.head;
        for (let k = 0; k < i; k++) {
            nodeI = nodeI.next;
        }
        
        let nodeJ = nodeI;
        for (let k = i; k < j; k++) {
            nodeJ = nodeJ.next;
        }
        
        // Swap data
        const temp = nodeI.data;
        nodeI.data = nodeJ.data;
        nodeJ.data = temp;
        
        return true;
    }
}

// ==================== MAIN / DEMO ====================

function main() {
    console.log("=== Doubly Linked List Demo ===\n");
    
    const list = new DoublyLinkedList();
    
    // Insert elements
    console.log("Inserting elements...");
    list.insertAtEnd(10);
    list.insertAtEnd(20);
    list.insertAtEnd(30);
    list.insertAtBeginning(5);
    list.insertAtPosition(15, 2);
    
    console.log("List after insertions (forward):");
    list.printForward();
    console.log("List after insertions (backward):");
    list.printBackward();
    console.log(`Size: ${list.getSize()}`);
    console.log(`Head: ${list.getHead()}, Tail: ${list.getTail()}`);
    
    // Search
    console.log(`\nSearch for 20: index ${list.search(20)}`);
    console.log(`Search for 100: index ${list.search(100)}`);
    
    // Get element
    console.log(`\nElement at position 2: ${list.get(2)}`);
    console.log(`Element at position 4: ${list.get(4)}`);
    
    // Delete
    console.log("\nDeleting from beginning...");
    list.deleteFromBeginning();
    list.printForward();
    
    console.log("Deleting from end...");
    list.deleteFromEnd();
    list.printForward();
    
    console.log("Deleting value 15...");
    list.deleteByValue(15);
    list.printForward();
    
    // Reverse
    console.log("\nReversing list...");
    list.reverse();
    list.printForward();
    
    // Palindrome test
    console.log("\n--- Palindrome Test ---");
    const palindromeList = new DoublyLinkedList();
    palindromeList.insertAtEnd(1);
    palindromeList.insertAtEnd(2);
    palindromeList.insertAtEnd(3);
    palindromeList.insertAtEnd(2);
    palindromeList.insertAtEnd(1);
    palindromeList.printForward();
    console.log(`Is palindrome: ${palindromeList.isPalindrome()}`);
    
    console.log("\nConverted to array:", list.toArray());
    console.log("Converted to array (reverse):", list.toArrayReverse());
}

// Export for use as module
module.exports = {
    Node,
    DoublyLinkedList
};

// Run demo if this is the main module
if (require.main === module) {
    main();
}
