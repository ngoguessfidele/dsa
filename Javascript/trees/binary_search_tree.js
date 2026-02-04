/**
 * Binary Search Tree Implementation in JavaScript
 * 
 * This file contains a complete implementation of a binary search tree
 * with all common operations including pseudocode, time/space complexity.
 */

// ==================== NODE CLASS ====================

/**
 * Node class for Binary Search Tree
 */
class TreeNode {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

// ==================== BINARY SEARCH TREE CLASS ====================

/**
 * Binary Search Tree
 * 
 * Property: For each node, all values in left subtree < node value < all values in right subtree
 * 
 * Strengths:
 *   - Ordered data structure
 *   - Efficient search, insert, delete O(log n) average
 *   - In-order traversal gives sorted order
 *   - Efficient for range queries
 * 
 * Weaknesses:
 *   - Can become unbalanced (O(n) worst case)
 *   - No O(1) access by index
 *   - Extra memory for pointers
 *   - Not good for sorted input (becomes linked list)
 */
class BinarySearchTree {
    constructor() {
        this.root = null;
    }

    // ==================== INSERTION ====================

    /**
     * Insert a value
     * Time Complexity: O(log n) average, O(n) worst case
     * Space Complexity: O(log n) average, O(n) worst case
     * 
     * PSEUDOCODE:
     * INSERT(root, value):
     *   if root = null then
     *     return CREATE_NODE(value)
     *   end if
     *   if value < root.data then
     *     root.left ← INSERT(root.left, value)
     *   else if value > root.data then
     *     root.right ← INSERT(root.right, value)
     *   end if
     *   return root
     */
    insert(value) {
        this.root = this._insertRecursive(this.root, value);
    }

    _insertRecursive(node, value) {
        if (node === null) {
            return new TreeNode(value);
        }
        
        if (value < node.data) {
            node.left = this._insertRecursive(node.left, value);
        } else if (value > node.data) {
            node.right = this._insertRecursive(node.right, value);
        }
        // Duplicate values are ignored
        
        return node;
    }

    /**
     * Insert iteratively
     * Time Complexity: O(log n) average, O(n) worst case
     * Space Complexity: O(1)
     */
    insertIterative(value) {
        const newNode = new TreeNode(value);
        
        if (this.root === null) {
            this.root = newNode;
            return;
        }
        
        let current = this.root;
        
        while (true) {
            if (value < current.data) {
                if (current.left === null) {
                    current.left = newNode;
                    return;
                }
                current = current.left;
            } else if (value > current.data) {
                if (current.right === null) {
                    current.right = newNode;
                    return;
                }
                current = current.right;
            } else {
                return; // Duplicate
            }
        }
    }

    // ==================== SEARCH ====================

    /**
     * Search for a value
     * Time Complexity: O(log n) average, O(n) worst case
     * Space Complexity: O(log n) average for recursive, O(1) for iterative
     * 
     * PSEUDOCODE:
     * SEARCH(node, value):
     *   if node = null OR node.data = value then
     *     return node
     *   end if
     *   if value < node.data then
     *     return SEARCH(node.left, value)
     *   else
     *     return SEARCH(node.right, value)
     *   end if
     */
    search(value) {
        return this._searchRecursive(this.root, value);
    }

    _searchRecursive(node, value) {
        if (node === null || node.data === value) {
            return node;
        }
        
        if (value < node.data) {
            return this._searchRecursive(node.left, value);
        }
        
        return this._searchRecursive(node.right, value);
    }

    /**
     * Search iteratively
     */
    searchIterative(value) {
        let current = this.root;
        
        while (current !== null) {
            if (value === current.data) {
                return current;
            } else if (value < current.data) {
                current = current.left;
            } else {
                current = current.right;
            }
        }
        
        return null;
    }

    /**
     * Check if value exists
     */
    contains(value) {
        return this.search(value) !== null;
    }

    // ==================== DELETION ====================

