/**
 * Red-Black Tree Implementation in TypeScript
 * 
 * A Red-Black Tree is a self-balancing binary search tree with the following properties:
 * 1. Every node is either red or black
 * 2. The root is always black
 * 3. All leaves (NIL) are black
 * 4. If a node is red, both its children are black
 * 5. Every path from a node to its descendant NIL nodes has the same number of black nodes
 * 
 * Time Complexity:
 * - Search: O(log n)
 * - Insert: O(log n)
 * - Delete: O(log n)
 * 
 * Space Complexity: O(n)
 */

// ==================== TYPES ====================

enum Color {
    RED = 'RED',
    BLACK = 'BLACK'
}

interface NodeInfo<T> {
    data: T;
    color: Color;
}

// ==================== NODE CLASS ====================

class RBNode<T> {
    data: T;
    color: Color;
    left: RBNode<T> | null;
    right: RBNode<T> | null;
    parent: RBNode<T> | null;

    constructor(data: T) {
        this.data = data;
        this.color = Color.RED;  // New nodes are always red
        this.left = null;
        this.right = null;
        this.parent = null;
    }
}

// ==================== RED-BLACK TREE CLASS ====================

class RedBlackTree<T> {
    private NIL: RBNode<T>;
    root: RBNode<T>;

    constructor() {
        this.NIL = new RBNode<T>(null as unknown as T);
        this.NIL.color = Color.BLACK;
        this.NIL.left = null;
        this.NIL.right = null;
        this.root = this.NIL;
    }

    // ==================== ROTATIONS ====================

    /**
     * Left Rotation:
     *     x                y
     *    / \              / \
     *   a   y    ->      x   c
     *      / \          / \
     *     b   c        a   b
     */
    private leftRotate(x: RBNode<T>): void {
        const y = x.right!;
        
        // Turn y's left subtree into x's right subtree
        x.right = y.left;
        if (y.left !== this.NIL) {
            y.left!.parent = x;
        }
        
        // Link x's parent to y
        y.parent = x.parent;
        if (x.parent === null) {
            this.root = y;
        } else if (x === x.parent.left) {
            x.parent.left = y;
        } else {
            x.parent.right = y;
        }
        
        // Put x on y's left
        y.left = x;
        x.parent = y;
    }

    /**
     * Right Rotation:
     *       y            x
     *      / \          / \
     *     x   c   ->   a   y
     *    / \              / \
     *   a   b            b   c
     */
    private rightRotate(y: RBNode<T>): void {
        const x = y.left!;
        
        // Turn x's right subtree into y's left subtree
        y.left = x.right;
        if (x.right !== this.NIL) {
            x.right!.parent = y;
        }
        
        // Link y's parent to x
        x.parent = y.parent;
        if (y.parent === null) {
            this.root = x;
        } else if (y === y.parent.left) {
            y.parent.left = x;
        } else {
            y.parent.right = x;
        }
        
        // Put y on x's right
        x.right = y;
        y.parent = x;
    }

    // ==================== INSERT ====================

    private insertFixup(z: RBNode<T>): void {
        while (z.parent !== null && z.parent.color === Color.RED) {
            if (z.parent === z.parent.parent!.left) {
                const y = z.parent.parent!.right!;  // Uncle
                
                if (y.color === Color.RED) {
                    // Case 1: Uncle is red
                    z.parent.color = Color.BLACK;
                    y.color = Color.BLACK;
                    z.parent.parent!.color = Color.RED;
                    z = z.parent.parent!;
                } else {
                    if (z === z.parent.right) {
                        // Case 2: Uncle is black, z is right child
                        z = z.parent;
                        this.leftRotate(z);
                    }
                    // Case 3: Uncle is black, z is left child
                    z.parent!.color = Color.BLACK;
                    z.parent!.parent!.color = Color.RED;
                    this.rightRotate(z.parent!.parent!);
                }
            } else {
                // Mirror cases
                const y = z.parent.parent!.left!;  // Uncle
                
                if (y.color === Color.RED) {
                    z.parent.color = Color.BLACK;
                    y.color = Color.BLACK;
                    z.parent.parent!.color = Color.RED;
                    z = z.parent.parent!;
                } else {
                    if (z === z.parent.left) {
                        z = z.parent;
                        this.rightRotate(z);
                    }
                    z.parent!.color = Color.BLACK;
                    z.parent!.parent!.color = Color.RED;
                    this.leftRotate(z.parent!.parent!);
                }
            }
        }
        this.root.color = Color.BLACK;
    }

