"""
Red-Black Tree Implementation in Python

A Red-Black Tree is a self-balancing binary search tree with the following properties:
1. Every node is either red or black
2. The root is always black
3. All leaves (NIL) are black
4. If a node is red, both its children are black
5. Every path from a node to its descendant NIL nodes has the same number of black nodes

Time Complexity:
- Search: O(log n)
- Insert: O(log n)
- Delete: O(log n)

Space Complexity: O(n)
"""

from enum import Enum
from typing import Optional, List, Tuple, Any
from collections import deque


# ==================== ENUMS ====================

class Color(Enum):
    RED = "RED"
    BLACK = "BLACK"


# ==================== NODE CLASS ====================

class RBNode:
    """Node class for Red-Black Tree"""
    
    def __init__(self, data: Any):
        self.data = data
        self.color: Color = Color.RED  # New nodes are always red
        self.left: Optional['RBNode'] = None
        self.right: Optional['RBNode'] = None
        self.parent: Optional['RBNode'] = None
    
    def __repr__(self) -> str:
        return f"{self.data}({'R' if self.color == Color.RED else 'B'})"


# ==================== RED-BLACK TREE CLASS ====================

class RedBlackTree:
    """
    Red-Black Tree implementation with insert, delete, search operations.
    
    Properties maintained:
    1. Every node is either red or black
    2. Root is always black
    3. All NIL leaves are black
    4. Red nodes have black children
    5. Equal black height on all paths
    """
    
    def __init__(self):
        self.NIL = RBNode(None)
        self.NIL.color = Color.BLACK
        self.NIL.left = None
        self.NIL.right = None
        self.root = self.NIL
    
    # ==================== ROTATIONS ====================
    
    def _left_rotate(self, x: RBNode) -> None:
        """
        Left Rotation:
            x                y
           / \              / \
          a   y    ->      x   c
             / \          / \
            b   c        a   b
        """
        y = x.right
        
        # Turn y's left subtree into x's right subtree
        x.right = y.left
        if y.left != self.NIL:
            y.left.parent = x
        
        # Link x's parent to y
        y.parent = x.parent
        if x.parent is None:
            self.root = y
        elif x == x.parent.left:
            x.parent.left = y
        else:
            x.parent.right = y
        
        # Put x on y's left
        y.left = x
        x.parent = y
    
    def _right_rotate(self, y: RBNode) -> None:
        """
        Right Rotation:
              y            x
             / \          / \
            x   c   ->   a   y
           / \              / \
          a   b            b   c
        """
        x = y.left
        
        # Turn x's right subtree into y's left subtree
        y.left = x.right
        if x.right != self.NIL:
            x.right.parent = y
        
        # Link y's parent to x
        x.parent = y.parent
        if y.parent is None:
            self.root = x
        elif y == y.parent.left:
            y.parent.left = x
        else:
            y.parent.right = x
        
        # Put y on x's right
        x.right = y
        y.parent = x
    
    # ==================== INSERT ====================
    
    def _insert_fixup(self, z: RBNode) -> None:
        """Fix Red-Black properties after insertion"""
        while z.parent is not None and z.parent.color == Color.RED:
            if z.parent == z.parent.parent.left:
                y = z.parent.parent.right  # Uncle
                
                if y.color == Color.RED:
                    # Case 1: Uncle is red
                    z.parent.color = Color.BLACK
                    y.color = Color.BLACK
                    z.parent.parent.color = Color.RED
                    z = z.parent.parent
                else:
                    if z == z.parent.right:
                        # Case 2: Uncle is black, z is right child
                        z = z.parent
                        self._left_rotate(z)
                    # Case 3: Uncle is black, z is left child
                    z.parent.color = Color.BLACK
                    z.parent.parent.color = Color.RED
                    self._right_rotate(z.parent.parent)
            else:
                # Mirror cases
                y = z.parent.parent.left  # Uncle
                
                if y.color == Color.RED:
                    z.parent.color = Color.BLACK
                    y.color = Color.BLACK
                    z.parent.parent.color = Color.RED
                    z = z.parent.parent
                else:
                    if z == z.parent.left:
                        z = z.parent
                        self._right_rotate(z)
                    z.parent.color = Color.BLACK
                    z.parent.parent.color = Color.RED
                    self._left_rotate(z.parent.parent)
        
        self.root.color = Color.BLACK
    
    def insert(self, data: Any) -> None:
        """Insert a new node with given data"""
        z = RBNode(data)
        z.left = self.NIL
        z.right = self.NIL
        
        y = None
        x = self.root
        
        # Find the correct position
        while x != self.NIL:
            y = x
            if z.data < x.data:
                x = x.left
            else:
                x = x.right
        
        z.parent = y
        if y is None:
            self.root = z
        elif z.data < y.data:
            y.left = z
        else:
            y.right = z
        
        # Fix Red-Black properties
        self._insert_fixup(z)
    
    # ==================== DELETE ====================
    
    def _transplant(self, u: RBNode, v: RBNode) -> None:
        """Replace subtree rooted at u with subtree rooted at v"""
        if u.parent is None:
            self.root = v
        elif u == u.parent.left:
            u.parent.left = v
        else:
            u.parent.right = v
        v.parent = u.parent
    
    def minimum(self, node: RBNode) -> RBNode:
        """Find minimum node in subtree"""
        while node.left != self.NIL:
            node = node.left
        return node
    
    def maximum(self, node: RBNode) -> RBNode:
        """Find maximum node in subtree"""
        while node.right != self.NIL:
            node = node.right
        return node
    
    def _delete_fixup(self, x: RBNode) -> None:
        """Fix Red-Black properties after deletion"""
        while x != self.root and x.color == Color.BLACK:
            if x == x.parent.left:
                w = x.parent.right  # Sibling
                
                if w.color == Color.RED:
                    # Case 1: Sibling is red
                    w.color = Color.BLACK
                    x.parent.color = Color.RED
                    self._left_rotate(x.parent)
                    w = x.parent.right
                
                if w.left.color == Color.BLACK and w.right.color == Color.BLACK:
                    # Case 2: Sibling's children are both black
                    w.color = Color.RED
                    x = x.parent
                else:
                    if w.right.color == Color.BLACK:
                        # Case 3: Sibling's right child is black
                        w.left.color = Color.BLACK
                        w.color = Color.RED
                        self._right_rotate(w)
                        w = x.parent.right
                    # Case 4: Sibling's right child is red
                    w.color = x.parent.color
                    x.parent.color = Color.BLACK
                    w.right.color = Color.BLACK
                    self._left_rotate(x.parent)
                    x = self.root
            else:
                # Mirror cases
                w = x.parent.left
                
                if w.color == Color.RED:
                    w.color = Color.BLACK
                    x.parent.color = Color.RED
                    self._right_rotate(x.parent)
                    w = x.parent.left
                
                if w.right.color == Color.BLACK and w.left.color == Color.BLACK:
                    w.color = Color.RED
                    x = x.parent
                else:
                    if w.left.color == Color.BLACK:
                        w.right.color = Color.BLACK
                        w.color = Color.RED
                        self._left_rotate(w)
                        w = x.parent.left
                    w.color = x.parent.color
                    x.parent.color = Color.BLACK
                    w.left.color = Color.BLACK
                    self._right_rotate(x.parent)
                    x = self.root
        
        x.color = Color.BLACK
    
    def delete(self, data: Any) -> None:
        """Delete a node with given data"""
        z = self.root
        
        # Find the node to delete
        while z != self.NIL:
            if data == z.data:
                break
            elif data < z.data:
                z = z.left
            else:
                z = z.right
        
        if z == self.NIL:
            print(f"Node {data} not found in tree")
            return
        
        y = z
        y_original_color = y.color
        
        if z.left == self.NIL:
            x = z.right
            self._transplant(z, z.right)
        elif z.right == self.NIL:
            x = z.left
            self._transplant(z, z.left)
        else:
            y = self.minimum(z.right)
            y_original_color = y.color
            x = y.right
            
            if y.parent == z:
                x.parent = y
            else:
                self._transplant(y, y.right)
                y.right = z.right
                y.right.parent = y
            
            self._transplant(z, y)
            y.left = z.left
            y.left.parent = y
            y.color = z.color
        
        if y_original_color == Color.BLACK:
            self._delete_fixup(x)
    
    # ==================== SEARCH ====================
    
    def search(self, data: Any) -> Optional[RBNode]:
        """Search for a node with given data"""
        current = self.root
        
        while current != self.NIL:
            if data == current.data:
                return current
            elif data < current.data:
                current = current.left
            else:
                current = current.right
        
        return None
    
    def contains(self, data: Any) -> bool:
        """Check if tree contains given data"""
        return self.search(data) is not None
    
    # ==================== TRAVERSALS ====================
    
    def _inorder_helper(self, node: RBNode, result: List[Tuple[Any, Color]]) -> None:
        if node != self.NIL:
            self._inorder_helper(node.left, result)
            result.append((node.data, node.color))
            self._inorder_helper(node.right, result)
    
    def inorder(self) -> List[Tuple[Any, Color]]:
        """Inorder traversal"""
        result = []
        self._inorder_helper(self.root, result)
        return result
    
    def _preorder_helper(self, node: RBNode, result: List[Tuple[Any, Color]]) -> None:
        if node != self.NIL:
            result.append((node.data, node.color))
            self._preorder_helper(node.left, result)
            self._preorder_helper(node.right, result)
    
    def preorder(self) -> List[Tuple[Any, Color]]:
        """Preorder traversal"""
        result = []
        self._preorder_helper(self.root, result)
        return result
    
    def level_order(self) -> List[Tuple[Any, Color]]:
        """Level-order (BFS) traversal"""
        if self.root == self.NIL:
            return []
        
        result = []
        queue = deque([self.root])
        
        while queue:
            node = queue.popleft()
            result.append((node.data, node.color))
            
            if node.left != self.NIL:
                queue.append(node.left)
            if node.right != self.NIL:
                queue.append(node.right)
        
        return result
    
    # ==================== TREE PROPERTIES ====================
    
    def _height_helper(self, node: RBNode) -> int:
        if node == self.NIL:
            return 0
        return 1 + max(self._height_helper(node.left), self._height_helper(node.right))
    
    def height(self) -> int:
        """Get tree height"""
        return self._height_helper(self.root)
    
    def _black_height_helper(self, node: RBNode) -> int:
        if node == self.NIL:
            return 1
        
        left_bh = self._black_height_helper(node.left)
        right_bh = self._black_height_helper(node.right)
        
        if left_bh != right_bh:
            return -1  # Invalid tree
        
        return left_bh + (1 if node.color == Color.BLACK else 0)
    
    def black_height(self) -> int:
        """Get black height of tree"""
        return self._black_height_helper(self.root)
    
    def _size_helper(self, node: RBNode) -> int:
        if node == self.NIL:
            return 0
        return 1 + self._size_helper(node.left) + self._size_helper(node.right)
    
    def size(self) -> int:
        """Get number of nodes"""
        return self._size_helper(self.root)
    
    def is_empty(self) -> bool:
        """Check if tree is empty"""
        return self.root == self.NIL
    
    # ==================== VALIDATION ====================
    
    def _validate_rb_properties(self, node: RBNode, black_count: int, 
                                 path_black_count: List[int]) -> bool:
        if node == self.NIL:
            if path_black_count[0] == -1:
                path_black_count[0] = black_count + 1
            return black_count + 1 == path_black_count[0]
        
        # Property 4: Red node cannot have red children
        if node.color == Color.RED:
            if ((node.left != self.NIL and node.left.color == Color.RED) or
                (node.right != self.NIL and node.right.color == Color.RED)):
                return False
        
        if node.color == Color.BLACK:
            black_count += 1
        
        return (self._validate_rb_properties(node.left, black_count, path_black_count) and
                self._validate_rb_properties(node.right, black_count, path_black_count))
    
    def is_valid_rb_tree(self) -> bool:
        """Validate Red-Black tree properties"""
        if self.root == self.NIL:
            return True
        
        # Property 2: Root must be black
        if self.root.color != Color.BLACK:
            return False
        
        path_black_count = [-1]
        return self._validate_rb_properties(self.root, 0, path_black_count)
    
    # ==================== PRINT TREE ====================
    
    def _print_tree_helper(self, node: RBNode, prefix: str, is_left: bool) -> str:
        if node == self.NIL:
            return ""
        
        result = ""
        result += self._print_tree_helper(node.right, prefix + ("│   " if is_left else "    "), False)
        result += prefix + ("└── " if is_left else "┌── ") + str(node) + "\n"
        result += self._print_tree_helper(node.left, prefix + ("    " if is_left else "│   "), True)
        
        return result
    
    def print_tree(self) -> None:
        """Print tree structure"""
        if self.root == self.NIL:
            print("Empty tree")
            return
        print(self._print_tree_helper(self.root, "", True))
    
    def __str__(self) -> str:
        return " ".join(f"{data}({'R' if color == Color.RED else 'B'})" 
                       for data, color in self.inorder())
    
    def __repr__(self) -> str:
        return f"RedBlackTree({self})"


