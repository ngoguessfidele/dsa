/*
Red-Black Tree Implementation in C++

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

#include <iostream>
#include <queue>
#include <vector>
#include <string>
#include <algorithm>

using namespace std;

// ==================== ENUMS ====================

enum Color { RED, BLACK };

// ==================== NODE CLASS ====================

template <typename T>
class RBNode {
public:
    T data;
    Color color;
    RBNode<T>* left;
    RBNode<T>* right;
    RBNode<T>* parent;

    RBNode(T val) : data(val), color(RED), left(nullptr), right(nullptr), parent(nullptr) {}
};

// ==================== RED-BLACK TREE CLASS ====================

template <typename T>
class RedBlackTree {
private:
    RBNode<T>* root;
    RBNode<T>* NIL;

    // ==================== ROTATIONS ====================

    /*
    Left Rotation:
        x                y
       / \              / \
      a   y    ->      x   c
         / \          / \
        b   c        a   b
    */
    void leftRotate(RBNode<T>* x) {
        RBNode<T>* y = x->right;
        
        // Turn y's left subtree into x's right subtree
        x->right = y->left;
        if (y->left != NIL) {
            y->left->parent = x;
        }
        
        // Link x's parent to y
        y->parent = x->parent;
        if (x->parent == nullptr) {
            root = y;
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
    void rightRotate(RBNode<T>* y) {
        RBNode<T>* x = y->left;
        
        // Turn x's right subtree into y's left subtree
        y->left = x->right;
        if (x->right != NIL) {
            x->right->parent = y;
        }
        
        // Link y's parent to x
        x->parent = y->parent;
        if (y->parent == nullptr) {
            root = x;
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

    void insertFixup(RBNode<T>* z) {
        while (z->parent != nullptr && z->parent->color == RED) {
            if (z->parent == z->parent->parent->left) {
                RBNode<T>* y = z->parent->parent->right;  // Uncle
                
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
                        leftRotate(z);
                    }
                    // Case 3: Uncle is black, z is left child
                    z->parent->color = BLACK;
                    z->parent->parent->color = RED;
                    rightRotate(z->parent->parent);
                }
            } else {
                // Mirror cases
                RBNode<T>* y = z->parent->parent->left;  // Uncle
                
                if (y->color == RED) {
                    z->parent->color = BLACK;
                    y->color = BLACK;
                    z->parent->parent->color = RED;
                    z = z->parent->parent;
                } else {
                    if (z == z->parent->left) {
                        z = z->parent;
                        rightRotate(z);
                    }
                    z->parent->color = BLACK;
                    z->parent->parent->color = RED;
                    leftRotate(z->parent->parent);
                }
            }
        }
        root->color = BLACK;
    }

    // ==================== DELETE ====================

    void transplant(RBNode<T>* u, RBNode<T>* v) {
        if (u->parent == nullptr) {
            root = v;
        } else if (u == u->parent->left) {
            u->parent->left = v;
        } else {
            u->parent->right = v;
        }
        v->parent = u->parent;
    }

    void deleteFixup(RBNode<T>* x) {
        while (x != root && x->color == BLACK) {
            if (x == x->parent->left) {
                RBNode<T>* w = x->parent->right;  // Sibling
                
                if (w->color == RED) {
                    // Case 1: Sibling is red
                    w->color = BLACK;
                    x->parent->color = RED;
                    leftRotate(x->parent);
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
                        rightRotate(w);
                        w = x->parent->right;
                    }
                    // Case 4: Sibling's right child is red
                    w->color = x->parent->color;
                    x->parent->color = BLACK;
                    w->right->color = BLACK;
                    leftRotate(x->parent);
                    x = root;
                }
            } else {
                // Mirror cases
                RBNode<T>* w = x->parent->left;
                
                if (w->color == RED) {
                    w->color = BLACK;
                    x->parent->color = RED;
                    rightRotate(x->parent);
                    w = x->parent->left;
                }
                
                if (w->right->color == BLACK && w->left->color == BLACK) {
                    w->color = RED;
                    x = x->parent;
                } else {
                    if (w->left->color == BLACK) {
                        w->right->color = BLACK;
                        w->color = RED;
                        leftRotate(w);
                        w = x->parent->left;
                    }
                    w->color = x->parent->color;
                    x->parent->color = BLACK;
                    w->left->color = BLACK;
                    rightRotate(x->parent);
                    x = root;
                }
            }
        }
        x->color = BLACK;
    }

    // ==================== HELPER FUNCTIONS ====================

    void inorderHelper(RBNode<T>* node, vector<pair<T, Color>>& result) {
        if (node != NIL) {
            inorderHelper(node->left, result);
            result.push_back({node->data, node->color});
            inorderHelper(node->right, result);
        }
    }

    void preorderHelper(RBNode<T>* node, vector<pair<T, Color>>& result) {
        if (node != NIL) {
            result.push_back({node->data, node->color});
            preorderHelper(node->left, result);
            preorderHelper(node->right, result);
        }
    }

    int heightHelper(RBNode<T>* node) {
        if (node == NIL) return 0;
        return 1 + max(heightHelper(node->left), heightHelper(node->right));
    }

    int blackHeightHelper(RBNode<T>* node) {
        if (node == NIL) return 1;
        
        int leftBH = blackHeightHelper(node->left);
        int rightBH = blackHeightHelper(node->right);
        
        if (leftBH != rightBH) return -1;
        
        return leftBH + (node->color == BLACK ? 1 : 0);
    }

    int sizeHelper(RBNode<T>* node) {
        if (node == NIL) return 0;
        return 1 + sizeHelper(node->left) + sizeHelper(node->right);
    }

    bool validateRBProperties(RBNode<T>* node, int blackCount, int& pathBlackCount) {
        if (node == NIL) {
            if (pathBlackCount == -1) {
                pathBlackCount = blackCount + 1;
            }
            return blackCount + 1 == pathBlackCount;
        }
        
        if (node->color == RED) {
            if ((node->left != NIL && node->left->color == RED) ||
                (node->right != NIL && node->right->color == RED)) {
                return false;
            }
        }
        
        if (node->color == BLACK) {
            blackCount++;
        }
        
        return validateRBProperties(node->left, blackCount, pathBlackCount) &&
               validateRBProperties(node->right, blackCount, pathBlackCount);
    }

    void printTreeHelper(RBNode<T>* node, string prefix, bool isLeft) {
        if (node == NIL) return;
        
        printTreeHelper(node->right, prefix + (isLeft ? "│   " : "    "), false);
        cout << prefix << (isLeft ? "└── " : "┌── ") << node->data 
             << (node->color == RED ? "R" : "B") << endl;
        printTreeHelper(node->left, prefix + (isLeft ? "    " : "│   "), true);
    }

    void destroyTree(RBNode<T>* node) {
        if (node != NIL) {
            destroyTree(node->left);
            destroyTree(node->right);
            delete node;
        }
    }

public:
    RedBlackTree() {
        NIL = new RBNode<T>(T());
        NIL->color = BLACK;
        NIL->left = nullptr;
        NIL->right = nullptr;
        root = NIL;
    }

    ~RedBlackTree() {
        destroyTree(root);
        delete NIL;
    }

    // ==================== INSERT ====================

    void insert(T data) {
        RBNode<T>* z = new RBNode<T>(data);
        z->left = NIL;
        z->right = NIL;
        
        RBNode<T>* y = nullptr;
        RBNode<T>* x = root;
        
        while (x != NIL) {
            y = x;
            if (z->data < x->data) {
                x = x->left;
            } else {
                x = x->right;
            }
        }
        
        z->parent = y;
        if (y == nullptr) {
            root = z;
        } else if (z->data < y->data) {
            y->left = z;
        } else {
            y->right = z;
        }
        
        insertFixup(z);
    }

    // ==================== DELETE ====================

    RBNode<T>* minimum(RBNode<T>* node) {
        while (node->left != NIL) {
            node = node->left;
        }
        return node;
    }

    RBNode<T>* maximum(RBNode<T>* node) {
        while (node->right != NIL) {
            node = node->right;
        }
        return node;
    }

    void deleteNode(T data) {
        RBNode<T>* z = root;
        
        while (z != NIL) {
            if (data == z->data) {
                break;
            } else if (data < z->data) {
                z = z->left;
            } else {
                z = z->right;
            }
        }
        
        if (z == NIL) {
            cout << "Node " << data << " not found in tree" << endl;
            return;
        }
        
        RBNode<T>* y = z;
        RBNode<T>* x;
        Color yOriginalColor = y->color;
        
        if (z->left == NIL) {
            x = z->right;
            transplant(z, z->right);
        } else if (z->right == NIL) {
            x = z->left;
            transplant(z, z->left);
        } else {
            y = minimum(z->right);
            yOriginalColor = y->color;
            x = y->right;
            
            if (y->parent == z) {
                x->parent = y;
            } else {
                transplant(y, y->right);
                y->right = z->right;
                y->right->parent = y;
            }
            
            transplant(z, y);
            y->left = z->left;
            y->left->parent = y;
            y->color = z->color;
        }
        
        delete z;
        
        if (yOriginalColor == BLACK) {
            deleteFixup(x);
        }
    }

    // ==================== SEARCH ====================

    RBNode<T>* search(T data) {
        RBNode<T>* current = root;
        
        while (current != NIL) {
            if (data == current->data) {
                return current;
            } else if (data < current->data) {
                current = current->left;
            } else {
                current = current->right;
            }
        }
        
        return nullptr;
    }

    bool contains(T data) {
        return search(data) != nullptr;
    }

    // ==================== TRAVERSALS ====================

    vector<pair<T, Color>> inorder() {
        vector<pair<T, Color>> result;
        inorderHelper(root, result);
        return result;
    }

    vector<pair<T, Color>> preorder() {
        vector<pair<T, Color>> result;
        preorderHelper(root, result);
        return result;
    }

    vector<pair<T, Color>> levelOrder() {
        vector<pair<T, Color>> result;
        if (root == NIL) return result;
        
        queue<RBNode<T>*> q;
        q.push(root);
        
        while (!q.empty()) {
            RBNode<T>* node = q.front();
            q.pop();
            result.push_back({node->data, node->color});
            
            if (node->left != NIL) {
                q.push(node->left);
            }
            if (node->right != NIL) {
                q.push(node->right);
            }
        }
        
        return result;
    }

    // ==================== TREE PROPERTIES ====================

    int height() {
        return heightHelper(root);
    }

    int blackHeight() {
        return blackHeightHelper(root);
    }

    int size() {
        return sizeHelper(root);
    }

    bool isEmpty() {
        return root == NIL;
    }

    // ==================== VALIDATION ====================

    bool isValidRBTree() {
        if (root == NIL) return true;
        
        if (root->color != BLACK) return false;
        
        int pathBlackCount = -1;
        return validateRBProperties(root, 0, pathBlackCount);
    }

    // ==================== PRINT ====================

    void printTree() {
        if (root == NIL) {
            cout << "Empty tree" << endl;
            return;
        }
        printTreeHelper(root, "", true);
    }

    string toString() {
        string result;
        auto nodes = inorder();
        for (size_t i = 0; i < nodes.size(); i++) {
            result += to_string(nodes[i].first);
            result += (nodes[i].second == RED ? "(R)" : "(B)");
            if (i < nodes.size() - 1) result += " ";
        }
        return result;
    }
};

