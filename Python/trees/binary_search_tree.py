"""
Binary Search Tree Implementation in Python

This file contains a complete implementation of a binary search tree
with all common operations including insertion, deletion, traversals, and balancing.
"""


# ==================== NODE CLASS ====================

class TreeNode:
    """Node class for Binary Search Tree"""
    def __init__(self, data):
        self.data = data
        self.left = None
        self.right = None
        self.height = 1  # For AVL tree balancing


# ==================== BINARY SEARCH TREE CLASS ====================

class BinarySearchTree:
    """
    Binary Search Tree

    Strengths:
      - Ordered data structure
      - Efficient search, insert, delete O(log n) average
      - Can be used for sorting
      - Supports range queries

    Weaknesses:
      - Can become unbalanced O(n) worst case
      - No random access
      - Extra memory for pointers
      - Not suitable for duplicate keys
    """

    def __init__(self):
        self.root = None

    # ==================== INSERTION ====================

    def insert(self, data):
        """
        Insert a node
        Time Complexity: O(log n) average, O(n) worst
        Space Complexity: O(log n)

        PSEUDOCODE:
        INSERT(root, data):
          if root = null then
            return CREATE_NODE(data)
          end if

          if data < root.data then
            root.left ← INSERT(root.left, data)
          else if data > root.data then
            root.right ← INSERT(root.right, data)
          end if

          return root
        """
        if self.root is None:
            self.root = TreeNode(data)
        else:
            self._insert_recursive(self.root, data)

    def _insert_recursive(self, node, data):
        if data < node.data:
            if node.left is None:
                node.left = TreeNode(data)
            else:
                self._insert_recursive(node.left, data)
        elif data > node.data:
            if node.right is None:
                node.right = TreeNode(data)
            else:
                self._insert_recursive(node.right, data)
        # Ignore duplicates

    # ==================== SEARCH ====================

    def search(self, data):
        """
        Search for a value
        Time Complexity: O(log n) average, O(n) worst
        Space Complexity: O(log n)
        """
        return self._search_recursive(self.root, data)

    def _search_recursive(self, node, data):
        if node is None or node.data == data:
            return node

        if data < node.data:
            return self._search_recursive(node.left, data)
        else:
            return self._search_recursive(node.right, data)

    def contains(self, data):
        """Check if value exists"""
        return self.search(data) is not None

    def find_min(self, node=None):
        """
        Find minimum value
        Time Complexity: O(log n) average, O(n) worst
        """
        if node is None:
            node = self.root

        if node is None:
            return None

        current = node
        while current.left is not None:
            current = current.left

        return current.data

    def find_max(self, node=None):
        """
        Find maximum value
        Time Complexity: O(log n) average, O(n) worst
        """
        if node is None:
            node = self.root

        if node is None:
            return None

        current = node
        while current.right is not None:
            current = current.right

        return current.data

    # ==================== DELETION ====================

    def delete(self, data):
        """
        Delete a node
        Time Complexity: O(log n) average, O(n) worst
        Space Complexity: O(log n)
        """
        self.root = self._delete_recursive(self.root, data)

    def _delete_recursive(self, node, data):
        if node is None:
            return node

        if data < node.data:
            node.left = self._delete_recursive(node.left, data)
        elif data > node.data:
            node.right = self._delete_recursive(node.right, data)
        else:
            # Node with one child or no child
            if node.left is None:
                return node.right
            elif node.right is None:
                return node.left

            # Node with two children: get inorder successor
            temp = self._find_min_node(node.right)
            node.data = temp.data
            node.right = self._delete_recursive(node.right, temp.data)

        return node

    def _find_min_node(self, node):
        current = node
        while current.left is not None:
            current = current.left
        return current

    # ==================== TRAVERSALS ====================

    def inorder(self, node=None, result=None):
        """
        Inorder Traversal (Left, Root, Right) - gives sorted order
        Time Complexity: O(n)
        Space Complexity: O(log n)
        """
        if result is None:
            result = []
        if node is None:
            node = self.root

        if node is not None:
            self.inorder(node.left, result)
            result.append(node.data)
            self.inorder(node.right, result)

        return result

    def preorder(self, node=None, result=None):
        """
        Preorder Traversal (Root, Left, Right)
        Time Complexity: O(n)
        Space Complexity: O(log n)
        """
        if result is None:
            result = []
        if node is None:
            node = self.root

        if node is not None:
            result.append(node.data)
            self.preorder(node.left, result)
            self.preorder(node.right, result)

        return result

    def postorder(self, node=None, result=None):
        """
        Postorder Traversal (Left, Right, Root)
        Time Complexity: O(n)
        Space Complexity: O(log n)
        """
        if result is None:
            result = []
        if node is None:
            node = self.root

        if node is not None:
            self.postorder(node.left, result)
            self.postorder(node.right, result)
            result.append(node.data)

        return result

    # ==================== TREE PROPERTIES ====================

    def height(self, node=None):
        """
        Get height of tree
        Time Complexity: O(n)
        Space Complexity: O(log n)
        """
        if node is None:
            node = self.root

        if node is None:
            return 0

        left_height = self.height(node.left)
        right_height = self.height(node.right)

        return max(left_height, right_height) + 1

    def size(self, node=None):
        """
        Get size (number of nodes)
        Time Complexity: O(n)
        Space Complexity: O(log n)
        """
        if node is None:
            node = self.root

        if node is None:
            return 0

        return 1 + self.size(node.left) + self.size(node.right)

    def is_balanced(self, node=None):
        """
        Check if tree is balanced
        Time Complexity: O(n)
        Space Complexity: O(log n)
        """
        if node is None:
            node = self.root

        if node is None:
            return True

        left_height = self.height(node.left)
        right_height = self.height(node.right)

        if abs(left_height - right_height) > 1:
            return False

        return self.is_balanced(node.left) and self.is_balanced(node.right)

    def is_bst(self, node=None, min_val=float('-inf'), max_val=float('inf')):
        """
        Check if tree is a valid BST
        Time Complexity: O(n)
        Space Complexity: O(log n)
        """
        if node is None:
            node = self.root

        if node is None:
            return True

        if node.data <= min_val or node.data >= max_val:
            return False

        return (self.is_bst(node.left, min_val, node.data) and
                self.is_bst(node.right, node.data, max_val))

    # ==================== BST SPECIFIC OPERATIONS ====================

    def find_successor(self, data):
        """
        Find inorder successor of a node
        Time Complexity: O(log n) average, O(n) worst
        """
        node = self.search(data)
        if node is None:
            return None

        # Case 1: Node has right subtree
        if node.right is not None:
            return self.find_min(node.right)

        # Case 2: No right subtree
        successor = None
        current = self.root

        while current is not None:
            if data < current.data:
                successor = current.data
                current = current.left
            elif data > current.data:
                current = current.right
            else:
                break

        return successor

    def find_predecessor(self, data):
        """
        Find inorder predecessor of a node
        Time Complexity: O(log n) average, O(n) worst
        """
        node = self.search(data)
        if node is None:
            return None

        # Case 1: Node has left subtree
        if node.left is not None:
            return self.find_max(node.left)

        # Case 2: No left subtree
        predecessor = None
        current = self.root

        while current is not None:
            if data > current.data:
                predecessor = current.data
                current = current.right
            elif data < current.data:
                current = current.left
            else:
                break

        return predecessor

    def find_kth_smallest(self, k):
        """
        Find kth smallest element
        Time Complexity: O(log n + k)
        Space Complexity: O(log n)
        """
        def inorder_count(node, count):
            if node is None:
                return None, count

            # Traverse left subtree
            result, count = inorder_count(node.left, count)
            if result is not None:
                return result, count

            # Visit current node
            count += 1
            if count == k:
                return node.data, count

            # Traverse right subtree
            return inorder_count(node.right, count)

        result, _ = inorder_count(self.root, 0)
        return result

    def range_query(self, low, high):
        """
        Find all elements in range [low, high]
        Time Complexity: O(log n + k) where k is number of elements in range
        """
        result = []
        self._range_query_recursive(self.root, low, high, result)
        return result

    def _range_query_recursive(self, node, low, high, result):
        if node is None:
            return

        if low <= node.data <= high:
            result.append(node.data)

        if low < node.data:
            self._range_query_recursive(node.left, low, high, result)

        if high > node.data:
            self._range_query_recursive(node.right, low, high, result)

    # ==================== TREE CONVERSIONS ====================

    def to_sorted_list(self):
        """Convert BST to sorted list"""
        return self.inorder()

    def build_from_sorted_array(self, arr):
        """
        Build balanced BST from sorted array
        Time Complexity: O(n)
        """
        def build_helper(left, right):
            if left > right:
                return None

            mid = (left + right) // 2
            node = TreeNode(arr[mid])

            node.left = build_helper(left, mid - 1)
            node.right = build_helper(mid + 1, right)

            return node

        self.root = build_helper(0, len(arr) - 1)

    # ==================== UTILITY METHODS ====================

    def print_tree(self, node=None, level=0, prefix="Root: "):
        """Print tree in a readable format"""
        if node is None:
            node = self.root

        if node is not None:
            print("  " * level + prefix + str(node.data))
            if node.left is not None or node.right is not None:
                if node.left:
                    self.print_tree(node.left, level + 1, "L--- ")
                else:
                    print("  " * (level + 1) + "L--- None")

                if node.right:
                    self.print_tree(node.right, level + 1, "R--- ")
                else:
                    print("  " * (level + 1) + "R--- None")

    def __str__(self):
        return f"BinarySearchTree(size={self.size()})"


