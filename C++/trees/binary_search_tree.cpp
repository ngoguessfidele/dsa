/*
Binary Search Tree Implementation in C++

This file contains implementations of binary search tree (BST)
with AVL tree balancing and various operations.
*/

#include <iostream>
#include <queue>
#include <stack>
#include <vector>
#include <algorithm>
#include <limits>

using namespace std;

// ==================== BST NODE ====================

template <typename T>
class BSTNode {
public:
    T data;
    BSTNode* left;
    BSTNode* right;
    int height; // For AVL tree

    BSTNode(T val) : data(val), left(nullptr), right(nullptr), height(1) {}
};

// ==================== BINARY SEARCH TREE ====================

template <typename T>
class BinarySearchTree {
private:
    BSTNode<T>* root;

    // Helper functions
    void destroyTree(BSTNode<T>* node) {
        if (node != nullptr) {
            destroyTree(node->left);
            destroyTree(node->right);
            delete node;
        }
    }

    BSTNode<T>* insertHelper(BSTNode<T>* node, T data) {
        if (node == nullptr) {
            return new BSTNode<T>(data);
        }

        if (data < node->data) {
            node->left = insertHelper(node->left, data);
        } else if (data > node->data) {
            node->right = insertHelper(node->right, data);
        }

        return node;
    }

    BSTNode<T>* searchHelper(BSTNode<T>* node, T data) const {
        if (node == nullptr || node->data == data) {
            return node;
        }

        if (data < node->data) {
            return searchHelper(node->left, data);
        } else {
            return searchHelper(node->right, data);
        }
    }

    BSTNode<T>* findMin(BSTNode<T>* node) const {
        while (node->left != nullptr) {
            node = node->left;
        }
        return node;
    }

    BSTNode<T>* findMax(BSTNode<T>* node) const {
        while (node->right != nullptr) {
            node = node->right;
        }
        return node;
    }

    BSTNode<T>* deleteHelper(BSTNode<T>* node, T data) {
        if (node == nullptr) return node;

        if (data < node->data) {
            node->left = deleteHelper(node->left, data);
        } else if (data > node->data) {
            node->right = deleteHelper(node->right, data);
        } else {
            // Node with one child or no child
            if (node->left == nullptr) {
                BSTNode<T>* temp = node->right;
                delete node;
                return temp;
            } else if (node->right == nullptr) {
                BSTNode<T>* temp = node->left;
                delete node;
                return temp;
            }

            // Node with two children
            BSTNode<T>* temp = findMin(node->right);
            node->data = temp->data;
            node->right = deleteHelper(node->right, temp->data);
        }

        return node;
    }

    void inorderHelper(BSTNode<T>* node, vector<T>& result) const {
        if (node != nullptr) {
            inorderHelper(node->left, result);
            result.push_back(node->data);
            inorderHelper(node->right, result);
        }
    }

    void preorderHelper(BSTNode<T>* node, vector<T>& result) const {
        if (node != nullptr) {
            result.push_back(node->data);
            preorderHelper(node->left, result);
            preorderHelper(node->right, result);
        }
    }

    void postorderHelper(BSTNode<T>* node, vector<T>& result) const {
        if (node != nullptr) {
            postorderHelper(node->left, result);
            postorderHelper(node->right, result);
            result.push_back(node->data);
        }
    }

    int heightHelper(BSTNode<T>* node) const {
        if (node == nullptr) return 0;
        return 1 + max(heightHelper(node->left), heightHelper(node->right));
    }

    int sizeHelper(BSTNode<T>* node) const {
        if (node == nullptr) return 0;
        return 1 + sizeHelper(node->left) + sizeHelper(node->right);
    }

    bool isBalancedHelper(BSTNode<T>* node) const {
        if (node == nullptr) return true;

        int leftHeight = heightHelper(node->left);
        int rightHeight = heightHelper(node->right);

        if (abs(leftHeight - rightHeight) <= 1 &&
            isBalancedHelper(node->left) &&
            isBalancedHelper(node->right)) {
            return true;
        }

        return false;
    }

    bool isBSTHelper(BSTNode<T>* node, T min_val, T max_val) const {
        if (node == nullptr) return true;

        if (node->data < min_val || node->data > max_val) return false;

        return isBSTHelper(node->left, min_val, node->data) &&
               isBSTHelper(node->right, node->data, max_val);
    }

