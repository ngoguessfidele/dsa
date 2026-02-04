/*
Binary Tree Implementation in C++

This file contains implementations of binary tree data structure
with various traversals and operations.
*/

#include <iostream>
#include <queue>
#include <stack>
#include <vector>
#include <algorithm>
#include <cmath>

using namespace std;

// ==================== BINARY TREE NODE ====================

template <typename T>
class TreeNode {
public:
    T data;
    TreeNode* left;
    TreeNode* right;

    TreeNode(T val) : data(val), left(nullptr), right(nullptr) {}
};

// ==================== BINARY TREE CLASS ====================

template <typename T>
class BinaryTree {
private:
    TreeNode<T>* root;

    // Helper functions
    void destroyTree(TreeNode<T>* node) {
        if (node != nullptr) {
            destroyTree(node->left);
            destroyTree(node->right);
            delete node;
        }
    }

    TreeNode<T>* insertHelper(TreeNode<T>* node, T data) {
        if (node == nullptr) {
            return new TreeNode<T>(data);
        }

        if (data < node->data) {
            node->left = insertHelper(node->left, data);
        } else {
            node->right = insertHelper(node->right, data);
        }

        return node;
    }

    void inorderHelper(TreeNode<T>* node, vector<T>& result) const {
        if (node != nullptr) {
            inorderHelper(node->left, result);
            result.push_back(node->data);
            inorderHelper(node->right, result);
        }
    }

    void preorderHelper(TreeNode<T>* node, vector<T>& result) const {
        if (node != nullptr) {
            result.push_back(node->data);
            preorderHelper(node->left, result);
            preorderHelper(node->right, result);
        }
    }

    void postorderHelper(TreeNode<T>* node, vector<T>& result) const {
        if (node != nullptr) {
            postorderHelper(node->left, result);
            postorderHelper(node->right, result);
            result.push_back(node->data);
        }
    }

    int heightHelper(TreeNode<T>* node) const {
        if (node == nullptr) return 0;
        return 1 + max(heightHelper(node->left), heightHelper(node->right));
    }

    int sizeHelper(TreeNode<T>* node) const {
        if (node == nullptr) return 0;
        return 1 + sizeHelper(node->left) + sizeHelper(node->right);
    }

    int countLeavesHelper(TreeNode<T>* node) const {
        if (node == nullptr) return 0;
        if (node->left == nullptr && node->right == nullptr) return 1;
        return countLeavesHelper(node->left) + countLeavesHelper(node->right);
    }