// ==================== DEMO ====================

int main() {
    cout << "=== Red-Black Tree Implementation Demo ===" << endl << endl;
    
    RedBlackTree<int> tree;
    
    // Insert elements
    vector<int> elements = {7, 3, 18, 10, 22, 8, 11, 26, 2, 6, 13};
    
    cout << "Inserting elements: ";
    for (int e : elements) {
        cout << e << " ";
        tree.insert(e);
    }
    cout << endl << endl;
    
    // Display tree
    cout << "Tree structure:" << endl;
    tree.printTree();
    
    // Traversals
    cout << endl << "Inorder traversal: " << tree.toString() << endl;
    
    cout << "Preorder traversal: ";
    auto preorderNodes = tree.preorder();
    for (size_t i = 0; i < preorderNodes.size(); i++) {
        cout << preorderNodes[i].first << (preorderNodes[i].second == RED ? "(R)" : "(B)");
        if (i < preorderNodes.size() - 1) cout << " ";
    }
    cout << endl;
    
    cout << "Level-order traversal: ";
    auto levelNodes = tree.levelOrder();
    for (size_t i = 0; i < levelNodes.size(); i++) {
        cout << levelNodes[i].first << (levelNodes[i].second == RED ? "(R)" : "(B)");
        if (i < levelNodes.size() - 1) cout << " ";
    }
    cout << endl;
    
    // Properties
    cout << endl << "Tree properties:" << endl;
    cout << "  Height: " << tree.height() << endl;
    cout << "  Size: " << tree.size() << endl;
    cout << "  Black height: " << tree.blackHeight() << endl;
    cout << "  Is valid RB tree: " << (tree.isValidRBTree() ? "Yes" : "No") << endl;
    
    // Search
    cout << endl << "Searching:" << endl;
    vector<int> searchVals = {10, 15, 22};
    for (int val : searchVals) {
        cout << "  Contains " << val << ": " << (tree.contains(val) ? "Yes" : "No") << endl;
    }
    
    // Delete
    cout << endl << "Deleting 18:" << endl;
    tree.deleteNode(18);
    cout << "Inorder after deletion: " << tree.toString() << endl;
    cout << "Is valid RB tree: " << (tree.isValidRBTree() ? "Yes" : "No") << endl;
    
    cout << endl << "Deleting 3:" << endl;
    tree.deleteNode(3);
    cout << "Inorder after deletion: " << tree.toString() << endl;
    cout << "Is valid RB tree: " << (tree.isValidRBTree() ? "Yes" : "No") << endl;
    
    cout << endl << "Final tree structure:" << endl;
    tree.printTree();
    
    return 0;
}