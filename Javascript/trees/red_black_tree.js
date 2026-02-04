/**
 * Red-Black Tree Implementation in JavaScript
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

// ==================== NODE CLASS ====================

const Color = {
    RED: 'RED',
    BLACK: 'BLACK'
};

class RBNode {
    constructor(data) {
        this.data = data;
        this.color = Color.RED;  // New nodes are always red
        this.left = null;
        this.right = null;
        this.parent = null;
    }
}

// ==================== RED-BLACK TREE CLASS ====================

class RedBlackTree {
    constructor() {
        this.NIL = new RBNode(null);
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
    leftRotate(x) {
        const y = x.right;
        
        // Turn y's left subtree into x's right subtree
        x.right = y.left;
        if (y.left !== this.NIL) {
            y.left.parent = x;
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
    rightRotate(y) {
        const x = y.left;
        
        // Turn x's right subtree into y's left subtree
        y.left = x.right;
        if (x.right !== this.NIL) {
            x.right.parent = y;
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

    insertFixup(z) {
        while (z.parent !== null && z.parent.color === Color.RED) {
            if (z.parent === z.parent.parent.left) {
                const y = z.parent.parent.right;  // Uncle
                
                if (y.color === Color.RED) {
                    // Case 1: Uncle is red
                    z.parent.color = Color.BLACK;
                    y.color = Color.BLACK;
                    z.parent.parent.color = Color.RED;
                    z = z.parent.parent;
                } else {
                    if (z === z.parent.right) {
                        // Case 2: Uncle is black, z is right child
                        z = z.parent;
                        this.leftRotate(z);
                    }
                    // Case 3: Uncle is black, z is left child
                    z.parent.color = Color.BLACK;
                    z.parent.parent.color = Color.RED;
                    this.rightRotate(z.parent.parent);
                }
            } else {
                // Mirror cases
                const y = z.parent.parent.left;  // Uncle
                
                if (y.color === Color.RED) {
                    z.parent.color = Color.BLACK;
                    y.color = Color.BLACK;
                    z.parent.parent.color = Color.RED;
                    z = z.parent.parent;
                } else {
                    if (z === z.parent.left) {
                        z = z.parent;
                        this.rightRotate(z);
                    }
                    z.parent.color = Color.BLACK;
                    z.parent.parent.color = Color.RED;
                    this.leftRotate(z.parent.parent);
                }
            }
        }
        this.root.color = Color.BLACK;
    }

    insert(data) {
        const z = new RBNode(data);
        z.left = this.NIL;
        z.right = this.NIL;
        
        let y = null;
        let x = this.root;
        
        // Find the correct position
        while (x !== this.NIL) {
            y = x;
            if (z.data < x.data) {
                x = x.left;
            } else {
                x = x.right;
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

    transplant(u, v) {
        if (u.parent === null) {
            this.root = v;
        } else if (u === u.parent.left) {
            u.parent.left = v;
        } else {
            u.parent.right = v;
        }
        v.parent = u.parent;
    }

    minimum(node) {
        while (node.left !== this.NIL) {
            node = node.left;
        }
        return node;
    }

    maximum(node) {
        while (node.right !== this.NIL) {
            node = node.right;
        }
        return node;
    }

    deleteFixup(x) {
        while (x !== this.root && x.color === Color.BLACK) {
            if (x === x.parent.left) {
                let w = x.parent.right;  // Sibling
                
                if (w.color === Color.RED) {
                    // Case 1: Sibling is red
                    w.color = Color.BLACK;
                    x.parent.color = Color.RED;
                    this.leftRotate(x.parent);
                    w = x.parent.right;
                }
                
                if (w.left.color === Color.BLACK && w.right.color === Color.BLACK) {
                    // Case 2: Sibling's children are both black
                    w.color = Color.RED;
                    x = x.parent;
                } else {
                    if (w.right.color === Color.BLACK) {
                        // Case 3: Sibling's right child is black
                        w.left.color = Color.BLACK;
                        w.color = Color.RED;
                        this.rightRotate(w);
                        w = x.parent.right;
                    }
                    // Case 4: Sibling's right child is red
                    w.color = x.parent.color;
                    x.parent.color = Color.BLACK;
                    w.right.color = Color.BLACK;
                    this.leftRotate(x.parent);
                    x = this.root;
                }
            } else {
                // Mirror cases
                let w = x.parent.left;
                
                if (w.color === Color.RED) {
                    w.color = Color.BLACK;
                    x.parent.color = Color.RED;
                    this.rightRotate(x.parent);
                    w = x.parent.left;
                }
                
                if (w.right.color === Color.BLACK && w.left.color === Color.BLACK) {
                    w.color = Color.RED;
                    x = x.parent;
                } else {
                    if (w.left.color === Color.BLACK) {
                        w.right.color = Color.BLACK;
                        w.color = Color.RED;
                        this.leftRotate(w);
                        w = x.parent.left;
                    }
                    w.color = x.parent.color;
                    x.parent.color = Color.BLACK;
                    w.left.color = Color.BLACK;
                    this.rightRotate(x.parent);
                    x = this.root;
                }
            }
        }
        x.color = Color.BLACK;
    }

    delete(data) {
        let z = this.root;
        
        // Find the node to delete
        while (z !== this.NIL) {
            if (data === z.data) {
                break;
            } else if (data < z.data) {
                z = z.left;
            } else {
                z = z.right;
            }
        }
        
        if (z === this.NIL) {
            console.log(`Node ${data} not found in tree`);
            return;
        }
        
        let y = z;
        let x;
        let yOriginalColor = y.color;
        
        if (z.left === this.NIL) {
            x = z.right;
            this.transplant(z, z.right);
        } else if (z.right === this.NIL) {
            x = z.left;
            this.transplant(z, z.left);
        } else {
            y = this.minimum(z.right);
            yOriginalColor = y.color;
            x = y.right;
            
            if (y.parent === z) {
                x.parent = y;
            } else {
                this.transplant(y, y.right);
                y.right = z.right;
                y.right.parent = y;
            }
            
            this.transplant(z, y);
            y.left = z.left;
            y.left.parent = y;
            y.color = z.color;
        }
        
        if (yOriginalColor === Color.BLACK) {
            this.deleteFixup(x);
        }
    }

    // ==================== SEARCH ====================

    search(data) {
        let current = this.root;
        
        while (current !== this.NIL) {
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

    contains(data) {
        return this.search(data) !== null;
    }

    // ==================== TRAVERSALS ====================

    inorderHelper(node, result) {
        if (node !== this.NIL) {
            this.inorderHelper(node.left, result);
            result.push({ data: node.data, color: node.color });
            this.inorderHelper(node.right, result);
        }
    }

    inorder() {
        const result = [];
        this.inorderHelper(this.root, result);
        return result;
    }

    preorderHelper(node, result) {
        if (node !== this.NIL) {
            result.push({ data: node.data, color: node.color });
            this.preorderHelper(node.left, result);
            this.preorderHelper(node.right, result);
        }
    }

    preorder() {
        const result = [];
        this.preorderHelper(this.root, result);
        return result;
    }

    levelOrder() {
        if (this.root === this.NIL) return [];
        
        const result = [];
        const queue = [this.root];
        
        while (queue.length > 0) {
            const node = queue.shift();
            result.push({ data: node.data, color: node.color });
            
            if (node.left !== this.NIL) {
                queue.push(node.left);
            }
            if (node.right !== this.NIL) {
                queue.push(node.right);
            }
        }
        
        return result;
    }

    // ==================== TREE PROPERTIES ====================

    heightHelper(node) {
        if (node === this.NIL) return 0;
        return 1 + Math.max(this.heightHelper(node.left), this.heightHelper(node.right));
    }

    height() {
        return this.heightHelper(this.root);
    }

    blackHeightHelper(node) {
        if (node === this.NIL) return 1;
        
        const leftBH = this.blackHeightHelper(node.left);
        const rightBH = this.blackHeightHelper(node.right);
        
        if (leftBH !== rightBH) return -1;  // Invalid tree
        
        return leftBH + (node.color === Color.BLACK ? 1 : 0);
    }

    blackHeight() {
        return this.blackHeightHelper(this.root);
    }

    sizeHelper(node) {
        if (node === this.NIL) return 0;
        return 1 + this.sizeHelper(node.left) + this.sizeHelper(node.right);
    }

    size() {
        return this.sizeHelper(this.root);
    }

    isEmpty() {
        return this.root === this.NIL;
    }

    // ==================== VALIDATION ====================

    validateRBProperties(node, blackCount, pathBlackCount) {
        if (node === this.NIL) {
            if (pathBlackCount.value === -1) {
                pathBlackCount.value = blackCount + 1;
            }
            return blackCount + 1 === pathBlackCount.value;
        }
        
        // Property 4: Red node cannot have red children
        if (node.color === Color.RED) {
            if ((node.left !== this.NIL && node.left.color === Color.RED) ||
                (node.right !== this.NIL && node.right.color === Color.RED)) {
                return false;
            }
        }
        
        if (node.color === Color.BLACK) {
            blackCount++;
        }
        
        return this.validateRBProperties(node.left, blackCount, pathBlackCount) &&
               this.validateRBProperties(node.right, blackCount, pathBlackCount);
    }

    isValidRBTree() {
        if (this.root === this.NIL) return true;
        
        // Property 2: Root must be black
        if (this.root.color !== Color.BLACK) return false;
        
        const pathBlackCount = { value: -1 };
        return this.validateRBProperties(this.root, 0, pathBlackCount);
    }

    // ==================== PRINT TREE ====================

    printTreeHelper(node, prefix, isLeft) {
        if (node === this.NIL) return '';
        
        let result = '';
        result += this.printTreeHelper(node.right, prefix + (isLeft ? '│   ' : '    '), false);
        result += prefix + (isLeft ? '└── ' : '┌── ') + node.data + (node.color === Color.RED ? 'R' : 'B') + '\n';
        result += this.printTreeHelper(node.left, prefix + (isLeft ? '    ' : '│   '), true);
        
        return result;
    }

    printTree() {
        if (this.root === this.NIL) {
            console.log('Empty tree');
            return;
        }
        console.log(this.printTreeHelper(this.root, '', true));
    }

    toString() {
        return this.inorder().map(n => `${n.data}(${n.color[0]})`).join(' ');
    }
}

// ==================== DEMO ====================

function demo() {
    console.log('=== Red-Black Tree Implementation Demo ===\n');
    
    const tree = new RedBlackTree();
    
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
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { RedBlackTree, RBNode, Color };
}