    insert(data: T): void {
        const z = new RBNode<T>(data);
        z.left = this.NIL;
        z.right = this.NIL;
        
        let y: RBNode<T> | null = null;
        let x: RBNode<T> = this.root;
        
        // Find the correct position
        while (x !== this.NIL) {
            y = x;
            if (z.data < x.data) {
                x = x.left!;
            } else {
                x = x.right!;
            }
        }
        
        z.parent = y;
        if (y === null) {
            this.root = z;
        } else if (z.data < y.data) {
            y.left = z;
        } else {
            y.right = z;
        }
        
        // Fix Red-Black properties
        this.insertFixup(z);
    }

    // ==================== DELETE ====================

    private transplant(u: RBNode<T>, v: RBNode<T>): void {
        if (u.parent === null) {
            this.root = v;
        } else if (u === u.parent.left) {
            u.parent.left = v;
        } else {
            u.parent.right = v;
        }
        v.parent = u.parent;
    }

    minimum(node: RBNode<T>): RBNode<T> {
        while (node.left !== this.NIL) {
            node = node.left!;
        }
        return node;
    }

    maximum(node: RBNode<T>): RBNode<T> {
        while (node.right !== this.NIL) {
            node = node.right!;
        }
        return node;
    }

    private deleteFixup(x: RBNode<T>): void {
        while (x !== this.root && x.color === Color.BLACK) {
            if (x === x.parent!.left) {
                let w = x.parent!.right!;  // Sibling
                
                if (w.color === Color.RED) {
                    // Case 1: Sibling is red
                    w.color = Color.BLACK;
                    x.parent!.color = Color.RED;
                    this.leftRotate(x.parent!);
                    w = x.parent!.right!;
                }
                
                if (w.left!.color === Color.BLACK && w.right!.color === Color.BLACK) {
                    // Case 2: Sibling's children are both black
                    w.color = Color.RED;
                    x = x.parent!;
                } else {
                    if (w.right!.color === Color.BLACK) {
                        // Case 3: Sibling's right child is black
                        w.left!.color = Color.BLACK;
                        w.color = Color.RED;
                        this.rightRotate(w);
                        w = x.parent!.right!;
                    }
                    // Case 4: Sibling's right child is red
                    w.color = x.parent!.color;
                    x.parent!.color = Color.BLACK;
                    w.right!.color = Color.BLACK;
                    this.leftRotate(x.parent!);
                    x = this.root;
                }
            } else {
                // Mirror cases
                let w = x.parent!.left!;
                
                if (w.color === Color.RED) {
                    w.color = Color.BLACK;
                    x.parent!.color = Color.RED;
                    this.rightRotate(x.parent!);
                    w = x.parent!.left!;
                }
                
                if (w.right!.color === Color.BLACK && w.left!.color === Color.BLACK) {
                    w.color = Color.RED;
                    x = x.parent!;
                } else {
                    if (w.left!.color === Color.BLACK) {
                        w.right!.color = Color.BLACK;
                        w.color = Color.RED;
                        this.leftRotate(w);
                        w = x.parent!.left!;
                    }
                    w.color = x.parent!.color;
                    x.parent!.color = Color.BLACK;
                    w.left!.color = Color.BLACK;
                    this.rightRotate(x.parent!);
                    x = this.root;
                }
            }
        }
        x.color = Color.BLACK;
    }

