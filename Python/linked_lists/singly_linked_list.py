"""
Singly Linked List Implementation in Python

This file contains a complete implementation of a singly linked list
with all common operations including pseudocode, time/space complexity.
"""


# ==================== NODE CLASS ====================

class Node:
    """Node class for Singly Linked List"""
    def __init__(self, data):
        self.data = data
        self.next = None


# ==================== SINGLY LINKED LIST CLASS ====================

class SinglyLinkedList:
    """
    Singly Linked List
    
    Strengths:
      - Dynamic size
      - Efficient insertion/deletion at beginning O(1)
      - Memory efficient (no pre-allocation)
      - No memory waste
    
    Weaknesses:
      - No random access O(n) to reach element
      - Extra memory for pointers
      - Not cache friendly
      - Cannot traverse backwards
    """
    
    def __init__(self):
        self.head = None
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
          newNode.next ← head
          head ← newNode
          size ← size + 1
        """
        new_node = Node(data)
        new_node.next = self.head
        self.head = new_node
        self.size += 1
    
    def insert_at_end(self, data):
        """
        Insert at the end
        Time Complexity: O(n)
        Space Complexity: O(1)
        
        PSEUDOCODE:
        INSERT_AT_END(data):
          newNode ← CREATE_NODE(data)
          if head = null then
            head ← newNode
          else
            current ← head
            while current.next ≠ null do
              current ← current.next
            end while
            current.next ← newNode
          end if
          size ← size + 1
        """
        new_node = Node(data)
        
        if self.head is None:
            self.head = new_node
        else:
            current = self.head
            while current.next is not None:
                current = current.next
            current.next = new_node
        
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
          else
            newNode ← CREATE_NODE(data)
            current ← head
            for i ← 0 to position-2 do
              current ← current.next
            end for
            newNode.next ← current.next
            current.next ← newNode
            size ← size + 1
          end if
          return true
        """
        if position < 0 or position > self.size:
            return False
        
        if position == 0:
            self.insert_at_beginning(data)
            return True
        
        new_node = Node(data)
        current = self.head
        
        for _ in range(position - 1):
            current = current.next
        
        new_node.next = current.next
        current.next = new_node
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
          head ← head.next
          size ← size - 1
          return data
        """
        if self.head is None:
            return None
        
        data = self.head.data
        self.head = self.head.next
        self.size -= 1
        return data
    
    def delete_from_end(self):
        """
        Delete from end
        Time Complexity: O(n)
        Space Complexity: O(1)
        
        PSEUDOCODE:
        DELETE_FROM_END():
          if head = null then return null
          if head.next = null then
            data ← head.data
            head ← null
            size ← size - 1
            return data
          end if
          current ← head
          while current.next.next ≠ null do
            current ← current.next
          end while
          data ← current.next.data
          current.next ← null
          size ← size - 1
          return data
        """
        if self.head is None:
            return None
        
        if self.head.next is None:
            data = self.head.data
            self.head = None
            self.size -= 1
            return data
        
        current = self.head
        while current.next.next is not None:
            current = current.next
        
        data = current.next.data
        current.next = None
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
          if position = 0 then
            return DELETE_FROM_BEGINNING()
          end if
          current ← head
          for i ← 0 to position-2 do
            current ← current.next
          end for
          data ← current.next.data
          current.next ← current.next.next
          size ← size - 1
          return data
        """
        if position < 0 or position >= self.size:
            return None
        
        if position == 0:
            return self.delete_from_beginning()
        
        current = self.head
        for _ in range(position - 1):
            current = current.next
        
        data = current.next.data
        current.next = current.next.next
        self.size -= 1
        return data
    
    def delete_by_value(self, value):
        """
        Delete by value
        Time Complexity: O(n)
        Space Complexity: O(1)
        
        PSEUDOCODE:
        DELETE_BY_VALUE(value):
          if head = null then return false
          if head.data = value then
            DELETE_FROM_BEGINNING()
            return true
          end if
          current ← head
          while current.next ≠ null AND current.next.data ≠ value do
            current ← current.next
          end while
          if current.next = null then return false
          current.next ← current.next.next
          size ← size - 1
          return true
        """
        if self.head is None:
            return False
        
        if self.head.data == value:
            self.delete_from_beginning()
            return True
        
        current = self.head
        while current.next is not None and current.next.data != value:
            current = current.next
        
        if current.next is None:
            return False
        
        current.next = current.next.next
        self.size -= 1
        return True
    
    # ==================== SEARCH OPERATIONS ====================
    
    def search(self, value):
        """
        Search for element
        Time Complexity: O(n)
        Space Complexity: O(1)
        
        PSEUDOCODE:
        SEARCH(value):
          current ← head
          index ← 0
          while current ≠ null do
            if current.data = value then return index
            current ← current.next
            index ← index + 1
          end while
          return -1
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
        Get element at position
        Time Complexity: O(n)
        Space Complexity: O(1)
        
        PSEUDOCODE:
        GET(position):
          if position < 0 OR position >= size then return null
          current ← head
          for i ← 0 to position-1 do
            current ← current.next
          end for
          return current.data
        """
        if position < 0 or position >= self.size:
            return None
        
        current = self.head
        for _ in range(position):
            current = current.next
        
        return current.data
    
    # ==================== UTILITY OPERATIONS ====================
    
    def reverse(self):
        """
        Reverse the list
        Time Complexity: O(n)
        Space Complexity: O(1)
        
        PSEUDOCODE:
        REVERSE():
          prev ← null
          current ← head
          while current ≠ null do
            next ← current.next
            current.next ← prev
            prev ← current
            current ← next
          end while
          head ← prev
        """
        prev = None
        current = self.head
        
        while current is not None:
            next_node = current.next
            current.next = prev
            prev = current
            current = next_node
        
        self.head = prev
    
    def is_empty(self):
        """Check if list is empty - O(1)"""
        return self.head is None
    
    def get_size(self):
        """Get size of list - O(1)"""
        return self.size
    
    def to_list(self):
        """Convert to Python list - O(n)"""
        result = []
        current = self.head
        
        while current is not None:
            result.append(current.data)
            current = current.next
        
        return result
    
    def print_list(self):
        """Print the list - O(n)"""
        elements = []
        current = self.head
        
        while current is not None:
            elements.append(str(current.data))
            current = current.next
        
        print(" -> ".join(elements) + " -> NULL")
    
    def has_cycle(self):
        """
        Detect cycle in linked list (Floyd's Algorithm)
        Time Complexity: O(n)
        Space Complexity: O(1)
        
        PSEUDOCODE:
        HAS_CYCLE():
          if head = null then return false
          slow ← head
          fast ← head
          while fast ≠ null AND fast.next ≠ null do
            slow ← slow.next
            fast ← fast.next.next
            if slow = fast then return true
          end while
          return false
        """
        if self.head is None:
            return False
        
        slow = self.head
        fast = self.head
        
        while fast is not None and fast.next is not None:
            slow = slow.next
            fast = fast.next.next
            
            if slow == fast:
                return True
        
        return False
    
    def get_middle(self):
        """
        Find middle element
        Time Complexity: O(n)
        Space Complexity: O(1)
        
        PSEUDOCODE:
        GET_MIDDLE():
          if head = null then return null
          slow ← head
          fast ← head
          while fast.next ≠ null AND fast.next.next ≠ null do
            slow ← slow.next
            fast ← fast.next.next
          end while
          return slow.data
        """
        if self.head is None:
            return None
        
        slow = self.head
        fast = self.head
        
        while fast.next is not None and fast.next.next is not None:
            slow = slow.next
            fast = fast.next.next
        
        return slow.data
    
    def remove_duplicates(self):
        """
        Remove duplicates from sorted list
        Time Complexity: O(n)
        Space Complexity: O(1)
        
        PSEUDOCODE:
        REMOVE_DUPLICATES():
          if head = null then return
          current ← head
          while current.next ≠ null do
            if current.data = current.next.data then
              current.next ← current.next.next
              size ← size - 1
            else
              current ← current.next
            end if
          end while
        """
        if self.head is None:
            return
        
        current = self.head
        
        while current.next is not None:
            if current.data == current.next.data:
                current.next = current.next.next
                self.size -= 1
            else:
                current = current.next
    
    def get_nth_from_end(self, n):
        """
        Get nth node from end
        Time Complexity: O(n)
        Space Complexity: O(1)
        
        PSEUDOCODE:
        GET_NTH_FROM_END(n):
          if n <= 0 OR n > size then return null
          first ← head
          second ← head
          for i ← 0 to n-1 do
            first ← first.next
          end for
          while first ≠ null do
            first ← first.next
            second ← second.next
          end while
          return second.data
        """
        if n <= 0 or n > self.size:
            return None
        
        first = self.head
        second = self.head
        
        # Move first n nodes ahead
        for _ in range(n):
            first = first.next
        
        # Move both until first reaches end
        while first is not None:
            first = first.next
            second = second.next
        
        return second.data


