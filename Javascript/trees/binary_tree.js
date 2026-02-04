/**
 * Binary Tree Implementation in JavaScript
 * 
 * This file contains a complete implementation of a binary tree
 * with all common operations including traversals, height, and utility functions.
 */

// ==================== NODE CLASS ====================

/**
 * Node class for Binary Tree
 */
class TreeNode {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

// ==================== BINARY TREE CLASS ====================

/**
 * Binary Tree
 * 
 * Strengths:
 *   - Hierarchical data representation
 *   - Efficient for certain operations
 *   - Flexible structure
 *   - Foundation for BST, Heap, etc.
 * 
 * Weaknesses:
 *   - No order guarantee (unlike BST)
 *   - Can become unbalanced
 *   - Traversal required for search O(n)
 *   - Extra memory for pointers
 */
class BinaryTree {
    constructor() {
        this.root = null;
    }

    // ==================== INSERTION ====================

    /**
     * Insert node using level order (BFS)
     * Time Complexity: O(n)
     * Space Complexity: O(n)
     * 
     * PSEUDOCODE:
     * INSERT(data):
     *   newNode ← CREATE_NODE(data)
     *   if root = null then
     *     root ← newNode
     *     return
     *   end if
     *   queue ← new Queue
     *   queue.enqueue(root)
     *   while queue is not empty do
     *     current ← queue.dequeue()
     *     if current.left = null then
     *       current.left ← newNode
     *       return
     *     else
     *       queue.enqueue(current.left)
     *     end if
     *     if current.right = null then
     *       current.right ← newNode
     *       return
     *     else
     *       queue.enqueue(current.right)
     *     end if
     *   end while
     */
    insert(data) {
        const newNode = new TreeNode(data);
        
        if (this.root === null) {
            this.root = newNode;
            return;
        }
        
        const queue = [this.root];
        
        while (queue.length > 0) {
            const current = queue.shift();
            
            if (current.left === null) {
                current.left = newNode;
                return;
            } else {
                queue.push(current.left);
            }
            
            if (current.right === null) {
                current.right = newNode;
                return;
            } else {
                queue.push(current.right);
            }
        }
    }

    // ==================== TRAVERSALS ====================

    /**
     * Inorder Traversal (Left, Root, Right)
     * Time Complexity: O(n)
     * Space Complexity: O(h) where h is height
     * 
     * PSEUDOCODE:
     * INORDER(node):
     *   if node = null then return
     *   INORDER(node.left)
     *   visit(node)
     *   INORDER(node.right)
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
     * Preorder Traversal (Root, Left, Right)
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     * 
     * PSEUDOCODE:
     * PREORDER(node):
     *   if node = null then return
     *   visit(node)
     *   PREORDER(node.left)
     *   PREORDER(node.right)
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
     * Postorder Traversal (Left, Right, Root)
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     * 
     * PSEUDOCODE:
     * POSTORDER(node):
     *   if node = null then return
     *   POSTORDER(node.left)
     *   POSTORDER(node.right)
     *   visit(node)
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
     * Level Order Traversal (BFS)
     * Time Complexity: O(n)
     * Space Complexity: O(w) where w is max width
     * 
     * PSEUDOCODE:
     * LEVEL_ORDER():
     *   if root = null then return empty list
     *   result ← empty list
     *   queue ← new Queue
     *   queue.enqueue(root)
     *   while queue is not empty do
     *     current ← queue.dequeue()
     *     result.append(current.data)
     *     if current.left ≠ null then queue.enqueue(current.left)
     *     if current.right ≠ null then queue.enqueue(current.right)
     *   end while
     *   return result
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

    /**
     * Level Order Traversal - Return levels separately
     * Time Complexity: O(n)
     * Space Complexity: O(w)
     */
    levelOrderByLevel() {
        if (this.root === null) {
            return [];
        }
        
        const result = [];
        const queue = [this.root];
        
        while (queue.length > 0) {
            const levelSize = queue.length;
            const currentLevel = [];
            
            for (let i = 0; i < levelSize; i++) {
                const current = queue.shift();
                currentLevel.push(current.data);
                
                if (current.left !== null) {
                    queue.push(current.left);
                }
                if (current.right !== null) {
                    queue.push(current.right);
                }
            }
            
            result.push(currentLevel);
        }
        
        return result;
    }

