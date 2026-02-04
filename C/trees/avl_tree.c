#include <stdio.h>
#include <stdlib.h>

/*
 * AVL Tree (Adelson-Velsky and Landis Tree)
 * A self-balancing Binary Search Tree where the heights of left and right
 * subtrees differ by at most 1 for every node.
 * 
 * Time Complexity:
 *   - Search: O(log n)
 *   - Insert: O(log n)
 *   - Delete: O(log n)
 * Space Complexity: O(n)
 * 
 * Strengths:
 *   - Guaranteed O(log n) operations (strictly balanced)
 *   - Faster lookups than Red-Black trees (more strictly balanced)
 *   - Good for lookup-intensive applications
 *   - Predictable performance
 * 
 * Weaknesses:
 *   - More rotations during insertion/deletion than Red-Black trees
 *   - Extra storage for height/balance factor
 *   - Slower insertions/deletions compared to Red-Black trees
 *   - More complex implementation than simple BST
 */

typedef struct AVLNode {
    int data;
    struct AVLNode *left;
    struct AVLNode *right;
    int height;
} AVLNode;

/*
 * PSEUDOCODE: Get Height - O(1)
 * ------------------------------
 * GET_HEIGHT(node):
 *   if node = NULL then return 0
 *   return node.height
 */
int getHeight(AVLNode *node) {
    if (node == NULL) return 0;
    return node->height;
}

// Get maximum of two integers
int max(int a, int b) {
    return (a > b) ? a : b;
}

/*
 * PSEUDOCODE: Get Balance Factor - O(1)
 * --------------------------------------
 * GET_BALANCE(node):
 *   if node = NULL then return 0
 *   return HEIGHT(node.left) - HEIGHT(node.right)
 */
int getBalance(AVLNode *node) {
    if (node == NULL) return 0;
    return getHeight(node->left) - getHeight(node->right);
}

/*
 * PSEUDOCODE: Create Node - O(1)
 * -------------------------------
 * CREATE_NODE(data):
 *   node ← allocate memory for AVLNode
 *   node.data ← data
 *   node.left ← NULL
 *   node.right ← NULL
 *   node.height ← 1
 *   return node
 */
AVLNode* createNode(int data) {
    AVLNode *node = (AVLNode *)malloc(sizeof(AVLNode));
    node->data = data;
    node->left = NULL;
    node->right = NULL;
    node->height = 1;
    return node;
}

/*
 * PSEUDOCODE: Right Rotation (LL Case) - O(1)
 * --------------------------------------------
 * RIGHT_ROTATE(y):
 *   x ← y.left
 *   T2 ← x.right
 *   x.right ← y           // Perform rotation
 *   y.left ← T2
 *   y.height ← MAX(HEIGHT(y.left), HEIGHT(y.right)) + 1
 *   x.height ← MAX(HEIGHT(x.left), HEIGHT(x.right)) + 1
 *   return x               // New root
 *
 * Visual:
 *       y                x
 *      / \              / \
 *     x   T3    ->    T1   y
 *    / \                  / \
 *   T1  T2              T2  T3
 */
AVLNode* rightRotate(AVLNode *y) {
    AVLNode *x = y->left;
    AVLNode *T2 = x->right;
    
    // Perform rotation
    x->right = y;
    y->left = T2;
    
    // Update heights
    y->height = max(getHeight(y->left), getHeight(y->right)) + 1;
    x->height = max(getHeight(x->left), getHeight(x->right)) + 1;
    
    return x;
}

/*
 * PSEUDOCODE: Left Rotation (RR Case) - O(1)
 * -------------------------------------------
 * LEFT_ROTATE(x):
 *   y ← x.right
 *   T2 ← y.left
 *   y.left ← x            // Perform rotation
 *   x.right ← T2
 *   x.height ← MAX(HEIGHT(x.left), HEIGHT(x.right)) + 1
 *   y.height ← MAX(HEIGHT(y.left), HEIGHT(y.right)) + 1
 *   return y               // New root
 *
 * Visual:
 *     x                  y
 *    / \                / \
 *   T1  y      ->      x   T3
 *      / \            / \
 *     T2  T3        T1  T2
 */
AVLNode* leftRotate(AVLNode *x) {
    AVLNode *y = x->right;
    AVLNode *T2 = y->left;
    
    // Perform rotation
    y->left = x;
    x->right = T2;
    
    // Update heights
    x->height = max(getHeight(x->left), getHeight(x->right)) + 1;
    y->height = max(getHeight(y->left), getHeight(y->right)) + 1;
    
    return y;
}

