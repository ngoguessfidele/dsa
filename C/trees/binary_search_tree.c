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
 * PSEUDOCODE: Insert - O(h) where h is height
 * --------------------------------------------
 * INSERT(root, data):
 *   if root = NULL then
 *     return CREATE_NODE(data)
 *   end if
 *   if data < root.data then
 *     root.left ← INSERT(root.left, data)
 *   else if data > root.data then
 *     root.right ← INSERT(root.right, data)
 *   end if
 *   return root
 */
Node* insert(Node *root, int data) {
    if (root == NULL) {
        return createNode(data);
    }
    
    if (data < root->data) {
        root->left = insert(root->left, data);
    } else if (data > root->data) {
        root->right = insert(root->right, data);
    }
    
    return root;
}

/*
 * PSEUDOCODE: Search - O(h)
 * --------------------------
 * SEARCH(root, data):
 *   if root = NULL OR root.data = data then
 *     return root
 *   end if
 *   if data < root.data then
 *     return SEARCH(root.left, data)
 *   end if
 *   return SEARCH(root.right, data)
 */
Node* search(Node *root, int data) {
    if (root == NULL || root->data == data) {
        return root;
    }
    
    if (data < root->data) {
        return search(root->left, data);
    }
    return search(root->right, data);
}

/*
 * PSEUDOCODE: Find Minimum - O(h)
 * --------------------------------
 * FIND_MIN(root):
 *   if root = NULL then return NULL
 *   while root.left ≠ NULL do
 *     root ← root.left
 *   end while
 *   return root
 */
Node* findMin(Node *root) {
    if (root == NULL) return NULL;
    while (root->left != NULL) {
        root = root->left;
    }
    return root;
}

/*
 * PSEUDOCODE: Find Maximum - O(h)
 * --------------------------------
 * FIND_MAX(root):
 *   if root = NULL then return NULL
 *   while root.right ≠ NULL do
 *     root ← root.right
 *   end while
 *   return root
 */
Node* findMax(Node *root) {
    if (root == NULL) return NULL;
    while (root->right != NULL) {
        root = root->right;
    }
    return root;
}

/*
 * PSEUDOCODE: Delete Node - O(h)
 * -------------------------------
 * DELETE_NODE(root, data):
 *   if root = NULL then return root
 *   if data < root.data then
 *     root.left ← DELETE_NODE(root.left, data)
 *   else if data > root.data then
 *     root.right ← DELETE_NODE(root.right, data)
 *   else
 *     // Node with one or no child
 *     if root.left = NULL then
 *       temp ← root.right
 *       free(root)
 *       return temp
 *     else if root.right = NULL then
 *       temp ← root.left
 *       free(root)
 *       return temp
 *     end if
 *     // Node with two children: get inorder successor
 *     temp ← FIND_MIN(root.right)
 *     root.data ← temp.data
 *     root.right ← DELETE_NODE(root.right, temp.data)
 *   end if
 *   return root
 */
Node* deleteNode(Node *root, int data) {
    if (root == NULL) return root;
    
    if (data < root->data) {
        root->left = deleteNode(root->left, data);
    } else if (data > root->data) {
        root->right = deleteNode(root->right, data);
    } else {
        // Node with one child or no child
        if (root->left == NULL) {
            Node *temp = root->right;
            free(root);
            return temp;
        } else if (root->right == NULL) {
            Node *temp = root->left;
            free(root);
            return temp;
        }
        
        // Node with two children: Get inorder successor
        Node *temp = findMin(root->right);
        root->data = temp->data;
        root->right = deleteNode(root->right, temp->data);
    }
    return root;
}

/*
 * PSEUDOCODE: Inorder Traversal (Sorted Order) - O(n)
 * ----------------------------------------------------
 * INORDER(root):
 *   if root ≠ NULL then
 *     INORDER(root.left)
 *     print root.data
 *     INORDER(root.right)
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
 *     print root.data
 *     PREORDER(root.left)
 *     PREORDER(root.right)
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
 *     POSTORDER(root.left)
 *     POSTORDER(root.right)
 *     print root.data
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
 * PSEUDOCODE: Inorder Successor - O(h)
 * -------------------------------------
 * INORDER_SUCCESSOR(root, node):
 *   if node.right ≠ NULL then
 *     return FIND_MIN(node.right)
 *   end if
 *   successor ← NULL
 *   while root ≠ NULL do
 *     if node.data < root.data then
 *       successor ← root
 *       root ← root.left
 *     else if node.data > root.data then
 *       root ← root.right
 *     else
 *       break
 *     end if
 *   end while
 *   return successor
 */
Node* inorderSuccessor(Node *root, Node *node) {
    if (node->right != NULL) {
        return findMin(node->right);
    }
    
    Node *successor = NULL;
    while (root != NULL) {
        if (node->data < root->data) {
            successor = root;
            root = root->left;
        } else if (node->data > root->data) {
            root = root->right;
        } else {
            break;
        }
    }
    return successor;
}