# ==================== AVL TREE (Self-Balancing BST) ====================

class AVLTree(BinarySearchTree):
    """
    AVL Tree - Self-balancing Binary Search Tree

    Strengths:
      - Always balanced O(log n) height
      - Guaranteed O(log n) operations
      - Automatic balancing
      - Better worst-case performance

    Weaknesses:
      - More complex implementation
      - Extra space for height
      - Rotations add overhead
    """

    def get_height(self, node):
        """Get height of node"""
        return node.height if node else 0

    def get_balance(self, node):
        """Get balance factor of node"""
        if node is None:
            return 0
        return self.get_height(node.left) - self.get_height(node.right)

    def update_height(self, node):
        """Update height of node"""
        if node:
            node.height = 1 + max(self.get_height(node.left), self.get_height(node.right))

    def rotate_right(self, y):
        """Right rotation"""
        x = y.left
        T2 = x.right

        # Perform rotation
        x.right = y
        y.left = T2

        # Update heights
        self.update_height(y)
        self.update_height(x)

        return x

    def rotate_left(self, x):
        """Left rotation"""
        y = x.right
        T2 = y.left

        # Perform rotation
        y.left = x
        x.right = T2

        # Update heights
        self.update_height(x)
        self.update_height(y)

        return y

    def insert(self, data):
        """Insert with balancing"""
        self.root = self._insert_avl(self.root, data)

    def _insert_avl(self, node, data):
        # Perform normal BST insertion
        if node is None:
            return TreeNode(data)

        if data < node.data:
            node.left = self._insert_avl(node.left, data)
        elif data > node.data:
            node.right = self._insert_avl(node.right, data)
        else:
            return node  # Duplicate keys not allowed

        # Update height
        self.update_height(node)

        # Get balance factor
        balance = self.get_balance(node)

        # Balance the node if needed
        # Left Left Case
        if balance > 1 and data < node.left.data:
            return self.rotate_right(node)

        # Right Right Case
        if balance < -1 and data > node.right.data:
            return self.rotate_left(node)

        # Left Right Case
        if balance > 1 and data > node.left.data:
            node.left = self.rotate_left(node.left)
            return self.rotate_right(node)

        # Right Left Case
        if balance < -1 and data < node.right.data:
            node.right = self.rotate_right(node.right)
            return self.rotate_left(node)

        return node

    def delete(self, data):
        """Delete with balancing"""
        self.root = self._delete_avl(self.root, data)

    def _delete_avl(self, node, data):
        # Perform normal BST delete
        if node is None:
            return node

        if data < node.data:
            node.left = self._delete_avl(node.left, data)
        elif data > node.data:
            node.right = self._delete_avl(node.right, data)
        else:
            # Node with one child or no child
            if node.left is None:
                return node.right
            elif node.right is None:
                return node.left

            # Node with two children: get inorder successor
            temp = self._find_min_node(node.right)
            node.data = temp.data
            node.right = self._delete_avl(node.right, temp.data)

        if node is None:
            return node

        # Update height
        self.update_height(node)

        # Get balance factor
        balance = self.get_balance(node)

        # Balance the node if needed
        # Left Left Case
        if balance > 1 and self.get_balance(node.left) >= 0:
            return self.rotate_right(node)

        # Left Right Case
        if balance > 1 and self.get_balance(node.left) < 0:
            node.left = self.rotate_left(node.left)
            return self.rotate_right(node)

        # Right Right Case
        if balance < -1 and self.get_balance(node.right) <= 0:
            return self.rotate_left(node)

        # Right Left Case
        if balance < -1 and self.get_balance(node.right) > 0:
            node.right = self.rotate_right(node.right)
            return self.rotate_left(node)

        return node


