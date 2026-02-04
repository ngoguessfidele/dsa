/**
 * Binary Search Tree Implementation in TypeScript
 * 
 * A binary tree with the BST property: left subtree < root < right subtree.
 */

// ==================== NODE CLASS ====================

class BSTNode<T> {
    data: T;
    left: BSTNode<T> | null;
    right: BSTNode<T> | null;
    
    constructor(data: T) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

// ==================== BINARY SEARCH TREE CLASS ====================

/**
 * Binary Search Tree
 * 
 * Time Complexities (average / worst):
 *   - Search: O(log n) / O(n)
 *   - Insert: O(log n) / O(n)
 *   - Delete: O(log n) / O(n)
 *   - Min/Max: O(log n) / O(n)
 * 
 * Space Complexity: O(n)
 * 
 * Strengths:
 *   - Ordered structure
 *   - Efficient search O(log n) average
 *   - Dynamic insertions/deletions
 * 
 * Weaknesses:
 *   - Can degrade to O(n) if unbalanced
 *   - No guarantee of balance
 */
class BinarySearchTree<T> {
    root: BSTNode<T> | null;
    
    constructor() {
        this.root = null;
    }
    
    /**
     * Insert a value
     * Time Complexity: O(log n) average, O(n) worst
     * 
     * PSEUDOCODE:
     * INSERT(root, data):
     *   if root = null then
     *     return new Node(data)
     *   end if
     *   if data < root.data then
     *     root.left ← INSERT(root.left, data)
     *   else if data > root.data then
     *     root.right ← INSERT(root.right, data)
     *   end if
     *   return root
     */
    insert(data: T): void {
        this.root = this.insertRecursive(this.root, data);
    }
    
    private insertRecursive(node: BSTNode<T> | null, data: T): BSTNode<T> {
        if (!node) {
            return new BSTNode(data);
        }
        
        if (data < node.data) {
            node.left = this.insertRecursive(node.left, data);
        } else if (data > node.data) {
            node.right = this.insertRecursive(node.right, data);
        }
        
        return node;
    }
    
    /**
     * Insert iteratively
     * Time Complexity: O(log n) average, O(n) worst
     * 
     * PSEUDOCODE:
     * INSERT_ITERATIVE(data):
     *   newNode ← new Node(data)
     *   if root = null then
     *     root ← newNode
     *     return
     *   end if
     *   
     *   current ← root
     *   while true do
     *     if data < current.data then
     *       if current.left = null then
     *         current.left ← newNode
     *         return
     *       end if
     *       current ← current.left
     *     else if data > current.data then
     *       if current.right = null then
     *         current.right ← newNode
     *         return
     *       end if
     *       current ← current.right
     *     else
     *       return // duplicate
     *     end if
     *   end while
     */
    insertIterative(data: T): void {
        const newNode = new BSTNode(data);
        
        if (!this.root) {
            this.root = newNode;
            return;
        }
        
        let current = this.root;
        
        while (true) {
            if (data < current.data) {
                if (!current.left) {
                    current.left = newNode;
                    return;
                }
                current = current.left;
            } else if (data > current.data) {
                if (!current.right) {
                    current.right = newNode;
                    return;
                }
                current = current.right;
            } else {
                return; // duplicate
            }
        }
    }
    