# ==================== DEMO ====================

def demo():
    print("=== Red-Black Tree Implementation Demo ===\n")
    
    tree = RedBlackTree()
    
    # Insert elements
    elements = [7, 3, 18, 10, 22, 8, 11, 26, 2, 6, 13]
    
    print("Inserting elements:", elements)
    for e in elements:
        tree.insert(e)
    
    # Display tree
    print("\nTree structure:")
    tree.print_tree()
    
    # Traversals
    print("Inorder traversal:", tree)
    print("Preorder traversal:", " ".join(f"{d}({'R' if c == Color.RED else 'B'})" 
                                          for d, c in tree.preorder()))
    print("Level-order traversal:", " ".join(f"{d}({'R' if c == Color.RED else 'B'})" 
                                             for d, c in tree.level_order()))
    
    # Properties
    print("\nTree properties:")
    print(f"  Height: {tree.height()}")
    print(f"  Size: {tree.size()}")
    print(f"  Black height: {tree.black_height()}")
    print(f"  Is valid RB tree: {tree.is_valid_rb_tree()}")
    
    # Search
    print("\nSearching:")
    for val in [10, 15, 22]:
        print(f"  Contains {val}: {tree.contains(val)}")
    
    # Delete
    print("\nDeleting 18:")
    tree.delete(18)
    print("Inorder after deletion:", tree)
    print("Is valid RB tree:", tree.is_valid_rb_tree())
    
    print("\nDeleting 3:")
    tree.delete(3)
    print("Inorder after deletion:", tree)
    print("Is valid RB tree:", tree.is_valid_rb_tree())
    
    print("\nFinal tree structure:")
    tree.print_tree()


if __name__ == "__main__":
    demo()