/**
 * AVL Tree Implementation in TypeScript
 * 
 * A self-balancing binary search tree where the heights of
 * two child subtrees differ by at most one.
 */

// ==================== NODE CLASS ====================

class AVLNode<T> {
    data: T;
    left: AVLNode<T> | null;
    right: AVLNode<T> | null;
    height: number;
    
    constructor(data: T) {
        this.data = data;
        this.left = null;
        this.right = null;
        this.height = 0;
    }
}

// ==================== AVL TREE CLASS ====================

/**
 * AVL Tree
 * 
 * Time Complexities:
 *   - Search: O(log n) guaranteed
 *   - Insert: O(log n) guaranteed
 *   - Delete: O(log n) guaranteed
 * 
 * Space Complexity: O(n)
 * 
 * Strengths:
 *   - Guaranteed O(log n) operations
 *   - Strictly balanced
 *   - Good for lookup-intensive applications
 * 
 * Weaknesses:
 *   - More rotations than Red-Black tree
 *   - Extra storage for height
 *   - Slower insertions than Red-Black
 */
class AVLTree<T> {
    root: AVLNode<T> | null;
    
    constructor() {
        this.root = null;
    }
    
    /**
     * Get height of a node
     * Time Complexity: O(1)
     */
    private getHeight(node: AVLNode<T> | null): number {
        return node ? node.height : -1;
    }
    
    /**
     * Get balance factor of a node
     * Time Complexity: O(1)
     * 
     * PSEUDOCODE:
     * BALANCE_FACTOR(node):
     *   return HEIGHT(node.left) - HEIGHT(node.right)
     */
    private getBalanceFactor(node: AVLNode<T> | null): number {
        return node ? this.getHeight(node.left) - this.getHeight(node.right) : 0;
    }
    
    /**
     * Update height of a node
     * Time Complexity: O(1)
     */
    private updateHeight(node: AVLNode<T>): void {
        node.height = 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
    }
    
    /**
     * Right rotation
     * Time Complexity: O(1)
     * 
     * PSEUDOCODE:
     * RIGHT_ROTATE(y):
     *       y                x
     *      / \             /  \
     *     x   T3   -->    T1   y
     *    / \                  / \
     *   T1  T2               T2  T3
     * 
     *   x ← y.left
     *   T2 ← x.right
     *   x.right ← y
     *   y.left ← T2
     *   update heights
     *   return x
     */
    private rightRotate(y: AVLNode<T>): AVLNode<T> {
        const x = y.left!;
        const T2 = x.right;
        
        x.right = y;
        y.left = T2;
        
        this.updateHeight(y);
        this.updateHeight(x);
        
        return x;
    }
    
    /**
     * Left rotation
     * Time Complexity: O(1)
     * 
     * PSEUDOCODE:
     * LEFT_ROTATE(x):
     *     x                  y
     *    / \               /  \
     *   T1  y     -->     x   T3
     *      / \           / \
     *     T2  T3        T1  T2
     * 
     *   y ← x.right
     *   T2 ← y.left
     *   y.left ← x
     *   x.right ← T2
     *   update heights
     *   return y
     */
    private leftRotate(x: AVLNode<T>): AVLNode<T> {
        const y = x.right!;
        const T2 = y.left;
        
        y.left = x;
        x.right = T2;
        
        this.updateHeight(x);
        this.updateHeight(y);
        
        return y;
    }
    
    /**
     * Rebalance a node
     * Time Complexity: O(1)
     * 
     * PSEUDOCODE:
     * REBALANCE(node):
     *   balance ← BALANCE_FACTOR(node)
     *   
     *   // Left heavy
     *   if balance > 1 then
     *     if BALANCE_FACTOR(node.left) < 0 then
     *       node.left ← LEFT_ROTATE(node.left) // Left-Right case
     *     end if
     *     return RIGHT_ROTATE(node) // Left-Left case
     *   end if
     *   
     *   // Right heavy
     *   if balance < -1 then
     *     if BALANCE_FACTOR(node.right) > 0 then
     *       node.right ← RIGHT_ROTATE(node.right) // Right-Left case
     *     end if
     *     return LEFT_ROTATE(node) // Right-Right case
     *   end if
     *   
     *   return node
     */
    private rebalance(node: AVLNode<T>): AVLNode<T> {
        this.updateHeight(node);
        const balance = this.getBalanceFactor(node);
        
        // Left heavy
        if (balance > 1) {
            // Left-Right case
            if (this.getBalanceFactor(node.left) < 0) {
                node.left = this.leftRotate(node.left!);
            }
            // Left-Left case
            return this.rightRotate(node);
        }
        
        // Right heavy
        if (balance < -1) {
            // Right-Left case
            if (this.getBalanceFactor(node.right) > 0) {
                node.right = this.rightRotate(node.right!);
            }
            // Right-Right case
            return this.leftRotate(node);
        }
        
        return node;
    }
    