# ==================== MAIN / DEMO ====================

def main():
    print("=== Binary Search Tree Demo ===\n")

    bst = BinarySearchTree()

    # Insert elements
    elements = [50, 30, 70, 20, 40, 60, 80, 10, 25]
    print(f"Inserting elements: {elements}")
    for elem in elements:
        bst.insert(elem)

    print("\nTree structure:")
    bst.print_tree()

    print(f"\nHeight: {bst.height()}")
    print(f"Size: {bst.size()}")
    print(f"Is balanced: {bst.is_balanced()}")
    print(f"Is valid BST: {bst.is_bst()}")

    print(f"\nTraversals:")
    print(f"Inorder (sorted): {bst.inorder()}")
    print(f"Preorder: {bst.preorder()}")
    print(f"Postorder: {bst.postorder()}")

    print(f"\nMin: {bst.find_min()}")
    print(f"Max: {bst.find_max()}")

    # Search operations
    search_vals = [40, 55, 25]
    for val in search_vals:
        print(f"Search {val}: {'Found' if bst.contains(val) else 'Not found'}")

    print(f"\nSuccessor of 30: {bst.find_successor(30)}")
    print(f"Predecessor of 50: {bst.find_predecessor(50)}")

    print(f"\n3rd smallest element: {bst.find_kth_smallest(3)}")
    print(f"Elements in range [25, 60]: {bst.range_query(25, 60)}")

    # Delete elements
    print("\nDeleting 30...")
    bst.delete(30)
    print(f"Inorder after deletion: {bst.inorder()}")

    print("\nDeleting 50 (root)...")
    bst.delete(50)
    print(f"Inorder after deletion: {bst.inorder()}")

    # Build from sorted array
    print("\n--- Building balanced BST from sorted array ---")
    sorted_arr = [10, 20, 30, 40, 50, 60, 70]
    bst2 = BinarySearchTree()
    bst2.build_from_sorted_array(sorted_arr)
    print(f"Built from {sorted_arr}")
    print(f"Inorder: {bst2.inorder()}")
    print(f"Height: {bst2.height()} (balanced)")

    # AVL Tree demo
    print("\n=== AVL Tree Demo ===\n")

    avl = AVLTree()
    unbalanced_elements = [10, 20, 30, 40, 50, 25]  # Would be unbalanced in regular BST

    print(f"Inserting elements: {unbalanced_elements}")
    for elem in unbalanced_elements:
        avl.insert(elem)

    print("\nAVL Tree structure:")
    avl.print_tree()

    print(f"\nHeight: {avl.height()} (always balanced)")
    print(f"Inorder: {avl.inorder()}")


if __name__ == "__main__":
    main()