    delete(data: T): void {
        let z: RBNode<T> = this.root;
        
        // Find the node to delete
        while (z !== this.NIL) {
            if (data === z.data) {
                break;
            } else if (data < z.data) {
                z = z.left!;
            } else {
                z = z.right!;
            }
        }
        
        if (z === this.NIL) {
            console.log(`Node ${data} not found in tree`);
            return;
        }
        
        let y: RBNode<T> = z;
        let x: RBNode<T>;
        let yOriginalColor: Color = y.color;
        
        if (z.left === this.NIL) {
            x = z.right!;
            this.transplant(z, z.right!);
        } else if (z.right === this.NIL) {
            x = z.left!;
            this.transplant(z, z.left!);
        } else {
            y = this.minimum(z.right!);
            yOriginalColor = y.color;
            x = y.right!;
            
            if (y.parent === z) {
                x.parent = y;
            } else {
                this.transplant(y, y.right!);
                y.right = z.right;
                y.right!.parent = y;
            }
            
            this.transplant(z, y);
            y.left = z.left;
            y.left!.parent = y;
            y.color = z.color;
        }
        
        if (yOriginalColor === Color.BLACK) {
            this.deleteFixup(x);
        }
    }

    // ==================== SEARCH ====================

    search(data: T): RBNode<T> | null {
        let current: RBNode<T> = this.root;
        
        while (current !== this.NIL) {
            if (data === current.data) {
                return current;
            } else if (data < current.data) {
                current = current.left!;
            } else {
                current = current.right!;
            }
        }
        
        return null;
    }

    contains(data: T): boolean {
        return this.search(data) !== null;
    }

    // ==================== TRAVERSALS ====================

    private inorderHelper(node: RBNode<T>, result: NodeInfo<T>[]): void {
        if (node !== this.NIL) {
            this.inorderHelper(node.left!, result);
            result.push({ data: node.data, color: node.color });
            this.inorderHelper(node.right!, result);
        }
    }

    inorder(): NodeInfo<T>[] {
        const result: NodeInfo<T>[] = [];
        this.inorderHelper(this.root, result);
        return result;
    }

    private preorderHelper(node: RBNode<T>, result: NodeInfo<T>[]): void {
        if (node !== this.NIL) {
            result.push({ data: node.data, color: node.color });
            this.preorderHelper(node.left!, result);
            this.preorderHelper(node.right!, result);
        }
    }

    preorder(): NodeInfo<T>[] {
        const result: NodeInfo<T>[] = [];
        this.preorderHelper(this.root, result);
        return result;
    }

    levelOrder(): NodeInfo<T>[] {
        if (this.root === this.NIL) return [];
        
        const result: NodeInfo<T>[] = [];
        const queue: RBNode<T>[] = [this.root];
        
        while (queue.length > 0) {
            const node = queue.shift()!;
            result.push({ data: node.data, color: node.color });
            
            if (node.left !== this.NIL) {
                queue.push(node.left!);
            }
            if (node.right !== this.NIL) {
                queue.push(node.right!);
            }
        }
        
        return result;
    }

    // ==================== TREE PROPERTIES ====================

    private heightHelper(node: RBNode<T>): number {
        if (node === this.NIL) return 0;
        return 1 + Math.max(this.heightHelper(node.left!), this.heightHelper(node.right!));
    }

    height(): number {
        return this.heightHelper(this.root);
    }

    private blackHeightHelper(node: RBNode<T>): number {
        if (node === this.NIL) return 1;
        
        const leftBH = this.blackHeightHelper(node.left!);
        const rightBH = this.blackHeightHelper(node.right!);
        
        if (leftBH !== rightBH) return -1;  // Invalid tree
        
        return leftBH + (node.color === Color.BLACK ? 1 : 0);
    }

    blackHeight(): number {
        return this.blackHeightHelper(this.root);
    }

    private sizeHelper(node: RBNode<T>): number {
        if (node === this.NIL) return 0;
        return 1 + this.sizeHelper(node.left!) + this.sizeHelper(node.right!);
    }

    size(): number {
        return this.sizeHelper(this.root);
    }