    /**
     * Insert a value
     * Time Complexity: O(log n)
     * 
     * PSEUDOCODE:
     * INSERT(node, data):
     *   if node = null then
     *     return new Node(data)
     *   end if
     *   
     *   if data < node.data then
     *     node.left ← INSERT(node.left, data)
     *   else if data > node.data then
     *     node.right ← INSERT(node.right, data)
     *   else
     *     return node // duplicate
     *   end if
     *   
     *   return REBALANCE(node)
     */
    insert(data: T): void {
        this.root = this.insertRecursive(this.root, data);
    }
    
    private insertRecursive(node: AVLNode<T> | null, data: T): AVLNode<T> {
        if (!node) {
            return new AVLNode(data);
        }
        
        if (data < node.data) {
            node.left = this.insertRecursive(node.left, data);
        } else if (data > node.data) {
            node.right = this.insertRecursive(node.right, data);
        } else {
            return node; // duplicate
        }
        
        return this.rebalance(node);
    }
    
    /**
     * Delete a value
     * Time Complexity: O(log n)
     * 
     * PSEUDOCODE:
     * DELETE(node, data):
     *   if node = null then return null
     *   
     *   if data < node.data then
     *     node.left ← DELETE(node.left, data)
     *   else if data > node.data then
     *     node.right ← DELETE(node.right, data)
     *   else
     *     if node.left = null then
     *       return node.right
     *     else if node.right = null then
     *       return node.left
     *     end if
     *     
     *     successor ← FIND_MIN(node.right)
     *     node.data ← successor.data
     *     node.right ← DELETE(node.right, successor.data)
     *   end if
     *   
     *   return REBALANCE(node)
     */
    delete(data: T): void {
        this.root = this.deleteRecursive(this.root, data);
    }
    
    private deleteRecursive(node: AVLNode<T> | null, data: T): AVLNode<T> | null {
        if (!node) return null;
        
        if (data < node.data) {
            node.left = this.deleteRecursive(node.left, data);
        } else if (data > node.data) {
            node.right = this.deleteRecursive(node.right, data);
        } else {
            if (!node.left) {
                return node.right;
            } else if (!node.right) {
                return node.left;
            }
            
            const successor = this.findMinNode(node.right);
            node.data = successor!.data;
            node.right = this.deleteRecursive(node.right, successor!.data);
        }
        
        return this.rebalance(node);
    }
    
    /**
     * Find minimum node in subtree
     */
    private findMinNode(node: AVLNode<T> | null): AVLNode<T> | null {
        while (node?.left) {
            node = node.left;
        }
        return node;
    }
    
