"""
Binary Tree Implementation in Python

This file contains a complete implementation of a binary tree
with all common operations including traversals, height, and utility functions.
"""


# ==================== NODE CLASS ====================

class TreeNode:
    """Node class for Binary Tree"""
    def __init__(self, data):
        self.data = data
        self.left = None
        self.right = None


# ==================== BINARY TREE CLASS ====================

class BinaryTree:
    """
    Binary Tree

    Strengths:
      - Hierarchical data representation
      - Efficient for certain operations
      - Flexible structure
      - Foundation for BST, Heap, etc.

    Weaknesses:
      - No order guarantee (unlike BST)
      - Can become unbalanced
      - Traversal required for search O(n)
      - Extra memory for pointers
    """

    def __init__(self):
        self.root = None

    # ==================== INSERTION ====================

    def insert(self, data):
        """
        Insert node using level order (BFS)
        Time Complexity: O(n)
        Space Complexity: O(n)

        PSEUDOCODE:
        INSERT(data):
          newNode ← CREATE_NODE(data)
          if root = null then
            root ← newNode
            return
          end if
          queue ← new Queue
          queue.enqueue(root)
          while queue is not empty do
            current ← queue.dequeue()
            if current.left = null then
              current.left ← newNode
              return
            else
              queue.enqueue(current.left)
            end if
            if current.right = null then
              current.right ← newNode
              return
            else
              queue.enqueue(current.right)
            end if
          end while
        """
        new_node = TreeNode(data)

        if self.root is None:
            self.root = new_node
            return

        queue = [self.root]

        while queue:
            current = queue.pop(0)

            if current.left is None:
                current.left = new_node
                return
            else:
                queue.append(current.left)

            if current.right is None:
                current.right = new_node
                return
            else:
                queue.append(current.right)

    # ==================== TRAVERSALS ====================

    def inorder(self, node=None, result=None):
        """
        Inorder Traversal (Left, Root, Right)
        Time Complexity: O(n)
        Space Complexity: O(h) where h is height

        PSEUDOCODE:
        INORDER(node):
          if node = null then return
          INORDER(node.left)
          visit(node)
          INORDER(node.right)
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
        Space Complexity: O(h)

        PSEUDOCODE:
        PREORDER(node):
          if node = null then return
          visit(node)
          PREORDER(node.left)
          PREORDER(node.right)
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
        Space Complexity: O(h)

        PSEUDOCODE:
        POSTORDER(node):
          if node = null then return
          POSTORDER(node.left)
          POSTORDER(node.right)
          visit(node)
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

    def level_order(self):
        """
        Level Order Traversal (BFS)
        Time Complexity: O(n)
        Space Complexity: O(w) where w is max width

        PSEUDOCODE:
        LEVEL_ORDER():
          if root = null then return empty list
          result ← empty list
          queue ← new Queue
          queue.enqueue(root)
          while queue is not empty do
            current ← queue.dequeue()
            result.append(current.data)
            if current.left ≠ null then queue.enqueue(current.left)
            if current.right ≠ null then queue.enqueue(current.right)
          end while
          return result
        """
        if self.root is None:
            return []

        result = []
        queue = [self.root]

        while queue:
            current = queue.pop(0)
            result.append(current.data)

            if current.left is not None:
                queue.append(current.left)
            if current.right is not None:
                queue.append(current.right)

        return result

    def level_order_by_level(self):
        """
        Level Order Traversal - Return levels separately
        Time Complexity: O(n)
        Space Complexity: O(w)
        """
        if self.root is None:
            return []

        result = []
        queue = [self.root]

        while queue:
            level_size = len(queue)
            current_level = []

            for _ in range(level_size):
                current = queue.pop(0)
                current_level.append(current.data)

                if current.left is not None:
                    queue.append(current.left)
                if current.right is not None:
                    queue.append(current.right)

            result.append(current_level)

        return result

    # ==================== TREE PROPERTIES ====================

    def height(self, node=None):
        """
        Get height of tree
        Time Complexity: O(n)
        Space Complexity: O(h)

        PSEUDOCODE:
        HEIGHT(node):
          if node = null then return -1
          leftHeight ← HEIGHT(node.left)
          rightHeight ← HEIGHT(node.right)
          return max(leftHeight, rightHeight) + 1
        """
        if node is None:
            node = self.root

        if node is None:
            return -1

        left_height = self.height(node.left)
        right_height = self.height(node.right)

        return max(left_height, right_height) + 1

    def size(self, node=None):
        """
        Get size (number of nodes)
        Time Complexity: O(n)
        Space Complexity: O(h)

        PSEUDOCODE:
        SIZE(node):
          if node = null then return 0
          return 1 + SIZE(node.left) + SIZE(node.right)
        """
        if node is None:
            node = self.root

        if node is None:
            return 0
        return 1 + self.size(node.left) + self.size(node.right)

    def count_leaves(self, node=None):
        """
        Count leaf nodes
        Time Complexity: O(n)
        Space Complexity: O(h)

        PSEUDOCODE:
        COUNT_LEAVES(node):
          if node = null then return 0
          if node.left = null AND node.right = null then return 1
          return COUNT_LEAVES(node.left) + COUNT_LEAVES(node.right)
        """
        if node is None:
            node = self.root

        if node is None:
            return 0

        if node.left is None and node.right is None:
            return 1

        return self.count_leaves(node.left) + self.count_leaves(node.right)

    def is_balanced(self, node=None):
        """
        Check if tree is balanced
        Time Complexity: O(n)
        Space Complexity: O(h)

        PSEUDOCODE:
        IS_BALANCED(node):
          if node = null then return true
          leftHeight ← HEIGHT(node.left)
          rightHeight ← HEIGHT(node.right)
          if |leftHeight - rightHeight| > 1 then return false
          return IS_BALANCED(node.left) AND IS_BALANCED(node.right)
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

    def is_full(self, node=None):
        """
        Check if tree is full (every node has 0 or 2 children)
        Time Complexity: O(n)
        Space Complexity: O(h)
        """
        if node is None:
            node = self.root

        if node is None:
            return True

        # Leaf node
        if node.left is None and node.right is None:
            return True

        # Internal node with both children
        if node.left is not None and node.right is not None:
            return self.is_full(node.left) and self.is_full(node.right)

        # Internal node with only one child
        return False

    def is_complete(self):
        """
        Check if tree is complete (all levels filled except possibly last, left to right)
        Time Complexity: O(n)
        Space Complexity: O(n)
        """
        if self.root is None:
            return True

        queue = [self.root]
        found_null = False

        while queue:
            current = queue.pop(0)

            if current is None:
                found_null = True
            else:
                if found_null:
                    return False
                queue.append(current.left)
                queue.append(current.right)

        return True

    # ==================== MIRROR AND SYMMETRY ====================

    def mirror(self, node=None):
        """
        Convert tree to its mirror
        Time Complexity: O(n)
        Space Complexity: O(h)
        """
        if node is None:
            node = self.root

        if node is not None:
            # Swap left and right
            node.left, node.right = node.right, node.left

            # Recur on children
            self.mirror(node.left)
            self.mirror(node.right)

    def is_symmetric(self, left=None, right=None):
        """
        Check if tree is symmetric
        Time Complexity: O(n)
        Space Complexity: O(h)
        """
        if left is None and right is None:
            left = self.root
            right = self.root

        if left is None and right is None:
            return True

        if left is None or right is None:
            return False

        return (left.data == right.data and
                self.is_symmetric(left.left, right.right) and
                self.is_symmetric(left.right, right.left))

    # ==================== PATH OPERATIONS ====================

    def root_to_leaf_paths(self, node=None, path=None, result=None):
        """
        Find all root to leaf paths
        Time Complexity: O(n)
        Space Complexity: O(n)
        """
        if path is None:
            path = []
        if result is None:
            result = []
        if node is None:
            node = self.root

        if node is not None:
            path.append(node.data)

            if node.left is None and node.right is None:
                result.append(path[:])
            else:
                self.root_to_leaf_paths(node.left, path, result)
                self.root_to_leaf_paths(node.right, path, result)

            path.pop()

        return result

    def has_path_sum(self, node, target_sum):
        """
        Check if tree has path with given sum
        Time Complexity: O(n)
        Space Complexity: O(h)
        """
        if node is None:
            return target_sum == 0

        target_sum -= node.data

        if node.left is None and node.right is None:
            return target_sum == 0

        return (self.has_path_sum(node.left, target_sum) or
                self.has_path_sum(node.right, target_sum))

    # ==================== UTILITY METHODS ====================

    def print_tree(self):
        """Print tree in level order"""
        levels = self.level_order_by_level()
        for i, level in enumerate(levels):
            print(f"Level {i}: {level}")

    def __str__(self):
        """String representation"""
        return f"BinaryTree(root={self.root.data if self.root else None})"