# ==================== MAIN / DEMO ====================

def main():
    print("=== Singly Linked List Demo ===\n")
    
    ll = SinglyLinkedList()
    
    # Insert elements
    print("Inserting elements...")
    ll.insert_at_end(10)
    ll.insert_at_end(20)
    ll.insert_at_end(30)
    ll.insert_at_beginning(5)
    ll.insert_at_position(15, 2)
    
    print("List after insertions:")
    ll.print_list()
    print(f"Size: {ll.get_size()}")
    
    # Search
    print(f"\nSearch for 20: index {ll.search(20)}")
    print(f"Search for 100: index {ll.search(100)}")
    
    # Get elements
    print(f"\nElement at position 2: {ll.get(2)}")
    print(f"Middle element: {ll.get_middle()}")
    print(f"2nd element from end: {ll.get_nth_from_end(2)}")
    
    # Delete
    print("\nDeleting from beginning...")
    ll.delete_from_beginning()
    ll.print_list()
    
    print("Deleting from end...")
    ll.delete_from_end()
    ll.print_list()
    
    print("Deleting value 15...")
    ll.delete_by_value(15)
    ll.print_list()
    
    # Reverse
    print("\nReversing list...")
    ll.reverse()
    ll.print_list()
    
    # Has cycle
    print(f"\nHas cycle: {ll.has_cycle()}")
    
    print(f"\nConverted to list: {ll.to_list()}")


if __name__ == "__main__":
    main()
