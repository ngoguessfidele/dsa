"""
Doubly Linked List Implementation in Python

This file contains a complete implementation of a doubly linked list
with all common operations including pseudocode, time/space complexity.
"""


# ==================== NODE CLASS ====================

class Node:
    """Node class for Doubly Linked List"""
    def __init__(self, data):
        self.data = data
        self.prev = None
        self.next = None


# ==================== DOUBLY LINKED LIST CLASS ====================

class DoublyLinkedList:
    """
    Doubly Linked List
    
    Strengths:
      - Bidirectional traversal
      - O(1) deletion when node is known
      - Easier to delete previous node
      - Can traverse backwards
    
    Weaknesses:
      - Extra memory for prev pointer
      - More complex implementation
      - Extra pointer to maintain
      - No random access O(n)
    """
    
    def __init__(self):
        self.head = None
        self.tail = None
        self.size = 0
    
    # ==================== INSERTION OPERATIONS ====================
    
    def insert_at_beginning(self, data):
        """
        Insert at the beginning
        Time Complexity: O(1)
        Space Complexity: O(1)
        
        PSEUDOCODE:
        INSERT_AT_BEGINNING(data):
          newNode ← CREATE_NODE(data)
          if head = null then
            head ← newNode
            tail ← newNode
          else
            newNode.next ← head
            head.prev ← newNode
            head ← newNode
          end if
          size ← size + 1
        """
        new_node = Node(data)
        
        if self.head is None:
            self.head = new_node
            self.tail = new_node
        else:
            new_node.next = self.head
            self.head.prev = new_node
            self.head = new_node
        
        self.size += 1
    
    def insert_at_end(self, data):
        """
        Insert at the end
        Time Complexity: O(1)
        Space Complexity: O(1)
        
        PSEUDOCODE:
        INSERT_AT_END(data):
          newNode ← CREATE_NODE(data)
          if tail = null then
            head ← newNode
            tail ← newNode
          else
            newNode.prev ← tail
            tail.next ← newNode
            tail ← newNode
          end if
          size ← size + 1
        """
        new_node = Node(data)
        
        if self.tail is None:
            self.head = new_node
            self.tail = new_node
        else:
            new_node.prev = self.tail
            self.tail.next = new_node
            self.tail = new_node
        
        self.size += 1
    
    def insert_at_position(self, data, position):
        """
        Insert at specific position
        Time Complexity: O(n)
        Space Complexity: O(1)
        
        PSEUDOCODE:
        INSERT_AT_POSITION(data, position):
          if position < 0 OR position > size then return false
          if position = 0 then
            INSERT_AT_BEGINNING(data)
          else if position = size then
            INSERT_AT_END(data)
          else
            newNode ← CREATE_NODE(data)
            current ← head
            for i ← 0 to position-1 do
              current ← current.next
            end for
            newNode.prev ← current.prev
            newNode.next ← current
            current.prev.next ← newNode
            current.prev ← newNode
            size ← size + 1
          end if
          return true
        """
        if position < 0 or position > self.size:
            return False
        
        if position == 0:
            self.insert_at_beginning(data)
            return True
        
        if position == self.size:
            self.insert_at_end(data)
            return True
        
        new_node = Node(data)
        current = self.head
        
        for _ in range(position):
            current = current.next
        
        new_node.prev = current.prev
        new_node.next = current
        current.prev.next = new_node
        current.prev = new_node
        
        self.size += 1
        return True
    
    # ==================== DELETION OPERATIONS ====================
    
    def delete_from_beginning(self):
        """
        Delete from beginning
        Time Complexity: O(1)
        Space Complexity: O(1)
        
        PSEUDOCODE:
        DELETE_FROM_BEGINNING():
          if head = null then return null
          data ← head.data
          if head = tail then
            head ← null
            tail ← null
          else
            head ← head.next
            head.prev ← null
          end if
          size ← size - 1
          return data
        """
        if self.head is None:
            return None
        
        data = self.head.data
        
        if self.head == self.tail:
            self.head = None
            self.tail = None
        else:
            self.head = self.head.next
            self.head.prev = None
        
        self.size -= 1
        return data
    
    def delete_from_end(self):
        """
        Delete from end
        Time Complexity: O(1)
        Space Complexity: O(1)
        
        PSEUDOCODE:
        DELETE_FROM_END():
          if tail = null then return null
          data ← tail.data
          if head = tail then
            head ← null
            tail ← null
          else
            tail ← tail.prev
            tail.next ← null
          end if
          size ← size - 1
          return data
        """
        if self.tail is None:
            return None
        
        data = self.tail.data
        
        if self.head == self.tail:
            self.head = None
            self.tail = None
        else:
            self.tail = self.tail.prev
            self.tail.next = None
        
        self.size -= 1
        return data
    
    def delete_at_position(self, position):
        """
        Delete at specific position
        Time Complexity: O(n)
        Space Complexity: O(1)
        
        PSEUDOCODE:
        DELETE_AT_POSITION(position):
          if position < 0 OR position >= size then return null
          if position = 0 then return DELETE_FROM_BEGINNING()
          if position = size-1 then return DELETE_FROM_END()
          current ← head
          for i ← 0 to position-1 do
            current ← current.next
          end for
          data ← current.data
          current.prev.next ← current.next
          current.next.prev ← current.prev
          size ← size - 1
          return data
        """
        if position < 0 or position >= self.size:
            return None
        
        if position == 0:
            return self.delete_from_beginning()
        
        if position == self.size - 1:
            return self.delete_from_end()
        
        current = self.head
        for _ in range(position):
            current = current.next
        
        data = current.data
        current.prev.next = current.next
        current.next.prev = current.prev
        
        self.size -= 1
        return data
    
    def delete_by_value(self, value):
        """
        Delete by value
        Time Complexity: O(n)
        Space Complexity: O(1)
        
        PSEUDOCODE:
        DELETE_BY_VALUE(value):
          current ← head
          while current ≠ null do
            if current.data = value then
              if current = head then
                return DELETE_FROM_BEGINNING()
              else if current = tail then
                return DELETE_FROM_END()
              else
                current.prev.next ← current.next
                current.next.prev ← current.prev
                size ← size - 1
                return value
              end if
            end if
            current ← current.next
          end while
          return null
        """
        current = self.head
        
        while current is not None:
            if current.data == value:
                if current == self.head:
                    return self.delete_from_beginning()
                elif current == self.tail:
                    return self.delete_from_end()
                else:
                    current.prev.next = current.next
                    current.next.prev = current.prev
                    self.size -= 1
                    return value
            current = current.next
        
        return None
    
    # ==================== SEARCH OPERATIONS ====================
    
    def search(self, value):
        """
        Search for element
        Time Complexity: O(n)
        Space Complexity: O(1)
        """
        current = self.head
        index = 0
        
        while current is not None:
            if current.data == value:
                return index
            current = current.next
            index += 1
        
        return -1
    
    def get(self, position):
        """
        Get element at position (optimized: start from closer end)
        Time Complexity: O(n)
        Space Complexity: O(1)
        """
        if position < 0 or position >= self.size:
            return None
        
        # Optimize: start from closer end
        if position < self.size // 2:
            current = self.head
            for _ in range(position):
                current = current.next
        else:
            current = self.tail
            for _ in range(self.size - 1 - position):
                current = current.prev
        
        return current.data
    
    # ==================== UTILITY OPERATIONS ====================
    
    def reverse(self):
        """
        Reverse the list
        Time Complexity: O(n)
        Space Complexity: O(1)
        
        PSEUDOCODE:
        REVERSE():
          current ← head
          temp ← null
          while current ≠ null do
            temp ← current.prev
            current.prev ← current.next
            current.next ← temp
            current ← current.prev
          end while
          // Swap head and tail
          temp ← head
          head ← tail
          tail ← temp
        """
        current = self.head
        temp = None
        
        while current is not None:
            temp = current.prev
            current.prev = current.next
            current.next = temp
            current = current.prev
        
        # Swap head and tail
        self.head, self.tail = self.tail, self.head
    
    def is_empty(self):
        """Check if list is empty - O(1)"""
        return self.head is None
    
    def get_size(self):
        """Get size of list - O(1)"""
        return self.size
    
    def get_head(self):
        """Get head element - O(1)"""
        return self.head.data if self.head else None
    
    def get_tail(self):
        """Get tail element - O(1)"""
        return self.tail.data if self.tail else None
    
    def to_list(self):
        """Convert to Python list - O(n)"""
        result = []
        current = self.head
        
        while current is not None:
            result.append(current.data)
            current = current.next
        
        return result
    
    def to_list_reverse(self):
        """Convert to Python list in reverse - O(n)"""
        result = []
        current = self.tail
        
        while current is not None:
            result.append(current.data)
            current = current.prev
        
        return result
    
    def print_list(self):
        """Print the list forward - O(n)"""
        elements = []
        current = self.head
        
        while current is not None:
            elements.append(str(current.data))
            current = current.next
        
        print("NULL <-> " + " <-> ".join(elements) + " <-> NULL")
    
    def print_reverse(self):
        """Print the list backward - O(n)"""
        elements = []
        current = self.tail
        
        while current is not None:
            elements.append(str(current.data))
            current = current.prev
        
        print("NULL <-> " + " <-> ".join(elements) + " <-> NULL")