/*
 * PSEUDOCODE: Inorder Predecessor - O(h)
 * ---------------------------------------
 * INORDER_PREDECESSOR(root, node):
 *   if node.left ≠ NULL then
 *     return FIND_MAX(node.left)
 *   end if
 *   predecessor ← NULL
 *   while root ≠ NULL do
 *     if node.data > root.data then
 *       predecessor ← root
 *       root ← root.right
 *     else if node.data < root.data then
 *       root ← root.left
 *     else
 *       break
 *     end if
 *   end while
 *   return predecessor
 */
Node* inorderPredecessor(Node *root, Node *node) {
    if (node->left != NULL) {
        return findMax(node->left);
    }
    
    Node *predecessor = NULL;
    while (root != NULL) {
        if (node->data > root->data) {
            predecessor = root;
            root = root->right;
        } else if (node->data < root->data) {
            root = root->left;
        } else {
            break;
        }
    }
    return predecessor;
}

/*
 * PSEUDOCODE: Validate BST - O(n)
 * --------------------------------
 * IS_BST_UTIL(root, min, max):
 *   if root = NULL then return TRUE
 *   if root.data ≤ min OR root.data ≥ max then
 *     return FALSE
 *   end if
 *   return IS_BST_UTIL(root.left, min, root.data) AND
 *          IS_BST_UTIL(root.right, root.data, max)
 */
int isBSTUtil(Node *root, int min, int max) {
    if (root == NULL) return 1;
    
    if (root->data <= min || root->data >= max) return 0;
    
    return isBSTUtil(root->left, min, root->data) &&
           isBSTUtil(root->right, root->data, max);
}

int isBST(Node *root) {
    return isBSTUtil(root, INT_MIN, INT_MAX);
}

/*
 * PSEUDOCODE: Kth Smallest Element - O(h + k)
 * --------------------------------------------
 * KTH_SMALLEST(root, k):
 *   if root = NULL then return -1
 *   left ← KTH_SMALLEST(root.left, k)
 *   if left ≠ -1 then return left
 *   k ← k - 1
 *   if k = 0 then return root.data
 *   return KTH_SMALLEST(root.right, k)
 */
int kthSmallest(Node *root, int *k) {
    if (root == NULL) return -1;
    
    int left = kthSmallest(root->left, k);
    if (left != -1) return left;
    
    (*k)--;
    if (*k == 0) return root->data;
    
    return kthSmallest(root->right, k);
}

/*
 * PSEUDOCODE: Lowest Common Ancestor - O(h)
 * ------------------------------------------
 * LCA(root, n1, n2):
 *   if root = NULL then return NULL
 *   if root.data > n1 AND root.data > n2 then
 *     return LCA(root.left, n1, n2)
 *   end if
 *   if root.data < n1 AND root.data < n2 then
 *     return LCA(root.right, n1, n2)
 *   end if
 *   return root  // This is the split point (LCA)
 */
Node* lca(Node *root, int n1, int n2) {
    if (root == NULL) return NULL;
    
    if (root->data > n1 && root->data > n2) {
        return lca(root->left, n1, n2);
    }
    if (root->data < n1 && root->data < n2) {
        return lca(root->right, n1, n2);
    }
    return root;
}

/*
 * PSEUDOCODE: Height of BST - O(n)
 * ---------------------------------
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
 * PSEUDOCODE: Free Tree Memory - O(n)
 * ------------------------------------
 * FREE_TREE(root):
 *   if root = NULL then return
 *   FREE_TREE(root.left)
 *   FREE_TREE(root.right)
 *   free(root)
 */
void freeTree(Node *root) {
    if (root == NULL) return;
    freeTree(root->left);
    freeTree(root->right);
    free(root);
}

int main() {
    Node *root = NULL;
    
    // Insert elements
    root = insert(root, 50);
    insert(root, 30);
    insert(root, 70);
    insert(root, 20);
    insert(root, 40);
    insert(root, 60);
    insert(root, 80);

    /*
           50
          /  \
         30   70
        / \   / \
       20 40 60 80
    */

    printf("Inorder (Sorted): ");
    inorder(root);
    printf("\n");

    printf("Preorder: ");
    preorder(root);
    printf("\n");

    printf("Postorder: ");
    postorder(root);
    printf("\n");

    printf("Height: %d\n", height(root));
    printf("Min: %d\n", findMin(root)->data);
    printf("Max: %d\n", findMax(root)->data);
    printf("Is Valid BST: %s\n", isBST(root) ? "Yes" : "No");

    int k = 3;
    printf("Kth (%d) Smallest: %d\n", k, kthSmallest(root, &k));

    Node *lcaNode = lca(root, 20, 40);
    printf("LCA of 20 and 40: %d\n", lcaNode->data);

    printf("Search 40: %s\n", search(root, 40) ? "Found" : "Not Found");
    printf("Search 100: %s\n", search(root, 100) ? "Found" : "Not Found");

    printf("\nDeleting 30...\n");
    root = deleteNode(root, 30);
    printf("Inorder after deletion: ");
    inorder(root);
    printf("\n");

    freeTree(root);
    return 0;
}
