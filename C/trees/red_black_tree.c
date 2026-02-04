/*
Red-Black Tree Implementation in C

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
*/

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

// ==================== NODE STRUCTURE ====================

typedef enum { RED, BLACK } Color;

typedef struct RBNode {
    int data;
    Color color;
    struct RBNode *left;
    struct RBNode *right;
    struct RBNode *parent;
} RBNode;

typedef struct {
    RBNode *root;
    RBNode *NIL;  // Sentinel node
} RBTree;

// ==================== HELPER FUNCTIONS ====================

RBNode* createNode(RBTree *tree, int data) {
    RBNode *node = (RBNode*)malloc(sizeof(RBNode));
    node->data = data;
    node->color = RED;  // New nodes are always red
    node->left = tree->NIL;
    node->right = tree->NIL;
    node->parent = NULL;
    return node;
}

RBTree* createTree() {
    RBTree *tree = (RBTree*)malloc(sizeof(RBTree));
    
    // Create NIL sentinel node
    tree->NIL = (RBNode*)malloc(sizeof(RBNode));
    tree->NIL->color = BLACK;
    tree->NIL->left = NULL;
    tree->NIL->right = NULL;
    tree->NIL->parent = NULL;
    tree->NIL->data = 0;
    
    tree->root = tree->NIL;
    return tree;
}

// ==================== ROTATIONS ====================

/*
Left Rotation:
    x                y
   / \              / \
  a   y    ->      x   c
     / \          / \
    b   c        a   b
*/
void leftRotate(RBTree *tree, RBNode *x) {
    RBNode *y = x->right;
    
    // Turn y's left subtree into x's right subtree
    x->right = y->left;
    if (y->left != tree->NIL) {
        y->left->parent = x;
    }
    
    // Link x's parent to y
    y->parent = x->parent;
    if (x->parent == NULL) {
        tree->root = y;
    } else if (x == x->parent->left) {
        x->parent->left = y;
    } else {
        x->parent->right = y;
    }
    
    // Put x on y's left
    y->left = x;
    x->parent = y;
}

/*
Right Rotation:
      y            x
     / \          / \
    x   c   ->   a   y
   / \              / \
  a   b            b   c
*/
void rightRotate(RBTree *tree, RBNode *y) {
    RBNode *x = y->left;
    
    // Turn x's right subtree into y's left subtree
    y->left = x->right;
    if (x->right != tree->NIL) {
        x->right->parent = y;
    }
    
    // Link y's parent to x
    x->parent = y->parent;
    if (y->parent == NULL) {
        tree->root = x;
    } else if (y == y->parent->left) {
        y->parent->left = x;
    } else {
        y->parent->right = x;
    }
    
    // Put y on x's right
    x->right = y;
    y->parent = x;
}

// ==================== INSERT ====================

void insertFixup(RBTree *tree, RBNode *z) {
    while (z->parent != NULL && z->parent->color == RED) {
        if (z->parent == z->parent->parent->left) {
            RBNode *y = z->parent->parent->right;  // Uncle
            
            if (y->color == RED) {
                // Case 1: Uncle is red
                z->parent->color = BLACK;
                y->color = BLACK;
                z->parent->parent->color = RED;
                z = z->parent->parent;
            } else {
                if (z == z->parent->right) {
                    // Case 2: Uncle is black, z is right child
                    z = z->parent;
                    leftRotate(tree, z);
                }
                // Case 3: Uncle is black, z is left child
                z->parent->color = BLACK;
                z->parent->parent->color = RED;
                rightRotate(tree, z->parent->parent);
            }
        } else {
            // Mirror cases
            RBNode *y = z->parent->parent->left;  // Uncle
            
            if (y->color == RED) {
                // Case 1: Uncle is red
                z->parent->color = BLACK;
                y->color = BLACK;
                z->parent->parent->color = RED;
                z = z->parent->parent;
            } else {
                if (z == z->parent->left) {
                    // Case 2: Uncle is black, z is left child
                    z = z->parent;
                    rightRotate(tree, z);
                }
                // Case 3: Uncle is black, z is right child
                z->parent->color = BLACK;
                z->parent->parent->color = RED;
                leftRotate(tree, z->parent->parent);
            }
        }
    }
    tree->root->color = BLACK;
}

void insert(RBTree *tree, int data) {
    RBNode *z = createNode(tree, data);
    RBNode *y = NULL;
    RBNode *x = tree->root;
    
    // Find the correct position
    while (x != tree->NIL) {
        y = x;
        if (z->data < x->data) {
            x = x->left;
        } else {
            x = x->right;
        }
    }
    
    z->parent = y;
    if (y == NULL) {
        tree->root = z;
    } else if (z->data < y->data) {
        y->left = z;
    } else {
        y->right = z;
    }
    
    // Fix Red-Black properties
    insertFixup(tree, z);
}

// ==================== DELETE ====================

void transplant(RBTree *tree, RBNode *u, RBNode *v) {
    if (u->parent == NULL) {
        tree->root = v;
    } else if (u == u->parent->left) {
        u->parent->left = v;
    } else {
        u->parent->right = v;
    }
    v->parent = u->parent;
}