# ==================== MAIN / DEMO ====================

def main():
    print("=== Doubly Linked List Demo ===\n")
    
    dll = DoublyLinkedList()
    
    # Insert elements
    print("Inserting elements...")
    dll.insert_at_end(10)
    dll.insert_at_end(20)
    dll.insert_at_end(30)
    dll.insert_at_beginning(5)
    dll.insert_at_position(15, 2)
    
    print("List after insertions:")
    dll.print_list()
    print(f"Size: {dll.get_size()}")
    print(f"Head: {dll.get_head()}, Tail: {dll.get_tail()}")
    
    # Print reverse
    print("\nList in reverse:")
    dll.print_reverse()
    
    # Search
    print(f"\nSearch for 20: index {dll.search(20)}")
    print(f"Search for 100: index {dll.search(100)}")
    
    # Get elements
    print(f"\nElement at position 2: {dll.get(2)}")
    print(f"Element at position 4: {dll.get(4)}")
    
    # Delete
    print("\nDeleting from beginning...")
    dll.delete_from_beginning()
    dll.print_list()
    
    print("Deleting from end...")
    dll.delete_from_end()
    dll.print_list()
    
    print("Deleting value 15...")
    dll.delete_by_value(15)
    dll.print_list()
    
    # Reverse
    print("\nReversing list...")
    dll.reverse()
    dll.print_list()
    
    print(f"\nConverted to list: {dll.to_list()}")
    print(f"Converted to list (reverse): {dll.to_list_reverse()}")


if __name__ == "__main__":
    main()