    /**
     * Delete a value
     * Time Complexity: O(log n) average, O(n) worst case
     * Space Complexity: O(log n) average, O(n) worst case
     * 
     * PSEUDOCODE:
     * DELETE(root, value):
     *   if root = null then return null
     *   if value < root.data then
     *     root.left ← DELETE(root.left, value)
     *   else if value > root.data then
     *     root.right ← DELETE(root.right, value)
     *   else // Found node to delete
     *     // Case 1: No children (leaf)
     *     if root.left = null AND root.right = null then
     *       return null
     *     // Case 2: One child
     *     else if root.left = null then
     *       return root.right
     *     else if root.right = null then
     *       return root.left
     *     // Case 3: Two children
     *     else
     *       successor ← FIND_MIN(root.right)
     *       root.data ← successor.data
     *       root.right ← DELETE(root.right, successor.data)
     *     end if
     *   end if
     *   return root
     */
    delete(value) {
        this.root = this._deleteRecursive(this.root, value);
    }

    _deleteRecursive(node, value) {
        if (node === null) {
            return null;
        }
        
        if (value < node.data) {
            node.left = this._deleteRecursive(node.left, value);
        } else if (value > node.data) {
            node.right = this._deleteRecursive(node.right, value);
        } else {
            // Found node to delete
            
            // Case 1: No children (leaf)
            if (node.left === null && node.right === null) {
                return null;
            }
            
            // Case 2: One child
            if (node.left === null) {
                return node.right;
            }
            if (node.right === null) {
                return node.left;
            }
            
            // Case 3: Two children
            // Find inorder successor (smallest in right subtree)
            const successor = this._findMin(node.right);
            node.data = successor.data;
            node.right = this._deleteRecursive(node.right, successor.data);
        }
        
        return node;
    }

    // ==================== MIN/MAX ====================

    /**
     * Find minimum value
     * Time Complexity: O(log n) average, O(n) worst case
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * FIND_MIN(node):
     *   while node.left ≠ null do
     *     node ← node.left
     *   end while
     *   return node
     */
    findMin(node = this.root) {
        return this._findMin(node);
    }

    _findMin(node) {
        if (node === null) {
            return null;
        }
        
        while (node.left !== null) {
            node = node.left;
        }
        
        return node;
    }

    /**
     * Find maximum value
     * Time Complexity: O(log n) average, O(n) worst case
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * FIND_MAX(node):
     *   while node.right ≠ null do
     *     node ← node.right
     *   end while
     *   return node
     */
    findMax(node = this.root) {
        return this._findMax(node);
    }

    _findMax(node) {
        if (node === null) {
            return null;
        }
        
        while (node.right !== null) {
            node = node.right;
        }
        
        return node;
    }

    // ==================== TRAVERSALS ====================

    /**
     * Inorder Traversal (gives sorted order)
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     */
    inorder(node = this.root, result = []) {
        if (node !== null) {
            this.inorder(node.left, result);
            result.push(node.data);
            this.inorder(node.right, result);
        }
        return result;
    }

    /**
     * Preorder Traversal
     */
    preorder(node = this.root, result = []) {
        if (node !== null) {
            result.push(node.data);
            this.preorder(node.left, result);
            this.preorder(node.right, result);
        }
        return result;
    }

    /**
     * Postorder Traversal
     */
    postorder(node = this.root, result = []) {
        if (node !== null) {
            this.postorder(node.left, result);
            this.postorder(node.right, result);
            result.push(node.data);
        }
        return result;
    }

    /**
     * Level Order Traversal
     */
    levelOrder() {
        if (this.root === null) {
            return [];
        }
        
        const result = [];
        const queue = [this.root];
        
        while (queue.length > 0) {
            const current = queue.shift();
            result.push(current.data);
            
            if (current.left !== null) {
                queue.push(current.left);
            }
            if (current.right !== null) {
                queue.push(current.right);
            }
        }
        
        return result;
    }

    // ==================== TREE PROPERTIES ====================

    /**
     * Get height of tree
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     */
    height(node = this.root) {
        if (node === null) {
            return -1;
        }
        
        return 1 + Math.max(this.height(node.left), this.height(node.right));
    }

    /**
     * Get size of tree
     */
    size(node = this.root) {
        if (node === null) {
            return 0;
        }
        return 1 + this.size(node.left) + this.size(node.right);
    }