    /**
     * Search for a value
     * Time Complexity: O(log n)
     * 
     * PSEUDOCODE:
     * SEARCH(node, data):
     *   if node = null OR node.data = data then
     *     return node
     *   end if
     *   if data < node.data then
     *     return SEARCH(node.left, data)
     *   else
     *     return SEARCH(node.right, data)
     *   end if
     */
    search(data: T): AVLNode<T> | null {
        let current = this.root;
        
        while (current) {
            if (data === current.data) {
                return current;
            } else if (data < current.data) {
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
    contains(data: T): boolean {
        return this.search(data) !== null;
    }
    
    /**
     * Find minimum value
     */
    findMin(): T | null {
        const node = this.findMinNode(this.root);
        return node ? node.data : null;
    }
    
    /**
     * Find maximum value
     */
    findMax(): T | null {
        let node = this.root;
        while (node?.right) {
            node = node.right;
        }
        return node ? node.data : null;
    }
    
    /**
     * Get tree height
     */
    height(): number {
        return this.getHeight(this.root);
    }
    
    /**
     * Check if tree is balanced
     */
    isBalanced(node: AVLNode<T> | null = this.root): boolean {
        if (!node) return true;
        
        const balance = this.getBalanceFactor(node);
        if (Math.abs(balance) > 1) return false;
        
        return this.isBalanced(node.left) && this.isBalanced(node.right);
    }
    
    /**
     * Inorder traversal
     * Time Complexity: O(n)
     */
    inorder(node: AVLNode<T> | null = this.root, result: T[] = []): T[] {
        if (node) {
            this.inorder(node.left, result);
            result.push(node.data);
            this.inorder(node.right, result);
        }
        return result;
    }
    
    /**
     * Level order traversal
     */
    levelOrder(): T[] {
        const result: T[] = [];
        if (!this.root) return result;
        
        const queue: AVLNode<T>[] = [this.root];
        
        while (queue.length > 0) {
            const node = queue.shift()!;
            result.push(node.data);
            
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        
        return result;
    }
    
    /**
     * Print tree with balance factors
     */
    printWithBalance(): void {
        this.printWithBalanceHelper(this.root, "", true);
    }
    
    private printWithBalanceHelper(node: AVLNode<T> | null, prefix: string, isLeft: boolean): void {
        if (node) {
            console.log(`${prefix}${isLeft ? "├── " : "└── "}${node.data} (h=${node.height}, bf=${this.getBalanceFactor(node)})`);
            this.printWithBalanceHelper(node.left, prefix + (isLeft ? "│   " : "    "), true);
            this.printWithBalanceHelper(node.right, prefix + (isLeft ? "│   " : "    "), false);
        }
    }
}

// ==================== MAIN / DEMO ====================

function main(): void {
    console.log("=== AVL Tree Demo (TypeScript) ===\n");
    
    const avl = new AVLTree<number>();
    
    // Insert (causing rotations)
    console.log("--- Inserting values 10, 20, 30, 40, 50, 25 ---");
    [10, 20, 30, 40, 50, 25].forEach(val => {
        avl.insert(val);
        console.log(`After inserting ${val}:`);
        console.log(`  Inorder: [${avl.inorder().join(", ")}]`);
        console.log(`  Height: ${avl.height()}, Balanced: ${avl.isBalanced()}`);
    });
    
    // Show tree structure
    console.log("\n--- Tree Structure ---");
    avl.printWithBalance();
    
    // Search
    console.log("\n--- Search Operations ---");
    console.log("Search 30:", avl.search(30) ? "Found" : "Not found");
    console.log("Search 100:", avl.search(100) ? "Found" : "Not found");
    
    // Min/Max
    console.log("\n--- Min/Max ---");
    console.log("Min:", avl.findMin());
    console.log("Max:", avl.findMax());
    
    // Delete
    console.log("\n--- Delete Operations ---");
    [40, 30].forEach(val => {
        avl.delete(val);
        console.log(`After deleting ${val}:`);
        console.log(`  Inorder: [${avl.inorder().join(", ")}]`);
        console.log(`  Height: ${avl.height()}, Balanced: ${avl.isBalanced()}`);
    });
    
    console.log("\n--- Final Tree Structure ---");
    avl.printWithBalance();
    
    // Demonstrate rotation cases
    console.log("\n--- Rotation Cases Demo ---");
    
    // LL case
    const llTree = new AVLTree<number>();
    console.log("LL Rotation (inserting 30, 20, 10):");
    [30, 20, 10].forEach(v => llTree.insert(v));
    console.log(`  Inorder: [${llTree.inorder().join(", ")}]`);
    
    // RR case
    const rrTree = new AVLTree<number>();
    console.log("RR Rotation (inserting 10, 20, 30):");
    [10, 20, 30].forEach(v => rrTree.insert(v));
    console.log(`  Inorder: [${rrTree.inorder().join(", ")}]`);
    
    // LR case
    const lrTree = new AVLTree<number>();
    console.log("LR Rotation (inserting 30, 10, 20):");
    [30, 10, 20].forEach(v => lrTree.insert(v));
    console.log(`  Inorder: [${lrTree.inorder().join(", ")}]`);
    
    // RL case
    const rlTree = new AVLTree<number>();
    console.log("RL Rotation (inserting 10, 30, 20):");
    [10, 30, 20].forEach(v => rlTree.insert(v));
    console.log(`  Inorder: [${rlTree.inorder().join(", ")}]`);
}

// Export for use as module
export { AVLNode, AVLTree };

// Run demo
main();