# ==================== MAIN / DEMO ====================

def main():
    print("=== Binary Tree Demo ===\n")

    bt = BinaryTree()

    # Insert nodes
    print("Inserting nodes: 1, 2, 3, 4, 5, 6, 7")
    for i in range(1, 8):
        bt.insert(i)

    print("\nTree structure:")
    bt.print_tree()

    print(f"\nHeight: {bt.height()}")
    print(f"Size: {bt.size()}")
    print(f"Leaf count: {bt.count_leaves()}")
    print(f"Is balanced: {bt.is_balanced()}")
    print(f"Is full: {bt.is_full()}")
    print(f"Is complete: {bt.is_complete()}")

    print(f"\nTraversals:")
    print(f"Inorder: {bt.inorder()}")
    print(f"Preorder: {bt.preorder()}")
    print(f"Postorder: {bt.postorder()}")
    print(f"Level order: {bt.level_order()}")

    print(f"\nRoot to leaf paths: {bt.root_to_leaf_paths()}")
    print(f"Has path sum 7: {bt.has_path_sum(bt.root, 7)}")
    print(f"Has path sum 15: {bt.has_path_sum(bt.root, 15)}")

    print(f"\nIs symmetric: {bt.is_symmetric()}")

    # Mirror the tree
    print("\nMirroring tree...")
    bt.mirror()
    print("After mirror:")
    bt.print_tree()
    print(f"Level order: {bt.level_order()}")


if __name__ == "__main__":
    main()