    // ==================== TREE PROPERTIES ====================

    /**
     * Get height of tree
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     * 
     * PSEUDOCODE:
     * HEIGHT(node):
     *   if node = null then return -1
     *   leftHeight ← HEIGHT(node.left)
     *   rightHeight ← HEIGHT(node.right)
     *   return max(leftHeight, rightHeight) + 1
     */
    height(node = this.root) {
        if (node === null) {
            return -1;
        }
        
        const leftHeight = this.height(node.left);
        const rightHeight = this.height(node.right);
        
        return Math.max(leftHeight, rightHeight) + 1;
    }

    /**
     * Get size (number of nodes)
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     * 
     * PSEUDOCODE:
     * SIZE(node):
     *   if node = null then return 0
     *   return 1 + SIZE(node.left) + SIZE(node.right)
     */
    size(node = this.root) {
        if (node === null) {
            return 0;
        }
        return 1 + this.size(node.left) + this.size(node.right);
    }

    /**
     * Count leaf nodes
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     * 
     * PSEUDOCODE:
     * COUNT_LEAVES(node):
     *   if node = null then return 0
     *   if node.left = null AND node.right = null then return 1
     *   return COUNT_LEAVES(node.left) + COUNT_LEAVES(node.right)
     */
    countLeaves(node = this.root) {
        if (node === null) {
            return 0;
        }
        
        if (node.left === null && node.right === null) {
            return 1;
        }
        
        return this.countLeaves(node.left) + this.countLeaves(node.right);
    }

    /**
     * Check if tree is balanced
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     * 
     * PSEUDOCODE:
     * IS_BALANCED(node):
     *   if node = null then return true
     *   leftHeight ← HEIGHT(node.left)
     *   rightHeight ← HEIGHT(node.right)
     *   if |leftHeight - rightHeight| > 1 then return false
     *   return IS_BALANCED(node.left) AND IS_BALANCED(node.right)
     */
    isBalanced(node = this.root) {
        if (node === null) {
            return true;
        }
        
        const leftHeight = this.height(node.left);
        const rightHeight = this.height(node.right);
        
        if (Math.abs(leftHeight - rightHeight) > 1) {
            return false;
        }
        
        return this.isBalanced(node.left) && this.isBalanced(node.right);
    }

    /**
     * Check if tree is full (every node has 0 or 2 children)
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     */
    isFull(node = this.root) {
        if (node === null) {
            return true;
        }
        
        // Leaf node
        if (node.left === null && node.right === null) {
            return true;
        }
        
        // Both children exist
        if (node.left !== null && node.right !== null) {
            return this.isFull(node.left) && this.isFull(node.right);
        }
        
        return false;
    }

    /**
     * Check if tree is perfect (all levels are full)
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     */
    isPerfect() {
        const h = this.height();
        const n = this.size();
        // A perfect binary tree with height h has 2^(h+1) - 1 nodes
        return n === Math.pow(2, h + 1) - 1;
    }

    // ==================== SEARCH OPERATIONS ====================

    /**
     * Search for a value
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     * 
     * PSEUDOCODE:
     * SEARCH(node, value):
     *   if node = null then return false
     *   if node.data = value then return true
     *   return SEARCH(node.left, value) OR SEARCH(node.right, value)
     */
    search(value, node = this.root) {
        if (node === null) {
            return false;
        }
        
        if (node.data === value) {
            return true;
        }
        
        return this.search(value, node.left) || this.search(value, node.right);
    }

    /**
     * Find minimum value
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     */
    findMin(node = this.root) {
        if (node === null) {
            return null;
        }
        
        let min = node.data;
        
        const leftMin = this.findMin(node.left);
        const rightMin = this.findMin(node.right);
        
        if (leftMin !== null && leftMin < min) {
            min = leftMin;
        }
        if (rightMin !== null && rightMin < min) {
            min = rightMin;
        }
        
        return min;
    }

    /**
     * Find maximum value
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     */
    findMax(node = this.root) {
        if (node === null) {
            return null;
        }
        
        let max = node.data;
        
        const leftMax = this.findMax(node.left);
        const rightMax = this.findMax(node.right);
        
        if (leftMax !== null && leftMax > max) {
            max = leftMax;
        }
        if (rightMax !== null && rightMax > max) {
            max = rightMax;
        }
        
        return max;
    }