    /**
     * Check if tree is valid BST
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     * 
     * PSEUDOCODE:
     * IS_VALID_BST(node, min, max):
     *   if node = null then return true
     *   if node.data ≤ min OR node.data ≥ max then return false
     *   return IS_VALID_BST(node.left, min, node.data) AND
     *          IS_VALID_BST(node.right, node.data, max)
     */
    isValidBST(node = this.root, min = -Infinity, max = Infinity) {
        if (node === null) {
            return true;
        }
        
        if (node.data <= min || node.data >= max) {
            return false;
        }
        
        return (
            this.isValidBST(node.left, min, node.data) &&
            this.isValidBST(node.right, node.data, max)
        );
    }

    // ==================== SUCCESSOR/PREDECESSOR ====================

    /**
     * Find inorder successor
     * Time Complexity: O(h)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * INORDER_SUCCESSOR(value):
     *   node ← SEARCH(value)
     *   if node = null then return null
     *   // Case 1: Node has right subtree
     *   if node.right ≠ null then
     *     return FIND_MIN(node.right)
     *   end if
     *   // Case 2: Go up to find ancestor
     *   successor ← null
     *   ancestor ← root
     *   while ancestor ≠ node do
     *     if node.data < ancestor.data then
     *       successor ← ancestor
     *       ancestor ← ancestor.left
     *     else
     *       ancestor ← ancestor.right
     *     end if
     *   end while
     *   return successor
     */
    inorderSuccessor(value) {
        const node = this.search(value);
        if (node === null) {
            return null;
        }
        
        // Case 1: Node has right subtree
        if (node.right !== null) {
            return this._findMin(node.right);
        }
        
        // Case 2: Go up to find ancestor
        let successor = null;
        let ancestor = this.root;
        
        while (ancestor !== node) {
            if (value < ancestor.data) {
                successor = ancestor;
                ancestor = ancestor.left;
            } else {
                ancestor = ancestor.right;
            }
        }
        
        return successor;
    }

    /**
     * Find inorder predecessor
     * Time Complexity: O(h)
     * Space Complexity: O(1)
     */
    inorderPredecessor(value) {
        const node = this.search(value);
        if (node === null) {
            return null;
        }
        
        // Case 1: Node has left subtree
        if (node.left !== null) {
            return this._findMax(node.left);
        }
        
        // Case 2: Go up to find ancestor
        let predecessor = null;
        let ancestor = this.root;
        
        while (ancestor !== node) {
            if (value > ancestor.data) {
                predecessor = ancestor;
                ancestor = ancestor.right;
            } else {
                ancestor = ancestor.left;
            }
        }
        
        return predecessor;
    }

    // ==================== RANGE OPERATIONS ====================

    /**
     * Find all values in range [low, high]
     * Time Complexity: O(n)
     * Space Complexity: O(h + k) where k is number of elements in range
     */
    rangeSearch(low, high, node = this.root, result = []) {
        if (node === null) {
            return result;
        }
        
        if (node.data > low) {
            this.rangeSearch(low, high, node.left, result);
        }
        
        if (node.data >= low && node.data <= high) {
            result.push(node.data);
        }
        
        if (node.data < high) {
            this.rangeSearch(low, high, node.right, result);
        }
        
        return result;
    }

    /**
     * Count nodes in range [low, high]
     */
    countInRange(low, high, node = this.root) {
        if (node === null) {
            return 0;
        }
        
        let count = 0;
        
        if (node.data > low) {
            count += this.countInRange(low, high, node.left);
        }
        
        if (node.data >= low && node.data <= high) {
            count++;
        }
        
        if (node.data < high) {
            count += this.countInRange(low, high, node.right);
        }
        
        return count;
    }

    // ==================== UTILITY ====================

    /**
     * Find kth smallest element
     * Time Complexity: O(h + k)
     * Space Complexity: O(h)
     */
    kthSmallest(k) {
        const result = { count: 0, value: null };
        this._kthSmallestHelper(this.root, k, result);
        return result.value;
    }

    _kthSmallestHelper(node, k, result) {
        if (node === null || result.count >= k) {
            return;
        }
        
        this._kthSmallestHelper(node.left, k, result);
        
        result.count++;
        if (result.count === k) {
            result.value = node.data;
            return;
        }
        
        this._kthSmallestHelper(node.right, k, result);
    }