RBNode* minimum(RBTree *tree, RBNode *node) {
    while (node->left != tree->NIL) {
        node = node->left;
    }
    return node;
}

RBNode* maximum(RBTree *tree, RBNode *node) {
    while (node->right != tree->NIL) {
        node = node->right;
    }
    return node;
}

void deleteFixup(RBTree *tree, RBNode *x) {
    while (x != tree->root && x->color == BLACK) {
        if (x == x->parent->left) {
            RBNode *w = x->parent->right;  // Sibling
            
            if (w->color == RED) {
                // Case 1: Sibling is red
                w->color = BLACK;
                x->parent->color = RED;
                leftRotate(tree, x->parent);
                w = x->parent->right;
            }
            
            if (w->left->color == BLACK && w->right->color == BLACK) {
                // Case 2: Sibling's children are both black
                w->color = RED;
                x = x->parent;
            } else {
                if (w->right->color == BLACK) {
                    // Case 3: Sibling's right child is black
                    w->left->color = BLACK;
                    w->color = RED;
                    rightRotate(tree, w);
                    w = x->parent->right;
                }
                // Case 4: Sibling's right child is red
                w->color = x->parent->color;
                x->parent->color = BLACK;
                w->right->color = BLACK;
                leftRotate(tree, x->parent);
                x = tree->root;
            }
        } else {
            // Mirror cases
            RBNode *w = x->parent->left;
            
            if (w->color == RED) {
                w->color = BLACK;
                x->parent->color = RED;
                rightRotate(tree, x->parent);
                w = x->parent->left;
            }
            
            if (w->right->color == BLACK && w->left->color == BLACK) {
                w->color = RED;
                x = x->parent;
            } else {
                if (w->left->color == BLACK) {
                    w->right->color = BLACK;
                    w->color = RED;
                    leftRotate(tree, w);
                    w = x->parent->left;
                }
                w->color = x->parent->color;
                x->parent->color = BLACK;
                w->left->color = BLACK;
                rightRotate(tree, x->parent);
                x = tree->root;
            }
        }
    }
    x->color = BLACK;
}

void deleteNode(RBTree *tree, int data) {
    RBNode *z = tree->root;
    
    // Find the node to delete
    while (z != tree->NIL) {
        if (data == z->data) {
            break;
        } else if (data < z->data) {
            z = z->left;
        } else {
            z = z->right;
        }
    }
    
    if (z == tree->NIL) {
        printf("Node %d not found in tree\n", data);
        return;
    }
    
    RBNode *y = z;
    RBNode *x;
    Color y_original_color = y->color;
    
    if (z->left == tree->NIL) {
        x = z->right;
        transplant(tree, z, z->right);
    } else if (z->right == tree->NIL) {
        x = z->left;
        transplant(tree, z, z->left);
    } else {
        y = minimum(tree, z->right);
        y_original_color = y->color;
        x = y->right;
        
        if (y->parent == z) {
            x->parent = y;
        } else {
            transplant(tree, y, y->right);
            y->right = z->right;
            y->right->parent = y;
        }
        
        transplant(tree, z, y);
        y->left = z->left;
        y->left->parent = y;
        y->color = z->color;
    }
    
    free(z);
    
    if (y_original_color == BLACK) {
        deleteFixup(tree, x);
    }
}

// ==================== SEARCH ====================

RBNode* search(RBTree *tree, int data) {
    RBNode *current = tree->root;
    
    while (current != tree->NIL) {
        if (data == current->data) {
            return current;
        } else if (data < current->data) {
            current = current->left;
        } else {
            current = current->right;
        }
    }
    
    return NULL;
}

bool contains(RBTree *tree, int data) {
    return search(tree, data) != NULL;
}

// ==================== TRAVERSALS ====================

void inorderHelper(RBTree *tree, RBNode *node) {
    if (node != tree->NIL) {
        inorderHelper(tree, node->left);
        printf("%d(%s) ", node->data, node->color == RED ? "R" : "B");
        inorderHelper(tree, node->right);
    }
}

void inorder(RBTree *tree) {
    inorderHelper(tree, tree->root);
    printf("\n");
}

void preorderHelper(RBTree *tree, RBNode *node) {
    if (node != tree->NIL) {
        printf("%d(%s) ", node->data, node->color == RED ? "R" : "B");
        preorderHelper(tree, node->left);
        preorderHelper(tree, node->right);
    }
}

void preorder(RBTree *tree) {
    preorderHelper(tree, tree->root);
    printf("\n");
}

void levelOrder(RBTree *tree) {
    if (tree->root == tree->NIL) return;
    
    RBNode **queue = (RBNode**)malloc(1000 * sizeof(RBNode*));
    int front = 0, rear = 0;
    
    queue[rear++] = tree->root;
    
    while (front < rear) {
        RBNode *node = queue[front++];
        printf("%d(%s) ", node->data, node->color == RED ? "R" : "B");
        
        if (node->left != tree->NIL) {
            queue[rear++] = node->left;
        }
        if (node->right != tree->NIL) {
            queue[rear++] = node->right;
        }
    }
    
    free(queue);
    printf("\n");
}