    isEmpty(): boolean {
        return this.root === this.NIL;
    }

    // ==================== VALIDATION ====================

    private validateRBProperties(
        node: RBNode<T>, 
        blackCount: number, 
        pathBlackCount: { value: number }
    ): boolean {
        if (node === this.NIL) {
            if (pathBlackCount.value === -1) {
                pathBlackCount.value = blackCount + 1;
            }
            return blackCount + 1 === pathBlackCount.value;
        }
        
        // Property 4: Red node cannot have red children
        if (node.color === Color.RED) {
            if ((node.left !== this.NIL && node.left!.color === Color.RED) ||
                (node.right !== this.NIL && node.right!.color === Color.RED)) {
                return false;
            }
        }
        
        if (node.color === Color.BLACK) {
            blackCount++;
        }
        
        return this.validateRBProperties(node.left!, blackCount, pathBlackCount) &&
               this.validateRBProperties(node.right!, blackCount, pathBlackCount);
    }

    isValidRBTree(): boolean {
        if (this.root === this.NIL) return true;
        
        // Property 2: Root must be black
        if (this.root.color !== Color.BLACK) return false;
        
        const pathBlackCount = { value: -1 };
        return this.validateRBProperties(this.root, 0, pathBlackCount);
    }

    // ==================== PRINT TREE ====================

    private printTreeHelper(node: RBNode<T>, prefix: string, isLeft: boolean): string {
        if (node === this.NIL) return '';
        
        let result = '';
        result += this.printTreeHelper(node.right!, prefix + (isLeft ? '│   ' : '    '), false);
        result += prefix + (isLeft ? '└── ' : '┌── ') + node.data + (node.color === Color.RED ? 'R' : 'B') + '\n';
        result += this.printTreeHelper(node.left!, prefix + (isLeft ? '    ' : '│   '), true);
        
        return result;
    }

    printTree(): void {
        if (this.root === this.NIL) {
            console.log('Empty tree');
            return;
        }
        console.log(this.printTreeHelper(this.root, '', true));
    }

    toString(): string {
        return this.inorder().map(n => `${n.data}(${n.color[0]})`).join(' ');
    }
}

// ==================== DEMO ====================

function demo(): void {
    console.log('=== Red-Black Tree Implementation Demo ===\n');
    
    const tree = new RedBlackTree<number>();
    
    // Insert elements
    const elements = [7, 3, 18, 10, 22, 8, 11, 26, 2, 6, 13];
    
    console.log('Inserting elements:', elements.join(', '));
    elements.forEach(e => tree.insert(e));
    
    // Display tree
    console.log('\nTree structure:');
    tree.printTree();
    
    // Traversals
    console.log('Inorder traversal:', tree.toString());
    console.log('Preorder traversal:', tree.preorder().map(n => `${n.data}(${n.color[0]})`).join(' '));
    console.log('Level-order traversal:', tree.levelOrder().map(n => `${n.data}(${n.color[0]})`).join(' '));
    
    // Properties
    console.log('\nTree properties:');
    console.log('  Height:', tree.height());
    console.log('  Size:', tree.size());
    console.log('  Black height:', tree.blackHeight());
    console.log('  Is valid RB tree:', tree.isValidRBTree());
    
    // Search
    console.log('\nSearching:');
    [10, 15, 22].forEach(val => {
        console.log(`  Contains ${val}:`, tree.contains(val));
    });
    
    // Delete
    console.log('\nDeleting 18:');
    tree.delete(18);
    console.log('Inorder after deletion:', tree.toString());
    console.log('Is valid RB tree:', tree.isValidRBTree());
    
    console.log('\nDeleting 3:');
    tree.delete(3);
    console.log('Inorder after deletion:', tree.toString());
    console.log('Is valid RB tree:', tree.isValidRBTree());
    
    console.log('\nFinal tree structure:');
    tree.printTree();
}

// Run demo
demo();

// Export for module usage
export { RedBlackTree, RBNode, Color, NodeInfo };