    /**
     * Find Lowest Common Ancestor
     * Time Complexity: O(h)
     * Space Complexity: O(1)
     */
    lowestCommonAncestor(value1, value2, node = this.root) {
        if (node === null) {
            return null;
        }
        
        if (value1 < node.data && value2 < node.data) {
            return this.lowestCommonAncestor(value1, value2, node.left);
        }
        
        if (value1 > node.data && value2 > node.data) {
            return this.lowestCommonAncestor(value1, value2, node.right);
        }
        
        return node;
    }

    /**
     * Check if tree is empty
     */
    isEmpty() {
        return this.root === null;
    }

    /**
     * Clear tree
     */
    clear() {
        this.root = null;
    }

    /**
     * Print tree structure
     */
    printTree(node = this.root, prefix = "", isLeft = true) {
        if (node === null) {
            return;
        }
        
        if (node.right !== null) {
            this.printTree(node.right, prefix + (isLeft ? "│   " : "    "), false);
        }
        
        console.log(prefix + (isLeft ? "└── " : "┌── ") + node.data);
        
        if (node.left !== null) {
            this.printTree(node.left, prefix + (isLeft ? "    " : "│   "), true);
        }
    }
}

// ==================== MAIN / DEMO ====================

function main() {
    console.log("=== Binary Search Tree Demo ===\n");
    
    const bst = new BinarySearchTree();
    
    // Insert elements
    const values = [50, 30, 70, 20, 40, 60, 80, 10, 25, 35, 45];
    console.log(`Inserting values: ${values.join(", ")}`);
    
    for (const value of values) {
        bst.insert(value);
    }
    
    console.log("\nTree structure:");
    bst.printTree();
    
    // Traversals
    console.log("\n--- Traversals ---");
    console.log(`Inorder (sorted): ${bst.inorder().join(", ")}`);
    console.log(`Preorder: ${bst.preorder().join(", ")}`);
    console.log(`Postorder: ${bst.postorder().join(", ")}`);
    console.log(`Level Order: ${bst.levelOrder().join(", ")}`);
    
    // Search
    console.log("\n--- Search ---");
    console.log(`Search 40: ${bst.search(40) !== null}`);
    console.log(`Search 100: ${bst.search(100) !== null}`);
    console.log(`Contains 60: ${bst.contains(60)}`);
    
    // Min/Max
    console.log("\n--- Min/Max ---");
    console.log(`Minimum: ${bst.findMin().data}`);
    console.log(`Maximum: ${bst.findMax().data}`);
    
    // Properties
    console.log("\n--- Properties ---");
    console.log(`Height: ${bst.height()}`);
    console.log(`Size: ${bst.size()}`);
    console.log(`Is valid BST: ${bst.isValidBST()}`);
    
    // Successor/Predecessor
    console.log("\n--- Successor/Predecessor ---");
    const successorNode = bst.inorderSuccessor(40);
    console.log(`Inorder successor of 40: ${successorNode ? successorNode.data : 'null'}`);
    const predecessorNode = bst.inorderPredecessor(40);
    console.log(`Inorder predecessor of 40: ${predecessorNode ? predecessorNode.data : 'null'}`);
    
    // Range operations
    console.log("\n--- Range Operations ---");
    console.log(`Values in range [25, 60]: ${bst.rangeSearch(25, 60).join(", ")}`);
    console.log(`Count in range [25, 60]: ${bst.countInRange(25, 60)}`);
    
    // Kth smallest
    console.log("\n--- Kth Smallest ---");
    console.log(`3rd smallest: ${bst.kthSmallest(3)}`);
    console.log(`5th smallest: ${bst.kthSmallest(5)}`);
    
    // LCA
    console.log("\n--- Lowest Common Ancestor ---");
    const lcaNode = bst.lowestCommonAncestor(20, 40);
    console.log(`LCA of 20 and 40: ${lcaNode ? lcaNode.data : 'null'}`);
    
    // Delete
    console.log("\n--- Delete ---");
    console.log("Deleting 30...");
    bst.delete(30);
    console.log("Tree after deletion:");
    bst.printTree();
    console.log(`Inorder: ${bst.inorder().join(", ")}`);
}

// Export for use as module
module.exports = {
    TreeNode,
    BinarySearchTree
};

// Run demo if this is the main module
if (require.main === module) {
    main();
}