// ==================== TREE PROPERTIES ====================

int heightHelper(RBTree *tree, RBNode *node) {
    if (node == tree->NIL) return 0;
    
    int left_height = heightHelper(tree, node->left);
    int right_height = heightHelper(tree, node->right);
    
    return 1 + (left_height > right_height ? left_height : right_height);
}

int height(RBTree *tree) {
    return heightHelper(tree, tree->root);
}

int blackHeight(RBTree *tree, RBNode *node) {
    if (node == tree->NIL) return 1;
    
    int left_bh = blackHeight(tree, node->left);
    int right_bh = blackHeight(tree, node->right);
    
    if (left_bh != right_bh) return -1;  // Invalid tree
    
    return left_bh + (node->color == BLACK ? 1 : 0);
}

int countNodes(RBTree *tree, RBNode *node) {
    if (node == tree->NIL) return 0;
    return 1 + countNodes(tree, node->left) + countNodes(tree, node->right);
}

int size(RBTree *tree) {
    return countNodes(tree, tree->root);
}

// ==================== VALIDATION ====================

bool validateRBProperties(RBTree *tree, RBNode *node, int black_count, int *path_black_count) {
    if (node == tree->NIL) {
        if (*path_black_count == -1) {
            *path_black_count = black_count + 1;  // Count NIL as black
        }
        return black_count + 1 == *path_black_count;
    }
    
    // Property 4: Red node cannot have red children
    if (node->color == RED) {
        if ((node->left != tree->NIL && node->left->color == RED) ||
            (node->right != tree->NIL && node->right->color == RED)) {
            return false;
        }
    }
    
    if (node->color == BLACK) {
        black_count++;
    }
    
    return validateRBProperties(tree, node->left, black_count, path_black_count) &&
           validateRBProperties(tree, node->right, black_count, path_black_count);
}

bool isValidRBTree(RBTree *tree) {
    if (tree->root == tree->NIL) return true;
    
    // Property 2: Root must be black
    if (tree->root->color != BLACK) return false;
    
    int path_black_count = -1;
    return validateRBProperties(tree, tree->root, 0, &path_black_count);
}

// ==================== PRINT TREE ====================

void printTreeHelper(RBTree *tree, RBNode *node, int space, int height) {
    if (node == tree->NIL) return;
    
    space += height;
    
    printTreeHelper(tree, node->right, space, height);
    
    printf("\n");
    for (int i = height; i < space; i++) {
        printf(" ");
    }
    printf("%d%s\n", node->data, node->color == RED ? "R" : "B");
    
    printTreeHelper(tree, node->left, space, height);
}

void printTree(RBTree *tree) {
    printTreeHelper(tree, tree->root, 0, 5);
}

// ==================== CLEANUP ====================

void freeTreeHelper(RBTree *tree, RBNode *node) {
    if (node != tree->NIL) {
        freeTreeHelper(tree, node->left);
        freeTreeHelper(tree, node->right);
        free(node);
    }
}

void freeTree(RBTree *tree) {
    freeTreeHelper(tree, tree->root);
    free(tree->NIL);
    free(tree);
}

// ==================== MAIN / DEMO ====================

int main() {
    printf("=== Red-Black Tree Implementation Demo ===\n\n");
    
    RBTree *tree = createTree();
    
    // Insert elements
    int elements[] = {7, 3, 18, 10, 22, 8, 11, 26, 2, 6, 13};
    int n = sizeof(elements) / sizeof(elements[0]);
    
    printf("Inserting elements: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", elements[i]);
        insert(tree, elements[i]);
    }
    printf("\n\n");
    
    // Display tree
    printf("Tree structure:\n");
    printTree(tree);
    
    // Traversals
    printf("\nInorder traversal: ");
    inorder(tree);
    
    printf("Preorder traversal: ");
    preorder(tree);
    
    printf("Level-order traversal: ");
    levelOrder(tree);
    
    // Properties
    printf("\nTree properties:\n");
    printf("  Height: %d\n", height(tree));
    printf("  Size: %d\n", size(tree));
    printf("  Black height: %d\n", blackHeight(tree, tree->root));
    printf("  Is valid RB tree: %s\n", isValidRBTree(tree) ? "Yes" : "No");
    
    // Search
    printf("\nSearching:\n");
    int search_vals[] = {10, 15, 22};
    for (int i = 0; i < 3; i++) {
        printf("  Contains %d: %s\n", search_vals[i], 
               contains(tree, search_vals[i]) ? "Yes" : "No");
    }
    
    // Delete
    printf("\nDeleting 18:\n");
    deleteNode(tree, 18);
    printf("Inorder after deletion: ");
    inorder(tree);
    printf("Is valid RB tree: %s\n", isValidRBTree(tree) ? "Yes" : "No");
    
    printf("\nDeleting 3:\n");
    deleteNode(tree, 3);
    printf("Inorder after deletion: ");
    inorder(tree);
    printf("Is valid RB tree: %s\n", isValidRBTree(tree) ? "Yes" : "No");
    
    printf("\nFinal tree structure:\n");
    printTree(tree);
    
    // Cleanup
    freeTree(tree);
    
    return 0;
}