/*
 * PSEUDOCODE: AVL Insert - O(log n)
 * ----------------------------------
 * INSERT(node, data):
 *   // Step 1: Standard BST insertion
 *   if node = NULL then return CREATE_NODE(data)
 *   if data < node.data then
 *     node.left ← INSERT(node.left, data)
 *   else if data > node.data then
 *     node.right ← INSERT(node.right, data)
 *   else return node  // Duplicate
 *   
 *   // Step 2: Update height
 *   node.height ← 1 + MAX(HEIGHT(node.left), HEIGHT(node.right))
 *   
 *   // Step 3: Get balance factor and rebalance if needed
 *   balance ← GET_BALANCE(node)
 *   
 *   // Left Left Case
 *   if balance > 1 AND data < node.left.data then
 *     return RIGHT_ROTATE(node)
 *   // Right Right Case  
 *   if balance < -1 AND data > node.right.data then
 *     return LEFT_ROTATE(node)
 *   // Left Right Case
 *   if balance > 1 AND data > node.left.data then
 *     node.left ← LEFT_ROTATE(node.left)
 *     return RIGHT_ROTATE(node)
 *   // Right Left Case
 *   if balance < -1 AND data < node.right.data then
 *     node.right ← RIGHT_ROTATE(node.right)
 *     return LEFT_ROTATE(node)
 *   
 *   return node
 */
AVLNode* insert(AVLNode *node, int data) {
    // Standard BST insertion
    if (node == NULL) {
        return createNode(data);
    }
    
    if (data < node->data) {
        node->left = insert(node->left, data);
    } else if (data > node->data) {
        node->right = insert(node->right, data);
    } else {
        return node;  // Duplicates not allowed
    }
    
    // Update height
    node->height = 1 + max(getHeight(node->left), getHeight(node->right));
    
    // Get balance factor
    int balance = getBalance(node);
    
    // Left Left Case
    if (balance > 1 && data < node->left->data) {
        return rightRotate(node);
    }
    
    // Right Right Case
    if (balance < -1 && data > node->right->data) {
        return leftRotate(node);
    }
    
    // Left Right Case
    if (balance > 1 && data > node->left->data) {
        node->left = leftRotate(node->left);
        return rightRotate(node);
    }
    
    // Right Left Case
    if (balance < -1 && data < node->right->data) {
        node->right = rightRotate(node->right);
        return leftRotate(node);
    }
    
    return node;
}

/*
 * PSEUDOCODE: Find Minimum - O(log n)
 * ------------------------------------
 * FIND_MIN(node):
 *   current ← node
 *   while current.left ≠ NULL do
 *     current ← current.left
 *   end while
 *   return current
 */
AVLNode* findMin(AVLNode *node) {
    AVLNode *current = node;
    while (current->left != NULL) {
        current = current->left;
    }
    return current;
}

/*
 * PSEUDOCODE: AVL Delete - O(log n)
 * ----------------------------------
 * DELETE_NODE(root, data):
 *   if root = NULL then return root
 *   
 *   // Step 1: Standard BST deletion
 *   if data < root.data then
 *     root.left ← DELETE_NODE(root.left, data)
 *   else if data > root.data then
 *     root.right ← DELETE_NODE(root.right, data)
 *   else
 *     // Node with one or no child
 *     if root.left = NULL OR root.right = NULL then
 *       temp ← (root.left ? root.left : root.right)
 *       if temp = NULL then root ← NULL
 *       else *root ← *temp
 *       free(temp)
 *     else
 *       // Node with two children
 *       temp ← FIND_MIN(root.right)
 *       root.data ← temp.data
 *       root.right ← DELETE_NODE(root.right, temp.data)
 *     end if
 *   end if
 *   
 *   if root = NULL then return root
 *   
 *   // Step 2: Update height
 *   root.height ← 1 + MAX(HEIGHT(root.left), HEIGHT(root.right))
 *   
 *   // Step 3: Rebalance (4 cases like insert)
 *   balance ← GET_BALANCE(root)
 *   // LL, LR, RR, RL cases handled with rotations
 *   return root
 */