    // ==================== UTILITY OPERATIONS ====================

    /**
     * Mirror/Invert the tree
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     * 
     * PSEUDOCODE:
     * MIRROR(node):
     *   if node = null then return
     *   // Swap children
     *   temp ← node.left
     *   node.left ← node.right
     *   node.right ← temp
     *   MIRROR(node.left)
     *   MIRROR(node.right)
     */
    mirror(node = this.root) {
        if (node === null) {
            return;
        }
        
        // Swap children
        const temp = node.left;
        node.left = node.right;
        node.right = temp;
        
        this.mirror(node.left);
        this.mirror(node.right);
    }

    /**
     * Print paths from root to leaves
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     */
    printPaths(node = this.root, path = []) {
        if (node === null) {
            return;
        }
        
        path.push(node.data);
        
        if (node.left === null && node.right === null) {
            console.log(path.join(" -> "));
        } else {
            this.printPaths(node.left, [...path]);
            this.printPaths(node.right, [...path]);
        }
    }

    /**
     * Check if two trees are identical
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     */
    static isIdentical(tree1, tree2) {
        if (tree1 === null && tree2 === null) {
            return true;
        }
        
        if (tree1 === null || tree2 === null) {
            return false;
        }
        
        return (
            tree1.data === tree2.data &&
            BinaryTree.isIdentical(tree1.left, tree2.left) &&
            BinaryTree.isIdentical(tree1.right, tree2.right)
        );
    }

    /**
     * Get diameter of tree (longest path between any two nodes)
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     */
    diameter(node = this.root) {
        if (node === null) {
            return 0;
        }
        
        const leftHeight = this.height(node.left);
        const rightHeight = this.height(node.right);
        
        const leftDiameter = this.diameter(node.left);
        const rightDiameter = this.diameter(node.right);
        
        return Math.max(
            leftHeight + rightHeight + 2,
            Math.max(leftDiameter, rightDiameter)
        );
    }

    /**
     * Check if tree is empty
     */
    isEmpty() {
        return this.root === null;
    }

    /**
     * Clear the tree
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
    console.log("=== Binary Tree Demo ===\n");
    
    const tree = new BinaryTree();
    
    // Insert elements
    const values = [1, 2, 3, 4, 5, 6, 7];
    console.log(`Inserting values: ${values.join(", ")}`);
    
    for (const value of values) {
        tree.insert(value);
    }
    
    console.log("\nTree structure:");
    tree.printTree();
    
    // Traversals
    console.log("\n--- Traversals ---");
    console.log(`Inorder: ${tree.inorder().join(", ")}`);
    console.log(`Preorder: ${tree.preorder().join(", ")}`);
    console.log(`Postorder: ${tree.postorder().join(", ")}`);
    console.log(`Level Order: ${tree.levelOrder().join(", ")}`);
    console.log(`Level Order by Level: ${JSON.stringify(tree.levelOrderByLevel())}`);
    
    // Properties
    console.log("\n--- Properties ---");
    console.log(`Height: ${tree.height()}`);
    console.log(`Size: ${tree.size()}`);
    console.log(`Leaf count: ${tree.countLeaves()}`);
    console.log(`Is balanced: ${tree.isBalanced()}`);
    console.log(`Is full: ${tree.isFull()}`);
    console.log(`Is perfect: ${tree.isPerfect()}`);
    console.log(`Diameter: ${tree.diameter()}`);
    
    // Search
    console.log("\n--- Search ---");
    console.log(`Search 5: ${tree.search(5)}`);
    console.log(`Search 10: ${tree.search(10)}`);
    console.log(`Minimum: ${tree.findMin()}`);
    console.log(`Maximum: ${tree.findMax()}`);
    
    // Paths
    console.log("\n--- Root to Leaf Paths ---");
    tree.printPaths();
    
    // Mirror
    console.log("\n--- Mirror Tree ---");
    tree.mirror();
    tree.printTree();
}

// Export for use as module
module.exports = {
    TreeNode,
    BinaryTree
};

// Run demo if this is the main module
if (require.main === module) {
    main();
}