    bool isBalancedHelper(TreeNode<T>* node) const {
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

    bool isFullHelper(TreeNode<T>* node) const {
        if (node == nullptr) return true;

        if ((node->left == nullptr && node->right == nullptr) ||
            (node->left != nullptr && node->right != nullptr)) {
            return isFullHelper(node->left) && isFullHelper(node->right);
        }

        return false;
    }

    bool isCompleteHelper(TreeNode<T>* node, int index, int nodeCount) const {
        if (node == nullptr) return true;

        if (index >= nodeCount) return false;

        return isCompleteHelper(node->left, 2 * index + 1, nodeCount) &&
               isCompleteHelper(node->right, 2 * index + 2, nodeCount);
    }

    void mirrorHelper(TreeNode<T>* node) {
        if (node == nullptr) return;

        swap(node->left, node->right);
        mirrorHelper(node->left);
        mirrorHelper(node->right);
    }

    bool isSymmetricHelper(TreeNode<T>* left, TreeNode<T>* right) const {
        if (left == nullptr && right == nullptr) return true;
        if (left == nullptr || right == nullptr) return false;

        return (left->data == right->data) &&
               isSymmetricHelper(left->left, right->right) &&
               isSymmetricHelper(left->right, right->left);
    }

    void rootToLeafPathsHelper(TreeNode<T>* node, vector<T>& path,
                              vector<vector<T>>& result) const {
        if (node == nullptr) return;

        path.push_back(node->data);

        if (node->left == nullptr && node->right == nullptr) {
            result.push_back(path);
        } else {
            rootToLeafPathsHelper(node->left, path, result);
            rootToLeafPathsHelper(node->right, path, result);
        }

        path.pop_back();
    }

    bool hasPathSumHelper(TreeNode<T>* node, T sum, T currentSum) const {
        if (node == nullptr) return false;

        currentSum += node->data;

        if (node->left == nullptr && node->right == nullptr) {
            return currentSum == sum;
        }

        return hasPathSumHelper(node->left, sum, currentSum) ||
               hasPathSumHelper(node->right, sum, currentSum);
    }

    void printTreeHelper(TreeNode<T>* node, int level) const {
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
    BinaryTree() : root(nullptr) {}

    // Destructor
    ~BinaryTree() {
        destroyTree(root);
    }

    // ==================== BASIC OPERATIONS ====================

    /*
    Insert data (for general binary tree - places in level order)
    Time Complexity: O(n)
    */
    void insert(T data) {
        if (root == nullptr) {
            root = new TreeNode<T>(data);
            return;
        }

        queue<TreeNode<T>*> q;
        q.push(root);

        while (!q.empty()) {
            TreeNode<T>* temp = q.front();
            q.pop();

            if (temp->left == nullptr) {
                temp->left = new TreeNode<T>(data);
                return;
            } else {
                q.push(temp->left);
            }

            if (temp->right == nullptr) {
                temp->right = new TreeNode<T>(data);
                return;
            } else {
                q.push(temp->right);
            }
        }
    }

    /*
    Search for value
    Time Complexity: O(n)
    */
    bool search(T data) const {
        if (root == nullptr) return false;

        queue<TreeNode<T>*> q;
        q.push(root);

        while (!q.empty()) {
            TreeNode<T>* temp = q.front();
            q.pop();

            if (temp->data == data) return true;

            if (temp->left != nullptr) q.push(temp->left);
            if (temp->right != nullptr) q.push(temp->right);
        }

        return false;
    }

    // ==================== TRAVERSALS ====================

    /*
    Inorder Traversal (Left, Root, Right)
    Time Complexity: O(n)
    Space Complexity: O(n)
    */
    vector<T> inorder() const {
        vector<T> result;
        inorderHelper(root, result);
        return result;
    }

    /*
    Preorder Traversal (Root, Left, Right)
    Time Complexity: O(n)
    Space Complexity: O(n)
    */
    vector<T> preorder() const {
        vector<T> result;
        preorderHelper(root, result);
        return result;
    }

    /*
    Postorder Traversal (Left, Right, Root)
    Time Complexity: O(n)
    Space Complexity: O(n)
    */
    vector<T> postorder() const {
        vector<T> result;
        postorderHelper(root, result);
        return result;
    }

    /*
    Level Order Traversal (BFS)
    Time Complexity: O(n)
    Space Complexity: O(n)
    */
    vector<T> levelOrder() const {
        vector<T> result;
        if (root == nullptr) return result;

        queue<TreeNode<T>*> q;
        q.push(root);

        while (!q.empty()) {
            TreeNode<T>* temp = q.front();
            q.pop();

            result.push_back(temp->data);

            if (temp->left != nullptr) q.push(temp->left);
            if (temp->right != nullptr) q.push(temp->right);
        }

        return result;
    }

    /*
    Level Order Traversal by Level
    Time Complexity: O(n)
    Space Complexity: O(n)
    */
    vector<vector<T>> levelOrderByLevel() const {
        vector<vector<T>> result;
        if (root == nullptr) return result;

        queue<TreeNode<T>*> q;
        q.push(root);

        while (!q.empty()) {
            int levelSize = q.size();
            vector<T> level;

            for (int i = 0; i < levelSize; ++i) {
                TreeNode<T>* temp = q.front();
                q.pop();

                level.push_back(temp->data);

                if (temp->left != nullptr) q.push(temp->left);
                if (temp->right != nullptr) q.push(temp->right);
            }

            result.push_back(level);
        }

        return result;
    }

    /*
    Inorder Iterative
    Time Complexity: O(n)
    Space Complexity: O(n)
    */
    vector<T> inorderIterative() const {
        vector<T> result;
        stack<TreeNode<T>*> s;
        TreeNode<T>* current = root;

        while (current != nullptr || !s.empty()) {
            while (current != nullptr) {
                s.push(current);
                current = current->left;
            }

            current = s.top();
            s.pop();
            result.push_back(current->data);
            current = current->right;
        }

        return result;
    }

    /*
    Preorder Iterative
    Time Complexity: O(n)
    Space Complexity: O(n)
    */
    vector<T> preorderIterative() const {
        vector<T> result;
        if (root == nullptr) return result;

        stack<TreeNode<T>*> s;
        s.push(root);

        while (!s.empty()) {
            TreeNode<T>* temp = s.top();
            s.pop();

            result.push_back(temp->data);

            if (temp->right != nullptr) s.push(temp->right);
            if (temp->left != nullptr) s.push(temp->left);
        }

        return result;
    }

    /*
    Postorder Iterative
    Time Complexity: O(n)
    Space Complexity: O(n)
    */
    vector<T> postorderIterative() const {
        vector<T> result;
        if (root == nullptr) return result;

        stack<TreeNode<T>*> s1, s2;
        s1.push(root);

        while (!s1.empty()) {
            TreeNode<T>* temp = s1.top();
            s1.pop();
            s2.push(temp);

            if (temp->left != nullptr) s1.push(temp->left);
            if (temp->right != nullptr) s1.push(temp->right);
        }

        while (!s2.empty()) {
            result.push_back(s2.top()->data);
            s2.pop();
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
    Size of tree (number of nodes)
    Time Complexity: O(n)
    */
    int size() const {
        return sizeHelper(root);
    }

    /*
    Count leaves
    Time Complexity: O(n)
    */
    int countLeaves() const {
        return countLeavesHelper(root);
    }

    /*
    Check if balanced
    Time Complexity: O(n)
    */
    bool isBalanced() const {
        return isBalancedHelper(root);
    }

    /*
    Check if full binary tree
    Time Complexity: O(n)
    */
    bool isFull() const {
        return isFullHelper(root);
    }

    /*
    Check if complete binary tree
    Time Complexity: O(n)
    */
    bool isComplete() const {
        int nodeCount = size();
        return isCompleteHelper(root, 0, nodeCount);
    }

    /*
    Create mirror image
    Time Complexity: O(n)
    */
    void mirror() {
        mirrorHelper(root);
    }

    /*
    Check if symmetric
    Time Complexity: O(n)
    */
    bool isSymmetric() const {
        return isSymmetricHelper(root, root);
    }

    // ==================== PATH OPERATIONS ====================

    /*
    Root to leaf paths
    Time Complexity: O(n)
    */
    vector<vector<T>> rootToLeafPaths() const {
        vector<vector<T>> result;
        vector<T> path;
        rootToLeafPathsHelper(root, path, result);
        return result;
    }

    /*
    Check if path sum exists
    Time Complexity: O(n)
    */
    bool hasPathSum(T sum) const {
        return hasPathSumHelper(root, sum, 0);
    }

    // ==================== DISPLAY ====================

    /*
    Print tree (sideways)
    Time Complexity: O(n)
    */
    void printTree() const {
        printTreeHelper(root, 0);
    }

    /*
    Print traversals
    */
    void printTraversals() const {
        cout << "Inorder: ";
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

        cout << "Postorder: ";
        vector<T> postorderResult = postorder();
        for (size_t i = 0; i < postorderResult.size(); ++i) {
            cout << postorderResult[i];
            if (i < postorderResult.size() - 1) cout << " ";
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

// ==================== MAIN / DEMO ====================

int main() {
    cout << "=== Binary Tree Demo ===\n";

    BinaryTree<int> tree;

    // Insert elements
    cout << "Inserting elements: 1, 2, 3, 4, 5, 6, 7" << endl;
    tree.insert(1);
    tree.insert(2);
    tree.insert(3);
    tree.insert(4);
    tree.insert(5);
    tree.insert(6);
    tree.insert(7);

    // Print tree
    cout << "\nTree structure:" << endl;
    tree.printTree();

    // Traversals
    cout << "\nTraversals:" << endl;
    tree.printTraversals();

    // Properties
    cout << "\nProperties:" << endl;
    cout << "Height: " << tree.height() << endl;
    cout << "Size: " << tree.size() << endl;
    cout << "Leaves: " << tree.countLeaves() << endl;
    cout << "Balanced: " << (tree.isBalanced() ? "Yes" : "No") << endl;
    cout << "Full: " << (tree.isFull() ? "Yes" : "No") << endl;
    cout << "Complete: " << (tree.isComplete() ? "Yes" : "No") << endl;
    cout << "Symmetric: " << (tree.isSymmetric() ? "Yes" : "No") << endl;

    // Search
    cout << "\nSearching for 4: " << (tree.search(4) ? "Found" : "Not found") << endl;
    cout << "Searching for 10: " << (tree.search(10) ? "Found" : "Not found") << endl;

    // Root to leaf paths
    cout << "\nRoot to leaf paths:" << endl;
    vector<vector<int>> paths = tree.rootToLeafPaths();
    for (const auto& path : paths) {
        cout << "[";
        for (size_t i = 0; i < path.size(); ++i) {
            cout << path[i];
            if (i < path.size() - 1) cout << " -> ";
        }
        cout << "]" << endl;
    }

    // Path sum
    cout << "\nPath sum check:" << endl;
    cout << "Has path sum 7: " << (tree.hasPathSum(7) ? "Yes" : "No") << endl;
    cout << "Has path sum 15: " << (tree.hasPathSum(15) ? "Yes" : "No") << endl;

    // Mirror
    cout << "\nCreating mirror image:" << endl;
    tree.mirror();
    cout << "Tree after mirror:" << endl;
    tree.printTree();

    cout << "\nSymmetric after mirror: " << (tree.isSymmetric() ? "Yes" : "No") << endl;

    return 0;
}