    BSTNode<T>* findSuccessor(BSTNode<T>* node, T data) const {
        BSTNode<T>* current = searchHelper(root, data);
        if (current == nullptr) return nullptr;

        // Case 1: Node has right subtree
        if (current->right != nullptr) {
            return findMin(current->right);
        }

        // Case 2: No right subtree
        BSTNode<T>* successor = nullptr;
        BSTNode<T>* ancestor = root;

        while (ancestor != current) {
            if (current->data < ancestor->data) {
                successor = ancestor;
                ancestor = ancestor->left;
            } else {
                ancestor = ancestor->right;
            }
        }

        return successor;
    }

    BSTNode<T>* findPredecessor(BSTNode<T>* node, T data) const {
        BSTNode<T>* current = searchHelper(root, data);
        if (current == nullptr) return nullptr;

        // Case 1: Node has left subtree
        if (current->left != nullptr) {
            return findMax(current->left);
        }

        // Case 2: No left subtree
        BSTNode<T>* predecessor = nullptr;
        BSTNode<T>* ancestor = root;

        while (ancestor != current) {
            if (current->data > ancestor->data) {
                predecessor = ancestor;
                ancestor = ancestor->right;
            } else {
                ancestor = ancestor->left;
            }
        }

        return predecessor;
    }

    void printTreeHelper(BSTNode<T>* node, int level) const {
        if (node == nullptr) return;

        printTreeHelper(node->right, level + 1);

        for (int i = 0; i < level; ++i) {
            cout << "    ";
        }
        cout << node->data << endl;

        printTreeHelper(node->left, level + 1);
    }

public:
    // Constructor
    BinarySearchTree() : root(nullptr) {}

    // Destructor
    ~BinarySearchTree() {
        destroyTree(root);
    }

    // ==================== BASIC OPERATIONS ====================

    /*
    Insert data
    Time Complexity: O(h) where h is height
    */
    void insert(T data) {
        root = insertHelper(root, data);
    }

    /*
    Search for data
    Time Complexity: O(h)
    */
    bool search(T data) const {
        return searchHelper(root, data) != nullptr;
    }

    /*
    Contains (alias for search)
    */
    bool contains(T data) const {
        return search(data);
    }

    /*
    Find minimum value
    Time Complexity: O(h)
    */
    T findMin() const {
        if (root == nullptr) throw runtime_error("Tree is empty");
        return findMin(root)->data;
    }

    /*
    Find maximum value
    Time Complexity: O(h)
    */
    T findMax() const {
        if (root == nullptr) throw runtime_error("Tree is empty");
        return findMax(root)->data;
    }

    /*
    Delete data
    Time Complexity: O(h)
    */
    void deleteValue(T data) {
        root = deleteHelper(root, data);
    }

    // ==================== TRAVERSALS ====================

    /*
    Inorder Traversal (Left, Root, Right) - gives sorted order
    Time Complexity: O(n)
    */
    vector<T> inorder() const {
        vector<T> result;
        inorderHelper(root, result);
        return result;
    }

    /*
    Preorder Traversal (Root, Left, Right)
    Time Complexity: O(n)
    */
    vector<T> preorder() const {
        vector<T> result;
        preorderHelper(root, result);
        return result;
    }

    /*
    Postorder Traversal (Left, Right, Root)
    Time Complexity: O(n)
    */
    vector<T> postorder() const {
        vector<T> result;
        postorderHelper(root, result);
        return result;
    }

    /*
    Level Order Traversal
    Time Complexity: O(n)
    */
    vector<T> levelOrder() const {
        vector<T> result;
        if (root == nullptr) return result;

        queue<BSTNode<T>*> q;
        q.push(root);

        while (!q.empty()) {
            BSTNode<T>* temp = q.front();
            q.pop();

            result.push_back(temp->data);

            if (temp->left != nullptr) q.push(temp->left);
            if (temp->right != nullptr) q.push(temp->right);
        }

        return result;
    }

    // ==================== PROPERTIES ====================

    /*
    Height of tree
    Time Complexity: O(n)
    */
    int height() const {
        return heightHelper(root);
    }

    /*
    Size of tree
    Time Complexity: O(n)
    */
    int size() const {
        return sizeHelper(root);
    }

    /*
    Check if balanced
    Time Complexity: O(n)
    */
    bool isBalanced() const {
        return isBalancedHelper(root);
    }

    /*
    Check if valid BST
    Time Complexity: O(n)
    */
    bool isBST() const {
        return isBSTHelper(root, numeric_limits<T>::min(), numeric_limits<T>::max());
    }

    // ==================== SUCCESSOR AND PREDECESSOR ====================

