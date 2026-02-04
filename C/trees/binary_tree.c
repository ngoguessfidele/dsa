#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *left;
    struct Node *right;
} Node;

/*
 * PSEUDOCODE: Create Node
 * -----------------------
 * CREATE_NODE(data):
 *   newNode ← allocate memory for Node
 *   newNode.data ← data
 *   newNode.left ← NULL
 *   newNode.right ← NULL
 *   return newNode
 */
Node* createNode(int data) {
    Node *newNode = (Node *)malloc(sizeof(Node));
    newNode->data = data;
    newNode->left = NULL;
    newNode->right = NULL;
    return newNode;
}

/*
 * PSEUDOCODE: Inorder Traversal - O(n)
 * -------------------------------------
 * INORDER(root):
 *   if root ≠ NULL then
 *     INORDER(root.left)       // Visit left subtree
 *     print root.data           // Visit root
 *     INORDER(root.right)      // Visit right subtree
 *   end if
 */
void inorder(Node *root) {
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
 *     print root.data           // Visit root
 *     PREORDER(root.left)      // Visit left subtree
 *     PREORDER(root.right)     // Visit right subtree
 *   end if
 */
void preorder(Node *root) {
    if (root != NULL) {
        printf("%d ", root->data);
        preorder(root->left);
        preorder(root->right);
    }
}

/*
 * PSEUDOCODE: Postorder Traversal - O(n)
 * ---------------------------------------
 * POSTORDER(root):
 *   if root ≠ NULL then
 *     POSTORDER(root.left)     // Visit left subtree
 *     POSTORDER(root.right)    // Visit right subtree
 *     print root.data           // Visit root
 *   end if
 */
void postorder(Node *root) {
    if (root != NULL) {
        postorder(root->left);
        postorder(root->right);
        printf("%d ", root->data);
    }
}

/*
 * PSEUDOCODE: Level Order Traversal (BFS) - O(n)
 * -----------------------------------------------
 * LEVEL_ORDER(root):
 *   if root = NULL then return
 *   queue ← empty queue
 *   ENQUEUE(queue, root)
 *   while queue is not empty do
 *     current ← DEQUEUE(queue)
 *     print current.data
 *     if current.left ≠ NULL then
 *       ENQUEUE(queue, current.left)
 *     end if
 *     if current.right ≠ NULL then
 *       ENQUEUE(queue, current.right)
 *     end if
 *   end while
 */
#define MAX_QUEUE_SIZE 100
void levelOrder(Node *root) {
    if (root == NULL) return;
    
    Node *queue[MAX_QUEUE_SIZE];
    int front = 0, rear = 0;
    
    queue[rear++] = root;
    
    while (front < rear) {
        Node *current = queue[front++];
        printf("%d ", current->data);
        
        if (current->left != NULL) {
            queue[rear++] = current->left;
        }
        if (current->right != NULL) {
            queue[rear++] = current->right;
        }
    }
}

/*
 * PSEUDOCODE: Height of Tree - O(n)
 * ----------------------------------
 * HEIGHT(root):
 *   if root = NULL then return -1
 *   leftHeight ← HEIGHT(root.left)
 *   rightHeight ← HEIGHT(root.right)
 *   return MAX(leftHeight, rightHeight) + 1
 */
int height(Node *root) {
    if (root == NULL) return -1;
    
    int leftHeight = height(root->left);
    int rightHeight = height(root->right);
    
    return (leftHeight > rightHeight ? leftHeight : rightHeight) + 1;
}

/*
 * PSEUDOCODE: Count Total Nodes - O(n)
 * -------------------------------------
 * COUNT_NODES(root):
 *   if root = NULL then return 0
 *   return 1 + COUNT_NODES(root.left) + COUNT_NODES(root.right)
 */
int countNodes(Node *root) {
    if (root == NULL) return 0;
    return 1 + countNodes(root->left) + countNodes(root->right);
}

/*
 * PSEUDOCODE: Count Leaf Nodes - O(n)
 * ------------------------------------
 * COUNT_LEAVES(root):
 *   if root = NULL then return 0
 *   if root.left = NULL AND root.right = NULL then
 *     return 1
 *   end if
 *   return COUNT_LEAVES(root.left) + COUNT_LEAVES(root.right)
 */
int countLeaves(Node *root) {
    if (root == NULL) return 0;
    if (root->left == NULL && root->right == NULL) return 1;
    return countLeaves(root->left) + countLeaves(root->right);
}

/*
 * PSEUDOCODE: Check if Tree is Balanced - O(n)
 * ---------------------------------------------
 * IS_BALANCED(root):
 *   if root = NULL then return TRUE
 *   leftHeight ← HEIGHT(root.left)
 *   rightHeight ← HEIGHT(root.right)
 *   if |leftHeight - rightHeight| ≤ 1 AND
 *      IS_BALANCED(root.left) AND
 *      IS_BALANCED(root.right) then
 *     return TRUE
 *   end if
 *   return FALSE
 */
int isBalanced(Node *root) {
    if (root == NULL) return 1;
    
    int leftHeight = height(root->left);
    int rightHeight = height(root->right);
    
    if (abs(leftHeight - rightHeight) <= 1 && 
        isBalanced(root->left) && 
        isBalanced(root->right)) {
        return 1;
    }
    return 0;
}

/*
 * PSEUDOCODE: Find Maximum Value - O(n)
 * --------------------------------------
 * FIND_MAX(root):
 *   if root = NULL then return INT_MIN
 *   rootVal ← root.data
 *   leftMax ← FIND_MAX(root.left)
 *   rightMax ← FIND_MAX(root.right)
 *   return MAX(rootVal, leftMax, rightMax)
 */
int findMax(Node *root) {
    if (root == NULL) return INT_MIN;
    
    int rootVal = root->data;
    int leftMax = findMax(root->left);
    int rightMax = findMax(root->right);
    
    if (leftMax > rootVal) rootVal = leftMax;
    if (rightMax > rootVal) rootVal = rightMax;
    
    return rootVal;
}

/*
 * PSEUDOCODE: Find Minimum Value - O(n)
 * --------------------------------------
 * FIND_MIN(root):
 *   if root = NULL then return INT_MAX
 *   rootVal ← root.data
 *   leftMin ← FIND_MIN(root.left)
 *   rightMin ← FIND_MIN(root.right)
 *   return MIN(rootVal, leftMin, rightMin)
 */
int findMin(Node *root) {
    if (root == NULL) return INT_MAX;
    
    int rootVal = root->data;
    int leftMin = findMin(root->left);
    int rightMin = findMin(root->right);
    
    if (leftMin < rootVal) rootVal = leftMin;
    if (rightMin < rootVal) rootVal = rightMin;
    
    return rootVal;
}

/*
 * PSEUDOCODE: Mirror/Invert Tree - O(n)
 * --------------------------------------
 * MIRROR(root):
 *   if root = NULL then return
 *   SWAP(root.left, root.right)    // Swap children
 *   MIRROR(root.left)              // Recurse left
 *   MIRROR(root.right)             // Recurse right
 */
void mirror(Node *root) {
    if (root == NULL) return;
    
    Node *temp = root->left;
    root->left = root->right;
    root->right = temp;
    
    mirror(root->left);
    mirror(root->right);
}

/*
 * PSEUDOCODE: Check if Two Trees are Identical - O(n)
 * ----------------------------------------------------
 * ARE_IDENTICAL(root1, root2):
 *   if root1 = NULL AND root2 = NULL then return TRUE
 *   if root1 = NULL OR root2 = NULL then return FALSE
 *   return (root1.data = root2.data) AND
 *          ARE_IDENTICAL(root1.left, root2.left) AND
 *          ARE_IDENTICAL(root1.right, root2.right)
 */
int areIdentical(Node *root1, Node *root2) {
    if (root1 == NULL && root2 == NULL) return 1;
    if (root1 == NULL || root2 == NULL) return 0;
    
    return (root1->data == root2->data) &&
           areIdentical(root1->left, root2->left) &&
           areIdentical(root1->right, root2->right);
}

/*
 * PSEUDOCODE: Free Tree Memory - O(n)
 * ------------------------------------
 * FREE_TREE(root):
 *   if root = NULL then return
 *   FREE_TREE(root.left)   // Free left subtree
 *   FREE_TREE(root.right)  // Free right subtree
 *   free(root)              // Free current node
 */
void freeTree(Node *root) {
    if (root == NULL) return;
    freeTree(root->left);
    freeTree(root->right);
    free(root);
}

int main() {
    /*
           1
          / \
         2   3
        / \   \
       4   5   6
    */
    Node *root = createNode(1);
    root->left = createNode(2);
    root->right = createNode(3);
    root->left->left = createNode(4);
    root->left->right = createNode(5);
    root->right->right = createNode(6);

    printf("Inorder Traversal: ");
    inorder(root);
    printf("\n");

    printf("Preorder Traversal: ");
    preorder(root);
    printf("\n");

    printf("Postorder Traversal: ");
    postorder(root);
    printf("\n");

    printf("Level Order Traversal: ");
    levelOrder(root);
    printf("\n");

    printf("Height: %d\n", height(root));
    printf("Total Nodes: %d\n", countNodes(root));
    printf("Leaf Nodes: %d\n", countLeaves(root));
    printf("Is Balanced: %s\n", isBalanced(root) ? "Yes" : "No");
    printf("Max Value: %d\n", findMax(root));
    printf("Min Value: %d\n", findMin(root));

    freeTree(root);
    return 0;
}
