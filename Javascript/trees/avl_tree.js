/**
 * AVL Tree Implementation in JavaScript
 * 
 * Self-balancing Binary Search Tree where the height difference
 * between left and right subtrees is at most 1 for every node.
 */

// ==================== NODE CLASS ====================

class AVLNode {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
        this.height = 1;
    }
}

// ==================== AVL TREE CLASS ====================

/**
 * AVL Tree
 * 
 * Strengths:
 *   - Guaranteed O(log n) for search, insert, delete
 *   - Self-balancing
 *   - Strictly balanced (height diff ≤ 1)
 *   - Good for lookup-intensive applications
 * 
 * Weaknesses:
 *   - More rotations during insert/delete than Red-Black trees
 *   - Extra space for height storage
 *   - Complex implementation
 *   - Slower insertions than Red-Black trees
 */
class AVLTree {
    constructor() {
        this.root = null;
    }

    // ==================== UTILITY FUNCTIONS ====================

    /**
     * Get height of node
     * Time Complexity: O(1)
     */
    getHeight(node) {
        return node === null ? 0 : node.height;
    }

    /**
     * Get balance factor
     * Time Complexity: O(1)
     * 
     * PSEUDOCODE:
     * GET_BALANCE(node):
     *   if node = null then return 0
     *   return HEIGHT(node.left) - HEIGHT(node.right)
     */
    getBalance(node) {
        return node === null ? 0 : this.getHeight(node.left) - this.getHeight(node.right);
    }

    /**
     * Update height of node
     */
    updateHeight(node) {
        node.height = 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
    }

    // ==================== ROTATIONS ====================

    /**
     * Right Rotation
     * Time Complexity: O(1)
     * 
     * PSEUDOCODE:
     * RIGHT_ROTATE(y):
     *        y                x
     *       / \             /   \
     *      x   T3   →      T1    y
     *     / \                   / \
     *   T1   T2               T2   T3
     *   
     *   x ← y.left
     *   T2 ← x.right
     *   x.right ← y
     *   y.left ← T2
     *   UPDATE_HEIGHT(y)
     *   UPDATE_HEIGHT(x)
     *   return x
     */
    rightRotate(y) {
        const x = y.left;
        const T2 = x.right;
        
        // Perform rotation
        x.right = y;
        y.left = T2;
        
        // Update heights
        this.updateHeight(y);
        this.updateHeight(x);
        
        return x;
    }

    /**
     * Left Rotation
     * Time Complexity: O(1)
     * 
     * PSEUDOCODE:
     * LEFT_ROTATE(x):
     *      x                    y
     *     / \                 /   \
     *   T1   y      →       x     T3
     *       / \            / \
     *     T2   T3        T1   T2
     *   
     *   y ← x.right
     *   T2 ← y.left
     *   y.left ← x
     *   x.right ← T2
     *   UPDATE_HEIGHT(x)
     *   UPDATE_HEIGHT(y)
     *   return y
     */
    leftRotate(x) {
        const y = x.right;
        const T2 = y.left;
        
        // Perform rotation
        y.left = x;
        x.right = T2;
        
        // Update heights
        this.updateHeight(x);
        this.updateHeight(y);
        
        return y;
    }

    // ==================== INSERTION ====================

    /**
     * Insert a value
     * Time Complexity: O(log n)
     * Space Complexity: O(log n)
     * 
     * PSEUDOCODE:
     * INSERT(node, value):
     *   // Standard BST insertion
     *   if node = null then return CREATE_NODE(value)
     *   if value < node.data then
     *     node.left ← INSERT(node.left, value)
     *   else if value > node.data then
     *     node.right ← INSERT(node.right, value)
     *   else
     *     return node  // Duplicate
     *   end if
     *   
     *   // Update height
     *   UPDATE_HEIGHT(node)
     *   
     *   // Get balance factor
     *   balance ← GET_BALANCE(node)
     *   
     *   // Left Left Case
     *   if balance > 1 AND value < node.left.data then
     *     return RIGHT_ROTATE(node)
     *   
     *   // Right Right Case
     *   if balance < -1 AND value > node.right.data then
     *     return LEFT_ROTATE(node)
     *   
     *   // Left Right Case
     *   if balance > 1 AND value > node.left.data then
     *     node.left ← LEFT_ROTATE(node.left)
     *     return RIGHT_ROTATE(node)
     *   
     *   // Right Left Case
     *   if balance < -1 AND value < node.right.data then
     *     node.right ← RIGHT_ROTATE(node.right)
     *     return LEFT_ROTATE(node)
     *   
     *   return node
     */
    insert(value) {
        this.root = this._insertRecursive(this.root, value);
    }

    _insertRecursive(node, value) {
        // Standard BST insertion
        if (node === null) {
            return new AVLNode(value);
        }
        
        if (value < node.data) {
            node.left = this._insertRecursive(node.left, value);
        } else if (value > node.data) {
            node.right = this._insertRecursive(node.right, value);
        } else {
            return node; // Duplicate
        }
        
        // Update height
        this.updateHeight(node);
        
        // Get balance factor
        const balance = this.getBalance(node);
        
        // Left Left Case
        if (balance > 1 && value < node.left.data) {
            return this.rightRotate(node);
        }
        
        // Right Right Case
        if (balance < -1 && value > node.right.data) {
            return this.leftRotate(node);
        }
        
        // Left Right Case
        if (balance > 1 && value > node.left.data) {
            node.left = this.leftRotate(node.left);
            return this.rightRotate(node);
        }
        
        // Right Left Case
        if (balance < -1 && value < node.right.data) {
            node.right = this.rightRotate(node.right);
            return this.leftRotate(node);
        }
        
        return node;
    }

    // ==================== DELETION ====================