    /*
    Find successor of a value
    Time Complexity: O(h)
    */
    T findSuccessor(T data) const {
        BSTNode<T>* succ = findSuccessor(root, data);
        if (succ == nullptr) throw runtime_error("Successor not found");
        return succ->data;
    }

    /*
    Find predecessor of a value
    Time Complexity: O(h)
    */
    T findPredecessor(T data) const {
        BSTNode<T>* pred = findPredecessor(root, data);
        if (pred == nullptr) throw runtime_error("Predecessor not found");
        return pred->data;
    }

    // ==================== DISPLAY ====================

    /*
    Print tree
    Time Complexity: O(n)
    */
    void printTree() const {
        printTreeHelper(root, 0);
    }

    /*
    Print traversals
    */
    void printTraversals() const {
        cout << "Inorder (sorted): ";
        vector<T> inorderResult = inorder();
        for (size_t i = 0; i < inorderResult.size(); ++i) {
            cout << inorderResult[i];
            if (i < inorderResult.size() - 1) cout << " ";
        }
        cout << endl;

        cout << "Preorder: ";
        vector<T> preorderResult = preorder();
        for (size_t i = 0; i < preorderResult.size(); ++i) {
            cout << preorderResult[i];
            if (i < preorderResult.size() - 1) cout << " ";
        }
        cout << endl;

        cout << "Level Order: ";
        vector<T> levelResult = levelOrder();
        for (size_t i = 0; i < levelResult.size(); ++i) {
            cout << levelResult[i];
            if (i < levelResult.size() - 1) cout << " ";
        }
        cout << endl;
    }
};

// ==================== AVL TREE ====================

template <typename T>
class AVLTree {
private:
    BSTNode<T>* root;

    // Helper functions
    void destroyTree(BSTNode<T>* node) {
        if (node != nullptr) {
            destroyTree(node->left);
            destroyTree(node->right);
            delete node;
        }
    }

    int height(BSTNode<T>* node) const {
        return node ? node->height : 0;
    }

    int getBalance(BSTNode<T>* node) const {
        return node ? height(node->left) - height(node->right) : 0;
    }

    BSTNode<T>* rightRotate(BSTNode<T>* y) {
        BSTNode<T>* x = y->left;
        BSTNode<T>* T2 = x->right;

        x->right = y;
        y->left = T2;

        y->height = max(height(y->left), height(y->right)) + 1;
        x->height = max(height(x->left), height(x->right)) + 1;

        return x;
    }

    BSTNode<T>* leftRotate(BSTNode<T>* x) {
        BSTNode<T>* y = x->right;
        BSTNode<T>* T2 = y->left;

        y->left = x;
        x->right = T2;

        x->height = max(height(x->left), height(x->right)) + 1;
        y->height = max(height(y->left), height(y->right)) + 1;

        return y;
    }

