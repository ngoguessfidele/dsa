/**
 * Binary Tree Implementation in TypeScript
 * 
 * A tree data structure where each node has at most two children.
 */

// ==================== NODE CLASS ====================

/**
 * Node for Binary Tree
 */
class TreeNode<T> {
    data: T;
    left: TreeNode<T> | null;
    right: TreeNode<T> | null;
    
    constructor(data: T) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

// ==================== BINARY TREE CLASS ====================

/**
 * Binary Tree
 * 
 * Time Complexities:
 *   - Traversal: O(n)
 *   - Search: O(n)
 *   - Insert: O(n)
 *   - Height: O(n)
 * 
 * Space Complexity: O(n)
 * 
 * Strengths:
 *   - Hierarchical structure
 *   - Foundation for BST, heaps
 *   - Natural recursive structure
 * 
 * Weaknesses:
 *   - No ordering guarantee
 *   - Can become unbalanced
 */
class BinaryTree<T> {
    root: TreeNode<T> | null;
    
    constructor() {
        this.root = null;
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
    inorderRecursive(node: TreeNode<T> | null = this.root, result: T[] = []): T[] {
        if (node) {
            this.inorderRecursive(node.left, result);
            result.push(node.data);
            this.inorderRecursive(node.right, result);
        }
        return result;
    }
    
    /**
     * Inorder Traversal (Iterative)
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     * 
     * PSEUDOCODE:
     * INORDER_ITERATIVE(root):
     *   stack ← empty stack
     *   current ← root
     *   
     *   while current ≠ null OR stack not empty do
     *     while current ≠ null do
     *       stack.push(current)
     *       current ← current.left
     *     end while
     *     current ← stack.pop()
     *     visit(current)
     *     current ← current.right
     *   end while
     */
    inorderIterative(): T[] {
        const result: T[] = [];
        const stack: TreeNode<T>[] = [];
        let current = this.root;
        
        while (current || stack.length > 0) {
            while (current) {
                stack.push(current);
                current = current.left;
            }
            current = stack.pop()!;
            result.push(current.data);
            current = current.right;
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
    preorderRecursive(node: TreeNode<T> | null = this.root, result: T[] = []): T[] {
        if (node) {
            result.push(node.data);
            this.preorderRecursive(node.left, result);
            this.preorderRecursive(node.right, result);
        }
        return result;
    }
    
    /**
     * Preorder Traversal (Iterative)
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     * 
     * PSEUDOCODE:
     * PREORDER_ITERATIVE(root):
     *   if root = null then return
     *   stack ← [root]
     *   
     *   while stack not empty do
     *     node ← stack.pop()
     *     visit(node)
     *     if node.right ≠ null then stack.push(node.right)
     *     if node.left ≠ null then stack.push(node.left)
     *   end while
     */
    preorderIterative(): T[] {
        const result: T[] = [];
        if (!this.root) return result;
        
        const stack: TreeNode<T>[] = [this.root];
        
        while (stack.length > 0) {
            const node = stack.pop()!;
            result.push(node.data);
            
            if (node.right) stack.push(node.right);
            if (node.left) stack.push(node.left);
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
    postorderRecursive(node: TreeNode<T> | null = this.root, result: T[] = []): T[] {
        if (node) {
            this.postorderRecursive(node.left, result);
            this.postorderRecursive(node.right, result);
            result.push(node.data);
        }
        return result;
    }
    
    /**
     * Postorder Traversal (Iterative)
     * Time Complexity: O(n)
     * Space Complexity: O(h)
     * 
     * PSEUDOCODE:
     * POSTORDER_ITERATIVE(root):
     *   if root = null then return
     *   stack1 ← [root]
     *   stack2 ← []
     *   
     *   while stack1 not empty do
     *     node ← stack1.pop()
     *     stack2.push(node)
     *     if node.left ≠ null then stack1.push(node.left)
     *     if node.right ≠ null then stack1.push(node.right)
     *   end while
     *   
     *   while stack2 not empty do
     *     visit(stack2.pop())
     *   end while
     */
    postorderIterative(): T[] {
        const result: T[] = [];
        if (!this.root) return result;
        
        const stack1: TreeNode<T>[] = [this.root];
        const stack2: TreeNode<T>[] = [];
        
        while (stack1.length > 0) {
            const node = stack1.pop()!;
            stack2.push(node);
            
            if (node.left) stack1.push(node.left);
            if (node.right) stack1.push(node.right);
        }
        
        while (stack2.length > 0) {
            result.push(stack2.pop()!.data);
        }
        
        return result;
    }
    
    /**
     * Level Order Traversal (BFS)
     * Time Complexity: O(n)
     * Space Complexity: O(w) where w is max width
     * 
     * PSEUDOCODE:
     * LEVEL_ORDER(root):
     *   if root = null then return
     *   queue ← [root]
     *   
     *   while queue not empty do
     *     node ← queue.dequeue()
     *     visit(node)
     *     if node.left ≠ null then queue.enqueue(node.left)
     *     if node.right ≠ null then queue.enqueue(node.right)
     *   end while
     */
    levelOrder(): T[] {
        const result: T[] = [];
        if (!this.root) return result;
        
        const queue: TreeNode<T>[] = [this.root];
        
        while (queue.length > 0) {
            const node = queue.shift()!;
            result.push(node.data);
            
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        
        return result;
    }
    
    /**
     * Level Order by Level
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * LEVEL_ORDER_BY_LEVEL(root):
     *   if root = null then return
     *   queue ← [root]
     *   
     *   while queue not empty do
     *     levelSize ← queue.size
     *     level ← []
     *     for i ← 0 to levelSize - 1 do
     *       node ← queue.dequeue()
     *       level.append(node.data)
     *       if node.left ≠ null then queue.enqueue(node.left)
     *       if node.right ≠ null then queue.enqueue(node.right)
     *     end for
     *     result.append(level)
     *   end while
     */
    levelOrderByLevel(): T[][] {
        const result: T[][] = [];
        if (!this.root) return result;
        
        const queue: TreeNode<T>[] = [this.root];
        
        while (queue.length > 0) {
            const levelSize = queue.length;
            const level: T[] = [];
            
            for (let i = 0; i < levelSize; i++) {
                const node = queue.shift()!;
                level.push(node.data);
                
                if (node.left) queue.push(node.left);
                if (node.right) queue.push(node.right);
            }
            
            result.push(level);
        }
        
        return result;
    }
    
    // ==================== TREE PROPERTIES ====================
    
    /**
     * Get height of the tree
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * HEIGHT(node):
     *   if node = null then
     *     return -1
     *   end if
     *   return 1 + max(HEIGHT(node.left), HEIGHT(node.right))
     */
    height(node: TreeNode<T> | null = this.root): number {
        if (!node) return -1;
        return 1 + Math.max(this.height(node.left), this.height(node.right));
    }
    
    /**
     * Get size (number of nodes)
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * SIZE(node):
     *   if node = null then
     *     return 0
     *   end if
     *   return 1 + SIZE(node.left) + SIZE(node.right)
     */
    size(node: TreeNode<T> | null = this.root): number {
        if (!node) return 0;
        return 1 + this.size(node.left) + this.size(node.right);
    }
    
    /**
     * Count leaf nodes
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * COUNT_LEAVES(node):
     *   if node = null then
     *     return 0
     *   end if
     *   if node.left = null AND node.right = null then
     *     return 1
     *   end if
     *   return COUNT_LEAVES(node.left) + COUNT_LEAVES(node.right)
     */
    countLeaves(node: TreeNode<T> | null = this.root): number {
        if (!node) return 0;
        if (!node.left && !node.right) return 1;
        return this.countLeaves(node.left) + this.countLeaves(node.right);
    }
    
    /**
     * Check if tree is balanced
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * IS_BALANCED(node):
     *   if node = null then
     *     return true
     *   end if
     *   leftHeight ← HEIGHT(node.left)
     *   rightHeight ← HEIGHT(node.right)
     *   
     *   if |leftHeight - rightHeight| ≤ 1 AND
     *      IS_BALANCED(node.left) AND
     *      IS_BALANCED(node.right) then
     *     return true
     *   end if
     *   return false
     */
    isBalanced(node: TreeNode<T> | null = this.root): boolean {
        if (!node) return true;
        
        const leftHeight = this.height(node.left);
        const rightHeight = this.height(node.right);
        
        return Math.abs(leftHeight - rightHeight) <= 1 &&
               this.isBalanced(node.left) &&
               this.isBalanced(node.right);
    }
    
    /**
     * Check if tree is full (every node has 0 or 2 children)
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * IS_FULL(node):
     *   if node = null then
     *     return true
     *   end if
     *   if node.left = null AND node.right = null then
     *     return true
     *   end if
     *   if node.left ≠ null AND node.right ≠ null then
     *     return IS_FULL(node.left) AND IS_FULL(node.right)
     *   end if
     *   return false
     */
    isFull(node: TreeNode<T> | null = this.root): boolean {
        if (!node) return true;
        if (!node.left && !node.right) return true;
        if (node.left && node.right) {
            return this.isFull(node.left) && this.isFull(node.right);
        }
        return false;
    }
    
    /**
     * Check if tree is perfect
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * IS_PERFECT(node, depth, level):
     *   if node = null then
     *     return true
     *   end if
     *   if node.left = null AND node.right = null then
     *     return depth = level + 1
     *   end if
     *   if node.left = null OR node.right = null then
     *     return false
     *   end if
     *   return IS_PERFECT(node.left, depth, level + 1) AND
     *          IS_PERFECT(node.right, depth, level + 1)
     */
    isPerfect(node: TreeNode<T> | null = this.root, depth: number = this.height(), level: number = 0): boolean {
        if (!node) return true;
        if (!node.left && !node.right) {
            return depth === level;
        }
        if (!node.left || !node.right) {
            return false;
        }
        return this.isPerfect(node.left, depth, level + 1) &&
               this.isPerfect(node.right, depth, level + 1);
    }
    
    /**
     * Mirror the tree
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * MIRROR(node):
     *   if node = null then
     *     return
     *   end if
     *   swap node.left and node.right
     *   MIRROR(node.left)
     *   MIRROR(node.right)
     */
    mirror(node: TreeNode<T> | null = this.root): void {
        if (!node) return;
        
        [node.left, node.right] = [node.right, node.left];
        
        this.mirror(node.left);
        this.mirror(node.right);
    }
    
    /**
     * Get diameter (longest path between any two nodes)
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * DIAMETER(node):
     *   if node = null then
     *     return 0
     *   end if
     *   leftHeight ← HEIGHT(node.left)
     *   rightHeight ← HEIGHT(node.right)
     *   leftDiameter ← DIAMETER(node.left)
     *   rightDiameter ← DIAMETER(node.right)
     *   
     *   return max(leftHeight + rightHeight + 2, leftDiameter, rightDiameter)
     */
    diameter(node: TreeNode<T> | null = this.root): number {
        if (!node) return 0;
        
        const leftHeight = this.height(node.left);
        const rightHeight = this.height(node.right);
        const leftDiameter = this.diameter(node.left);
        const rightDiameter = this.diameter(node.right);
        
        return Math.max(leftHeight + rightHeight + 2, leftDiameter, rightDiameter);
    }
    
    /**
     * Find path from root to a node
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * FIND_PATH(node, target, path):
     *   if node = null then
     *     return false
     *   end if
     *   path.append(node.data)
     *   if node.data = target then
     *     return true
     *   end if
     *   if FIND_PATH(node.left, target, path) OR
     *      FIND_PATH(node.right, target, path) then
     *     return true
     *   end if
     *   path.removeLast()
     *   return false
     */
    findPath(target: T, node: TreeNode<T> | null = this.root, path: T[] = []): T[] | null {
        if (!node) return null;
        
        path.push(node.data);
        
        if (node.data === target) {
            return path;
        }
        
        const leftPath = this.findPath(target, node.left, [...path]);
        if (leftPath) return leftPath;
        
        const rightPath = this.findPath(target, node.right, [...path]);
        if (rightPath) return rightPath;
        
        return null;
    }
    
    /**
     * Check if two trees are identical
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * ARE_IDENTICAL(node1, node2):
     *   if node1 = null AND node2 = null then
     *     return true
     *   end if
     *   if node1 = null OR node2 = null then
     *     return false
     *   end if
     *   return node1.data = node2.data AND
     *          ARE_IDENTICAL(node1.left, node2.left) AND
     *          ARE_IDENTICAL(node1.right, node2.right)
     */
    areIdentical(node1: TreeNode<T> | null, node2: TreeNode<T> | null): boolean {
        if (!node1 && !node2) return true;
        if (!node1 || !node2) return false;
        
        return node1.data === node2.data &&
               this.areIdentical(node1.left, node2.left) &&
               this.areIdentical(node1.right, node2.right);
    }
}

// ==================== BUILD TREE FUNCTIONS ====================

/**
 * Build tree from array (level order)
 * 
 * PSEUDOCODE:
 * BUILD_FROM_ARRAY(arr):
 *   if arr is empty then return null
 *   root ← new Node(arr[0])
 *   queue ← [root]
 *   i ← 1
 *   
 *   while i < length(arr) do
 *     current ← queue.dequeue()
 *     if arr[i] ≠ null then
 *       current.left ← new Node(arr[i])
 *       queue.enqueue(current.left)
 *     end if
 *     i ← i + 1
 *     if i < length(arr) AND arr[i] ≠ null then
 *       current.right ← new Node(arr[i])
 *       queue.enqueue(current.right)
 *     end if
 *     i ← i + 1
 *   end while
 *   return root
 */
function buildTreeFromArray<T>(arr: (T | null)[]): TreeNode<T> | null {
    if (arr.length === 0 || arr[0] === null) return null;
    
    const root = new TreeNode(arr[0]);
    const queue: TreeNode<T>[] = [root];
    let i = 1;
    
    while (i < arr.length) {
        const current = queue.shift()!;
        
        if (i < arr.length && arr[i] !== null) {
            current.left = new TreeNode(arr[i]!);
            queue.push(current.left);
        }
        i++;
        
        if (i < arr.length && arr[i] !== null) {
            current.right = new TreeNode(arr[i]!);
            queue.push(current.right);
        }
        i++;
    }
    
    return root;
}

// ==================== MAIN / DEMO ====================

function main(): void {
    console.log("=== Binary Tree Demo (TypeScript) ===\n");
    
    const tree = new BinaryTree<number>();
    
    // Build tree:
    //        1
    //       / \
    //      2   3
    //     / \ / \
    //    4  5 6  7
    tree.root = buildTreeFromArray([1, 2, 3, 4, 5, 6, 7]);
    
    // Traversals
    console.log("--- Traversals ---");
    console.log("Inorder:", tree.inorderRecursive());
    console.log("Inorder (iterative):", tree.inorderIterative());
    console.log("Preorder:", tree.preorderRecursive());
    console.log("Preorder (iterative):", tree.preorderIterative());
    console.log("Postorder:", tree.postorderRecursive());
    console.log("Postorder (iterative):", tree.postorderIterative());
    console.log("Level Order:", tree.levelOrder());
    console.log("Level Order by Level:", tree.levelOrderByLevel());
    
    // Properties
    console.log("\n--- Tree Properties ---");
    console.log("Height:", tree.height());
    console.log("Size:", tree.size());
    console.log("Leaf count:", tree.countLeaves());
    console.log("Is Balanced:", tree.isBalanced());
    console.log("Is Full:", tree.isFull());
    console.log("Is Perfect:", tree.isPerfect());
    console.log("Diameter:", tree.diameter());
    
    // Find path
    console.log("\n--- Find Path ---");
    console.log("Path to 5:", tree.findPath(5));
    console.log("Path to 7:", tree.findPath(7));
    
    // Mirror
    console.log("\n--- Mirror ---");
    console.log("Before mirror (level order):", tree.levelOrder());
    tree.mirror();
    console.log("After mirror (level order):", tree.levelOrder());
    
    // Restore
    tree.mirror();
    
    // Check identical
    console.log("\n--- Check Identical ---");
    const tree2 = new BinaryTree<number>();
    tree2.root = buildTreeFromArray([1, 2, 3, 4, 5, 6, 7]);
    console.log("Trees are identical:", tree.areIdentical(tree.root, tree2.root));
}

// Export for use as module
export { TreeNode, BinaryTree, buildTreeFromArray };

// Run demo
main();