    /**
     * Delete a value
     * Time Complexity: O(log n)
     * Space Complexity: O(log n)
     * 
     * PSEUDOCODE:
     * DELETE(node, value):
     *   // Standard BST deletion
     *   if node = null then return null
     *   if value < node.data then
     *     node.left ← DELETE(node.left, value)
     *   else if value > node.data then
     *     node.right ← DELETE(node.right, value)
     *   else
     *     // Node with one child or no child
     *     if node.left = null then return node.right
     *     if node.right = null then return node.left
     *     // Node with two children
     *     temp ← FIND_MIN(node.right)
     *     node.data ← temp.data
     *     node.right ← DELETE(node.right, temp.data)
     *   end if
     *   
     *   // Update height and balance
     *   UPDATE_HEIGHT(node)
     *   balance ← GET_BALANCE(node)
     *   
     *   // Balance tree (4 cases similar to insertion)
     *   ...
     *   return node
     */
    delete(value) {
        this.root = this._deleteRecursive(this.root, value);
    }

    _deleteRecursive(node, value) {
        if (node === null) {
            return null;
        }
        
        // Standard BST deletion
        if (value < node.data) {
            node.left = this._deleteRecursive(node.left, value);
        } else if (value > node.data) {
            node.right = this._deleteRecursive(node.right, value);
        } else {
            // Node to be deleted found
            
            // Node with one child or no child
            if (node.left === null) {
                return node.right;
            } else if (node.right === null) {
                return node.left;
            }
            
            // Node with two children
            const temp = this._findMin(node.right);
            node.data = temp.data;
            node.right = this._deleteRecursive(node.right, temp.data);
        }
        
        // Update height
        this.updateHeight(node);
        
        // Get balance factor
        const balance = this.getBalance(node);
        
        // Left Left Case
        if (balance > 1 && this.getBalance(node.left) >= 0) {
            return this.rightRotate(node);
        }
        
        // Left Right Case
        if (balance > 1 && this.getBalance(node.left) < 0) {
            node.left = this.leftRotate(node.left);
            return this.rightRotate(node);
        }
        
        // Right Right Case
        if (balance < -1 && this.getBalance(node.right) <= 0) {
            return this.leftRotate(node);
        }
        
        // Right Left Case
        if (balance < -1 && this.getBalance(node.right) > 0) {
            node.right = this.rightRotate(node.right);
            return this.leftRotate(node);
        }
        
        return node;
    }

    _findMin(node) {
        while (node.left !== null) {
            node = node.left;
        }
        return node;
    }

    // ==================== SEARCH ====================

    /**
     * Search for a value
     * Time Complexity: O(log n)
     * Space Complexity: O(log n)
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

    contains(value) {
        return this.search(value) !== null;
    }

    // ==================== TRAVERSALS ====================

    inorder(node = this.root, result = []) {
        if (node !== null) {
            this.inorder(node.left, result);
            result.push(node.data);
            this.inorder(node.right, result);
        }
        return result;
    }

    preorder(node = this.root, result = []) {
        if (node !== null) {
            result.push(node.data);
            this.preorder(node.left, result);
            this.preorder(node.right, result);
        }
        return result;
    }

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

    // ==================== UTILITY ====================

    height() {
        return this.getHeight(this.root);
    }

    isEmpty() {
        return this.root === null;
    }

    isBalanced(node = this.root) {
        if (node === null) {
            return true;
        }
        
        const balance = this.getBalance(node);
        if (Math.abs(balance) > 1) {
            return false;
        }
        
        return this.isBalanced(node.left) && this.isBalanced(node.right);
    }

    printTree(node = this.root, prefix = "", isLeft = true) {
        if (node === null) {
            return;
        }
        
        if (node.right !== null) {
            this.printTree(node.right, prefix + (isLeft ? "│   " : "    "), false);
        }
        
        console.log(prefix + (isLeft ? "└── " : "┌── ") + `${node.data}(h=${node.height})`);
        
        if (node.left !== null) {
            this.printTree(node.left, prefix + (isLeft ? "    " : "│   "), true);
        }
    }
}

// ==================== MAIN / DEMO ====================

function main() {
    console.log("=== AVL Tree Demo ===\n");
    
    const avl = new AVLTree();
    
    // Insert elements that would create imbalance in regular BST
    const values = [10, 20, 30, 40, 50, 25];
    console.log(`Inserting values: ${values.join(", ")}`);
    console.log("(This would create a skewed tree in regular BST)\n");
    
    for (const value of values) {
        avl.insert(value);
        console.log(`After inserting ${value}:`);
        avl.printTree();
        console.log(`Is balanced: ${avl.isBalanced()}\n`);
    }
    
    // Traversals
    console.log("--- Traversals ---");
    console.log(`Inorder: ${avl.inorder().join(", ")}`);
    console.log(`Preorder: ${avl.preorder().join(", ")}`);
    console.log(`Level Order: ${avl.levelOrder().join(", ")}`);
    
    // Properties
    console.log(`\n--- Properties ---`);
    console.log(`Height: ${avl.height()}`);
    console.log(`Is balanced: ${avl.isBalanced()}`);
    
    // Search
    console.log(`\n--- Search ---`);
    console.log(`Contains 30: ${avl.contains(30)}`);
    console.log(`Contains 100: ${avl.contains(100)}`);
    
    // Delete
    console.log(`\n--- Delete ---`);
    console.log("Deleting 20...");
    avl.delete(20);
    avl.printTree();
    console.log(`Is balanced: ${avl.isBalanced()}`);
    console.log(`Inorder: ${avl.inorder().join(", ")}`);
}

// Export for use as module
module.exports = {
    AVLNode,
    AVLTree
};

// Run demo if this is the main module
if (require.main === module) {
    main();
}