    BSTNode<T>* insertHelper(BSTNode<T>* node, T data) {
        if (node == nullptr) {
            return new BSTNode<T>(data);
        }

        if (data < node->data) {
            node->left = insertHelper(node->left, data);
        } else if (data > node->data) {
            node->right = insertHelper(node->right, data);
        } else {
            return node; // Duplicate values not allowed
        }

        node->height = 1 + max(height(node->left), height(node->right));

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

    BSTNode<T>* minValueNode(BSTNode<T>* node) {
        BSTNode<T>* current = node;
        while (current->left != nullptr) {
            current = current->left;
        }
        return current;
    }

    BSTNode<T>* deleteHelper(BSTNode<T>* node, T data) {
        if (node == nullptr) return node;

        if (data < node->data) {
            node->left = deleteHelper(node->left, data);
        } else if (data > node->data) {
            node->right = deleteHelper(node->right, data);
        } else {
            if (node->left == nullptr || node->right == nullptr) {
                BSTNode<T>* temp = node->left ? node->left : node->right;

                if (temp == nullptr) {
                    temp = node;
                    node = nullptr;
                } else {
                    *node = *temp;
                }
                delete temp;
            } else {
                BSTNode<T>* temp = minValueNode(node->right);
                node->data = temp->data;
                node->right = deleteHelper(node->right, temp->data);
            }
        }

        if (node == nullptr) return node;

        node->height = 1 + max(height(node->left), height(node->right));

        int balance = getBalance(node);

        // Left Left Case
        if (balance > 1 && getBalance(node->left) >= 0) {
            return rightRotate(node);
        }

        // Left Right Case
        if (balance > 1 && getBalance(node->left) < 0) {
            node->left = leftRotate(node->left);
            return rightRotate(node);
        }

        // Right Right Case
        if (balance < -1 && getBalance(node->right) <= 0) {
            return leftRotate(node);
        }

        // Right Left Case
        if (balance < -1 && getBalance(node->right) > 0) {
            node->right = rightRotate(node->right);
            return leftRotate(node);
        }

        return node;
    }

    void inorderHelper(BSTNode<T>* node, vector<T>& result) const {
        if (node != nullptr) {
            inorderHelper(node->left, result);
            result.push_back(node->data);
            inorderHelper(node->right, result);
        }
    }

public:
    // Constructor
    AVLTree() : root(nullptr) {}

    // Destructor
    ~AVLTree() {
        destroyTree(root);
    }

    /*
    Insert data with balancing
    Time Complexity: O(log n)
    */
    void insert(T data) {
        root = insertHelper(root, data);
    }

    /*
    Delete data with balancing
    Time Complexity: O(log n)
    */
    void deleteValue(T data) {
        root = deleteHelper(root, data);
    }

    /*
    Search for data
    Time Complexity: O(log n)
    */
    bool search(T data) const {
        BSTNode<T>* current = root;
        while (current != nullptr) {
            if (data == current->data) {
                return true;
            } else if (data < current->data) {
                current = current->left;
            } else {
                current = current->right;
            }
        }
        return false;
    }

    /*
    Get inorder traversal (sorted)
    Time Complexity: O(n)
    */
    vector<T> inorder() const {
        vector<T> result;
        inorderHelper(root, result);
        return result;
    }

    /*
    Get height
    Time Complexity: O(1)
    */
    int height() const {
        return height(root);
    }

    /*
    Check if balanced (always true for AVL)
    */
    bool isBalanced() const {
        return true; // AVL trees are always balanced
    }
};

// ==================== MAIN / DEMO ====================

int main() {
    cout << "=== Binary Search Tree Demo ===\n";

    BinarySearchTree<int> bst;

    // Insert elements
    cout << "Inserting elements: 50, 30, 70, 20, 40, 60, 80" << endl;
    bst.insert(50);
    bst.insert(30);
    bst.insert(70);
    bst.insert(20);
    bst.insert(40);
    bst.insert(60);
    bst.insert(80);

    // Print tree
    cout << "\nBST structure:" << endl;
    bst.printTree();

    // Traversals
    cout << "\nTraversals:" << endl;
    bst.printTraversals();

    // Properties
    cout << "\nProperties:" << endl;
    cout << "Height: " << bst.height() << endl;
    cout << "Size: " << bst.size() << endl;
    cout << "Balanced: " << (bst.isBalanced() ? "Yes" : "No") << endl;
    cout << "Valid BST: " << (bst.isBST() ? "Yes" : "No") << endl;

    // Search
    cout << "\nSearching for 40: " << (bst.search(40) ? "Found" : "Not found") << endl;
    cout << "Searching for 25: " << (bst.search(25) ? "Found" : "Not found") << endl;

    // Min/Max
    cout << "\nMin value: " << bst.findMin() << endl;
    cout << "Max value: " << bst.findMax() << endl;

    // Successor/Predecessor
    try {
        cout << "Successor of 30: " << bst.findSuccessor(30) << endl;
        cout << "Predecessor of 50: " << bst.findPredecessor(50) << endl;
    } catch (const runtime_error& e) {
        cout << "Error: " << e.what() << endl;
    }

    // Delete
    cout << "\nDeleting 30:" << endl;
    bst.deleteValue(30);
    bst.printTraversals();

    // AVL Tree Demo
    cout << "\n=== AVL Tree Demo ===\n";

    AVLTree<int> avl;

    cout << "Inserting elements: 10, 20, 30, 40, 50, 25" << endl;
    avl.insert(10);
    avl.insert(20);
    avl.insert(30);
    avl.insert(40);
    avl.insert(50);
    avl.insert(25);

    cout << "AVL inorder: ";
    vector<int> avlResult = avl.inorder();
    for (size_t i = 0; i < avlResult.size(); ++i) {
        cout << avlResult[i];
        if (i < avlResult.size() - 1) cout << " ";
    }
    cout << endl;

    cout << "AVL height: " << avl.height() << endl;
    cout << "AVL balanced: " << (avl.isBalanced() ? "Yes" : "No") << endl;

    cout << "Searching for 30: " << (avl.search(30) ? "Found" : "Not found") << endl;

    return 0;
}