    /**
     * Search for a value
     * Time Complexity: O(log n) average, O(n) worst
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
    search(data: T): BSTNode<T> | null {
        return this.searchRecursive(this.root, data);
    }
    
    private searchRecursive(node: BSTNode<T> | null, data: T): BSTNode<T> | null {
        if (!node || node.data === data) {
            return node;
        }
        
        if (data < node.data) {
            return this.searchRecursive(node.left, data);
        }
        return this.searchRecursive(node.right, data);
    }
    
    /**
     * Search iteratively
     * Time Complexity: O(log n) average, O(n) worst
     * 
     * PSEUDOCODE:
     * SEARCH_ITERATIVE(data):
     *   current ← root
     *   while current ≠ null do
     *     if data = current.data then
     *       return current
     *     else if data < current.data then
     *       current ← current.left
     *     else
     *       current ← current.right
     *     end if
     *   end while
     *   return null
     */
    searchIterative(data: T): BSTNode<T> | null {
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
     * Time Complexity: O(log n) average, O(n) worst
     */
    contains(data: T): boolean {
        return this.search(data) !== null;
    }
    
    /**
     * Delete a value
     * Time Complexity: O(log n) average, O(n) worst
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
     *     // Node found
     *     if node.left = null then
     *       return node.right
     *     else if node.right = null then
     *       return node.left
     *     end if
     *     
     *     // Node with two children
     *     successor ← FIND_MIN(node.right)
     *     node.data ← successor.data
     *     node.right ← DELETE(node.right, successor.data)
     *   end if
     *   return node
     */
    delete(data: T): void {
        this.root = this.deleteRecursive(this.root, data);
    }
    
    private deleteRecursive(node: BSTNode<T> | null, data: T): BSTNode<T> | null {
        if (!node) return null;
        
        if (data < node.data) {
            node.left = this.deleteRecursive(node.left, data);
        } else if (data > node.data) {
            node.right = this.deleteRecursive(node.right, data);
        } else {
            // Node found
            if (!node.left) {
                return node.right;
            } else if (!node.right) {
                return node.left;
            }
            
            // Node with two children
            const successor = this.findMinNode(node.right);
            node.data = successor!.data;
            node.right = this.deleteRecursive(node.right, successor!.data);
        }
        
        return node;
    }
    
    /**
     * Find minimum value
     * Time Complexity: O(log n) average, O(n) worst
     * 
     * PSEUDOCODE:
     * FIND_MIN(node):
     *   current ← node
     *   while current.left ≠ null do
     *     current ← current.left
     *   end while
     *   return current.data
     */
    findMin(): T | null {
        const node = this.findMinNode(this.root);
        return node ? node.data : null;
    }
    
    private findMinNode(node: BSTNode<T> | null): BSTNode<T> | null {
        if (!node) return null;
        
        while (node.left) {
            node = node.left;
        }
        return node;
    }
    
    /**
     * Find maximum value
     * Time Complexity: O(log n) average, O(n) worst
     * 
     * PSEUDOCODE:
     * FIND_MAX(node):
     *   current ← node
     *   while current.right ≠ null do
     *     current ← current.right
     *   end while
     *   return current.data
     */
    findMax(): T | null {
        const node = this.findMaxNode(this.root);
        return node ? node.data : null;
    }
    
    private findMaxNode(node: BSTNode<T> | null): BSTNode<T> | null {
        if (!node) return null;
        
        while (node.right) {
            node = node.right;
        }
        return node;
    }
    
    /**
     * Find inorder successor
     * Time Complexity: O(h) where h is height
     * 
     * PSEUDOCODE:
     * INORDER_SUCCESSOR(node, data):
     *   successor ← null
     *   current ← root
     *   
     *   while current ≠ null do
     *     if data < current.data then
     *       successor ← current
     *       current ← current.left
     *     else if data > current.data then
     *       current ← current.right
     *     else
     *       if current.right ≠ null then
     *         return FIND_MIN(current.right)
     *       end if
     *       break
     *     end if
     *   end while
     *   
     *   return successor
     */
    inorderSuccessor(data: T): T | null {
        let successor: BSTNode<T> | null = null;
        let current = this.root;
        
        while (current) {
            if (data < current.data) {
                successor = current;
                current = current.left;
            } else if (data > current.data) {
                current = current.right;
            } else {
                if (current.right) {
                    return this.findMinNode(current.right)!.data;
                }
                break;
            }
        }
        
        return successor ? successor.data : null;
    }
    
    /**
     * Find inorder predecessor
     * Time Complexity: O(h) where h is height
     * 
     * PSEUDOCODE:
     * INORDER_PREDECESSOR(node, data):
     *   predecessor ← null
     *   current ← root
     *   
     *   while current ≠ null do
     *     if data > current.data then
     *       predecessor ← current
     *       current ← current.right
     *     else if data < current.data then
     *       current ← current.left
     *     else
     *       if current.left ≠ null then
     *         return FIND_MAX(current.left)
     *       end if
     *       break
     *     end if
     *   end while
     *   
     *   return predecessor
     */
    inorderPredecessor(data: T): T | null {
        let predecessor: BSTNode<T> | null = null;
        let current = this.root;
        
        while (current) {
            if (data > current.data) {
                predecessor = current;
                current = current.right;
            } else if (data < current.data) {
                current = current.left;
            } else {
                if (current.left) {
                    return this.findMaxNode(current.left)!.data;
                }
                break;
            }
        }
        
        return predecessor ? predecessor.data : null;
    }
    
    /**
     * Range search - find all values in [low, high]
     * Time Complexity: O(h + k) where k is number of results
     * 
     * PSEUDOCODE:
     * RANGE_SEARCH(node, low, high, result):
     *   if node = null then return
     *   
     *   if low < node.data then
     *     RANGE_SEARCH(node.left, low, high, result)
     *   end if
     *   if low ≤ node.data ≤ high then
     *     result.append(node.data)
     *   end if
     *   if high > node.data then
     *     RANGE_SEARCH(node.right, low, high, result)
     *   end if
     */
    rangeSearch(low: T, high: T): T[] {
        const result: T[] = [];
        this.rangeSearchHelper(this.root, low, high, result);
        return result;
    }
    
    private rangeSearchHelper(node: BSTNode<T> | null, low: T, high: T, result: T[]): void {
        if (!node) return;
        
        if (low < node.data) {
            this.rangeSearchHelper(node.left, low, high, result);
        }
        
        if (node.data >= low && node.data <= high) {
            result.push(node.data);
        }
        
        if (high > node.data) {
            this.rangeSearchHelper(node.right, low, high, result);
        }
    }
    
    /**
     * Find kth smallest element
     * Time Complexity: O(h + k)
     * 
     * PSEUDOCODE:
     * KTH_SMALLEST(root, k):
     *   stack ← []
     *   current ← root
     *   count ← 0
     *   
     *   while current ≠ null OR stack not empty do
     *     while current ≠ null do
     *       stack.push(current)
     *       current ← current.left
     *     end while
     *     current ← stack.pop()
     *     count ← count + 1
     *     if count = k then
     *       return current.data
     *     end if
     *     current ← current.right
     *   end while
     *   return null
     */
    kthSmallest(k: number): T | null {
        const stack: BSTNode<T>[] = [];
        let current = this.root;
        let count = 0;
        
        while (current || stack.length > 0) {
            while (current) {
                stack.push(current);
                current = current.left;
            }
            
            current = stack.pop()!;
            count++;
            
            if (count === k) {
                return current.data;
            }
            
            current = current.right;
        }
        
        return null;
    }
    
    /**
     * Find Lowest Common Ancestor
     * Time Complexity: O(h)
     * 
     * PSEUDOCODE:
     * LCA(node, n1, n2):
     *   if node = null then return null
     *   
     *   if n1 < node.data AND n2 < node.data then
     *     return LCA(node.left, n1, n2)
     *   end if
     *   if n1 > node.data AND n2 > node.data then
     *     return LCA(node.right, n1, n2)
     *   end if
     *   return node.data
     */
    lowestCommonAncestor(n1: T, n2: T): T | null {
        let current = this.root;
        
        while (current) {
            if (n1 < current.data && n2 < current.data) {
                current = current.left;
            } else if (n1 > current.data && n2 > current.data) {
                current = current.right;
            } else {
                return current.data;
            }
        }
        
        return null;
    }
    
    /**
     * Validate if tree is a valid BST
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * IS_VALID_BST(node, min, max):
     *   if node = null then return true
     *   if node.data ≤ min OR node.data ≥ max then
     *     return false
     *   end if
     *   return IS_VALID_BST(node.left, min, node.data) AND
     *          IS_VALID_BST(node.right, node.data, max)
     */
    isValidBST(node: BSTNode<T> | null = this.root, min?: T, max?: T): boolean {
        if (!node) return true;
        
        if ((min != null && node.data <= min) || (max != null && node.data >= max)) {
            return false;
        }
        
        return this.isValidBST(node.left, min, node.data) &&
               this.isValidBST(node.right, node.data, max);
    }
    
    /**
     * Get height of tree
     * Time Complexity: O(n)
     */
    height(node: BSTNode<T> | null = this.root): number {
        if (!node) return -1;
        return 1 + Math.max(this.height(node.left), this.height(node.right));
    }
    
    /**
     * Inorder traversal
     * Time Complexity: O(n)
     */
    inorder(node: BSTNode<T> | null = this.root, result: T[] = []): T[] {
        if (node) {
            this.inorder(node.left, result);
            result.push(node.data);
            this.inorder(node.right, result);
        }
        return result;
    }
    
    /**
     * Level order traversal
     * Time Complexity: O(n)
     */
    levelOrder(): T[] {
        const result: T[] = [];
        if (!this.root) return result;
        
        const queue: BSTNode<T>[] = [this.root];
        
        while (queue.length > 0) {
            const node = queue.shift()!;
            result.push(node.data);
            
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        
        return result;
    }
}

// ==================== MAIN / DEMO ====================

function main(): void {
    console.log("=== Binary Search Tree Demo (TypeScript) ===\n");
    
    const bst = new BinarySearchTree<number>();
    
    // Insert
    console.log("--- Insert Operations ---");
    [50, 30, 70, 20, 40, 60, 80].forEach(val => bst.insert(val));
    console.log("Inorder (should be sorted):", bst.inorder());
    console.log("Level Order:", bst.levelOrder());
    
    // Search
    console.log("\n--- Search Operations ---");
    console.log("Search 40:", bst.search(40) ? "Found" : "Not found");
    console.log("Search 100:", bst.search(100) ? "Found" : "Not found");
    console.log("Contains 60:", bst.contains(60));
    
    // Min/Max
    console.log("\n--- Min/Max ---");
    console.log("Min:", bst.findMin());
    console.log("Max:", bst.findMax());
    
    // Successor/Predecessor
    console.log("\n--- Successor/Predecessor ---");
    console.log("Successor of 50:", bst.inorderSuccessor(50));
    console.log("Predecessor of 50:", bst.inorderPredecessor(50));
    
    // Range search
    console.log("\n--- Range Search ---");
    console.log("Values in [25, 65]:", bst.rangeSearch(25, 65));
    
    // Kth smallest
    console.log("\n--- Kth Smallest ---");
    console.log("3rd smallest:", bst.kthSmallest(3));
    console.log("5th smallest:", bst.kthSmallest(5));
    
    // LCA
    console.log("\n--- Lowest Common Ancestor ---");
    console.log("LCA of 20 and 40:", bst.lowestCommonAncestor(20, 40));
    console.log("LCA of 20 and 80:", bst.lowestCommonAncestor(20, 80));
    
    // Validate BST
    console.log("\n--- Validate BST ---");
    console.log("Is valid BST:", bst.isValidBST());
    
    // Delete
    console.log("\n--- Delete Operations ---");
    bst.delete(30);
    console.log("After deleting 30:", bst.inorder());
    bst.delete(50);
    console.log("After deleting 50:", bst.inorder());
    
    // Height
    console.log("\n--- Tree Height ---");
    console.log("Height:", bst.height());
}

// Export for use as module
export { BSTNode, BinarySearchTree };

// Run demo
main();