AVLNode* deleteNode(AVLNode *root, int data) {
    if (root == NULL) return root;
    
    // Standard BST deletion
    if (data < root->data) {
        root->left = deleteNode(root->left, data);
    } else if (data > root->data) {
        root->right = deleteNode(root->right, data);
    } else {
        // Node with one child or no child
        if (root->left == NULL || root->right == NULL) {
            AVLNode *temp = root->left ? root->left : root->right;
            
            if (temp == NULL) {
                temp = root;
                root = NULL;
            } else {
                *root = *temp;
            }
            free(temp);
        } else {
            // Node with two children
            AVLNode *temp = findMin(root->right);
            root->data = temp->data;
            root->right = deleteNode(root->right, temp->data);
        }
    }
    
    if (root == NULL) return root;
    
    // Update height
    root->height = 1 + max(getHeight(root->left), getHeight(root->right));
    
    // Get balance factor
    int balance = getBalance(root);
    
    // Left Left Case
    if (balance > 1 && getBalance(root->left) >= 0) {
        return rightRotate(root);
    }
    
    // Left Right Case
    if (balance > 1 && getBalance(root->left) < 0) {
        root->left = leftRotate(root->left);
        return rightRotate(root);
    }
    
    // Right Right Case
    if (balance < -1 && getBalance(root->right) <= 0) {
        return leftRotate(root);
    }
    
    // Right Left Case
    if (balance < -1 && getBalance(root->right) > 0) {
        root->right = rightRotate(root->right);
        return leftRotate(root);
    }
    
    return root;
}

/*
 * PSEUDOCODE: Search - O(log n)
 * ------------------------------
 * SEARCH(root, data):
 *   if root = NULL OR root.data = data then
 *     return root
 *   end if
 *   if data < root.data then
 *     return SEARCH(root.left, data)
 *   end if
 *   return SEARCH(root.right, data)
 */
AVLNode* search(AVLNode *root, int data) {
    if (root == NULL || root->data == data) {
        return root;
    }
    
    if (data < root->data) {
        return search(root->left, data);
    }
    return search(root->right, data);
}

/*
 * PSEUDOCODE: Inorder Traversal - O(n)
 * -------------------------------------
 * INORDER(root):
 *   if root ≠ NULL then
 *     INORDER(root.left)
 *     print root.data
 *     INORDER(root.right)
 *   end if
 */
void inorder(AVLNode *root) {
    if (root != NULL) {
        inorder(root->left);
        printf("%d ", root->data);
        inorder(root->right);
    }
}

/*
 * PSEUDOCODE: Preorder Traversal - O(n)
 * --------------------------------------
 * PREORDER(root):
 *   if root ≠ NULL then
 *     print root.data, root.height
 *     PREORDER(root.left)
 *     PREORDER(root.right)
 *   end if
 */
void preorder(AVLNode *root) {
    if (root != NULL) {
        printf("%d(h=%d) ", root->data, root->height);
        preorder(root->left);
        preorder(root->right);
    }
}

/*
 * PSEUDOCODE: Print Tree Structure - O(n)
 * ----------------------------------------
 * PRINT_TREE(root, space):
 *   if root = NULL then return
 *   space ← space + 5
 *   PRINT_TREE(root.right, space)
 *   print newline
 *   for i = 5 to space do print " "
 *   print root.data
 *   PRINT_TREE(root.left, space)
 */
void printTree(AVLNode *root, int space) {
    if (root == NULL) return;
    
    space += 5;
    
    printTree(root->right, space);
    
    printf("\n");
    for (int i = 5; i < space; i++) printf(" ");
    printf("%d\n", root->data);
    
    printTree(root->left, space);
}

/*
 * PSEUDOCODE: Free Tree Memory - O(n)
 * ------------------------------------
 * FREE_TREE(root):
 *   if root = NULL then return
 *   FREE_TREE(root.left)
 *   FREE_TREE(root.right)
 *   free(root)
 */
void freeTree(AVLNode *root) {
    if (root == NULL) return;
    freeTree(root->left);
    freeTree(root->right);
    free(root);
}

int main() {
    AVLNode *root = NULL;
    
    // Insert elements
    int values[] = {10, 20, 30, 40, 50, 25};
    int n = sizeof(values) / sizeof(values[0]);
    
    printf("Inserting: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", values[i]);
        root = insert(root, values[i]);
    }
    printf("\n\n");
    
    printf("AVL Tree Structure:\n");
    printTree(root, 0);
    
    printf("\nInorder (sorted): ");
    inorder(root);
    printf("\n");
    
    printf("Preorder (with heights): ");
    preorder(root);
    printf("\n");
    
    // Search
    int key = 25;
    printf("\nSearch %d: %s\n", key, search(root, key) ? "Found" : "Not Found");
    
    // Delete
    printf("\nDeleting 30...\n");
    root = deleteNode(root, 30);
    
    printf("After deletion:\n");
    printTree(root, 0);
    
    printf("\nInorder: ");
    inorder(root);
    printf("\n");
    
    freeTree(root);
    return 0;
}
