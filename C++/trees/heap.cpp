/*
Heap Implementation in C++

This file contains implementations of heap data structures
including binary heap, min-heap, max-heap, and heap sort.
*/

#include <iostream>
#include <vector>
#include <algorithm>
#include <queue>

using namespace std;

// ==================== BINARY HEAP ====================

template <typename T>
class BinaryHeap {
private:
    vector<T> heap;
    bool is_min_heap;

    void heapifyUp(int i) {
        while (i > 0) {
            int parent = (i - 1) / 2;
            if ((is_min_heap && heap[i] < heap[parent]) ||
                (!is_min_heap && heap[i] > heap[parent])) {
                swap(heap[i], heap[parent]);
                i = parent;
            } else {
                break;
            }
        }
    }

    void heapifyDown(int i) {
        int size = heap.size();
        while (true) {
            int left = 2 * i + 1;
            int right = 2 * i + 2;
            int target = i;

            if (left < size && ((is_min_heap && heap[left] < heap[target]) ||
                               (!is_min_heap && heap[left] > heap[target]))) {
                target = left;
            }

            if (right < size && ((is_min_heap && heap[right] < heap[target]) ||
                                (!is_min_heap && heap[right] > heap[target]))) {
                target = right;
            }

            if (target != i) {
                swap(heap[i], heap[target]);
                i = target;
            } else {
                break;
            }
        }
    }

public:
    BinaryHeap(bool min_heap = true) : is_min_heap(min_heap) {}

    void insert(T data) {
        heap.push_back(data);
        heapifyUp(heap.size() - 1);
    }

    T extractTop() {
        if (heap.empty()) throw runtime_error("Heap is empty");

        T top = heap[0];
        heap[0] = heap.back();
        heap.pop_back();

        if (!heap.empty()) {
            heapifyDown(0);
        }

        return top;
    }

    T peek() const {
        if (heap.empty()) throw runtime_error("Heap is empty");
        return heap[0];
    }

    int size() const {
        return heap.size();
    }

    bool isEmpty() const {
        return heap.empty();
    }

    void buildHeap(const vector<T>& arr) {
        heap = arr;
        for (int i = heap.size() / 2 - 1; i >= 0; --i) {
            heapifyDown(i);
        }
    }

    void print() const {
        for (const T& val : heap) {
            cout << val << " ";
        }
        cout << endl;
    }
};

// ==================== HEAP SORT ====================

template <typename T>
void heapSort(vector<T>& arr, bool ascending = true) {
    BinaryHeap<T> heap(!ascending); // Max-heap for ascending sort
    heap.buildHeap(arr);

    for (size_t i = 0; i < arr.size(); ++i) {
        arr[i] = heap.extractTop();
    }
}

// ==================== PRIORITY QUEUE ====================

template <typename T>
class PriorityQueue {
private:
    BinaryHeap<T> heap;

public:
    PriorityQueue(bool min_heap = true) : heap(min_heap) {}

    void push(T data) {
        heap.insert(data);
    }

    T pop() {
        return heap.extractTop();
    }

    T top() const {
        return heap.peek();
    }

    int size() const {
        return heap.size();
    }

    bool empty() const {
        return heap.isEmpty();
    }
};

// ==================== HEAP APPLICATIONS ====================

template <typename T>
vector<T> findKLargest(const vector<T>& arr, int k) {
    if (k <= 0 || k > (int)arr.size()) return {};

    BinaryHeap<T> minHeap(true); // Min-heap

    for (const T& num : arr) {
        if (minHeap.size() < k) {
            minHeap.insert(num);
        } else if (num > minHeap.peek()) {
            minHeap.extractTop();
            minHeap.insert(num);
        }
    }

    vector<T> result;
    while (!minHeap.isEmpty()) {
        result.push_back(minHeap.extractTop());
    }

    reverse(result.begin(), result.end());
    return result;
}

template <typename T>
vector<T> findKSmallest(const vector<T>& arr, int k) {
    if (k <= 0 || k > (int)arr.size()) return {};

    BinaryHeap<T> maxHeap(false); // Max-heap

    for (const T& num : arr) {
        if (maxHeap.size() < k) {
            maxHeap.insert(num);
        } else if (num < maxHeap.peek()) {
            maxHeap.extractTop();
            maxHeap.insert(num);
        }
    }

    vector<T> result;
    while (!maxHeap.isEmpty()) {
        result.push_back(maxHeap.extractTop());
    }

    reverse(result.begin(), result.end());
    return result;
}

vector<int> mergeKSortedArrays(const vector<vector<int>>& arrays) {
    auto cmp = [](const tuple<int, int, int>& a, const tuple<int, int, int>& b) {
        return get<0>(a) > get<0>(b);
    };

    priority_queue<tuple<int, int, int>, vector<tuple<int, int, int>>, decltype(cmp)> pq(cmp);

    // Initialize with first element of each array
    for (int i = 0; i < arrays.size(); ++i) {
        if (!arrays[i].empty()) {
            pq.push(make_tuple(arrays[i][0], i, 0));
        }
    }

    vector<int> result;

    while (!pq.empty()) {
        auto [val, arr_idx, elem_idx] = pq.top();
        pq.pop();

        result.push_back(val);

        // Add next element from same array
        if (elem_idx + 1 < arrays[arr_idx].size()) {
            pq.push(make_tuple(arrays[arr_idx][elem_idx + 1], arr_idx, elem_idx + 1));
        }
    }

    return result;
}

// ==================== FIBONACCI HEAP (SIMPLIFIED) ====================

template <typename T>
class FibonacciHeap {
private:
    struct Node {
        T data;
        Node* parent;
        Node* child;
        Node* left;
        Node* right;
        int degree;
        bool marked;

        Node(T val) : data(val), parent(nullptr), child(nullptr),
                     left(this), right(this), degree(0), marked(false) {}
    };

    Node* min_node;
    int total_nodes;

    void linkNodes(Node* a, Node* b) {
        a->left = b;
        a->right = b->right;
        b->right->left = a;
        b->right = a;
    }

public:
    FibonacciHeap() : min_node(nullptr), total_nodes(0) {}

    ~FibonacciHeap() {
        // Cleanup implementation would be complex
    }

    void insert(T data) {
        Node* new_node = new Node(data);

        if (min_node == nullptr) {
            min_node = new_node;
        } else {
            linkNodes(new_node, min_node);
            if (data < min_node->data) {
                min_node = new_node;
            }
        }

        total_nodes++;
    }

    T extractMin() {
        if (min_node == nullptr) throw runtime_error("Heap is empty");

        Node* old_min = min_node;
        T min_val = old_min->data;

        // Implementation of extract min is complex
        // This is a simplified version
        total_nodes--;

        // For demonstration, just remove the min node
        if (old_min->right == old_min) {
            min_node = nullptr;
        } else {
            min_node = old_min->right;
            old_min->left->right = old_min->right;
            old_min->right->left = old_min->left;
        }

        delete old_min;
        return min_val;
    }

    T peek() const {
        if (min_node == nullptr) throw runtime_error("Heap is empty");
        return min_node->data;
    }

    int size() const {
        return total_nodes;
    }

    bool isEmpty() const {
        return total_nodes == 0;
    }
};

// ==================== MAIN / DEMO ====================

int main() {
    cout << "=== Heap Implementation Demo ===\n";

    // Binary Heap Demo
    cout << "--- Binary Heap ---" << endl;
    BinaryHeap<int> minHeap(true);
    BinaryHeap<int> maxHeap(false);

    vector<int> elements = {10, 20, 15, 30, 40, 25};

    cout << "Inserting elements: ";
    for (int elem : elements) {
        cout << elem << " ";
        minHeap.insert(elem);
        maxHeap.insert(elem);
    }
    cout << endl;

    cout << "Min Heap: ";
    minHeap.print();
    cout << "Max Heap: ";
    maxHeap.print();

    cout << "Extracting from Min Heap: ";
    while (!minHeap.isEmpty()) {
        cout << minHeap.extractTop() << " ";
    }
    cout << endl;

    // Heap Sort Demo
    cout << "\n--- Heap Sort ---" << endl;
    vector<int> arr = {64, 34, 25, 12, 22, 11, 90};
    cout << "Original array: ";
    for (int num : arr) cout << num << " ";
    cout << endl;

    vector<int> arr_copy = arr;
    heapSort(arr_copy, true);
    cout << "Heap Sort (ascending): ";
    for (int num : arr_copy) cout << num << " ";
    cout << endl;

    arr_copy = arr;
    heapSort(arr_copy, false);
    cout << "Heap Sort (descending): ";
    for (int num : arr_copy) cout << num << " ";
    cout << endl;

    // Priority Queue Demo
    cout << "\n--- Priority Queue ---" << endl;
    PriorityQueue<int> pq(false); // Max-heap

    vector<pair<string, int>> tasks = {
        {"Task A", 3}, {"Task B", 1}, {"Task C", 2}, {"Task D", 5}
    };

    cout << "Adding tasks with priorities:" << endl;
    for (auto& task : tasks) {
        pq.push(task.second);
        cout << "  Added: " << task.first << " (priority " << task.second << ")" << endl;
    }

    cout << "Processing tasks by priority:" << endl;
    while (!pq.empty()) {
        int priority = pq.pop();
        // Find task name
        for (auto& task : tasks) {
            if (task.second == priority) {
                cout << "  Processed: " << task.first << " (priority " << priority << ")" << endl;
                break;
            }
        }
    }

    // Heap Applications
    cout << "\n--- Heap Applications ---" << endl;
    vector<int> numbers = {3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5};

    cout << "Array: ";
    for (int num : numbers) cout << num << " ";
    cout << endl;

    vector<int> k_largest = findKLargest(numbers, 3);
    cout << "3 largest elements: ";
    for (int num : k_largest) cout << num << " ";
    cout << endl;

    vector<int> k_smallest = findKSmallest(numbers, 3);
    cout << "3 smallest elements: ";
    for (int num : k_smallest) cout << num << " ";
    cout << endl;

    // Merge k sorted arrays
    vector<vector<int>> arrays = {
        {1, 4, 7},
        {2, 5, 8},
        {3, 6, 9}
    };
    cout << "\nMerging arrays:" << endl;
    for (int i = 0; i < arrays.size(); ++i) {
        cout << "  Array " << i << ": ";
        for (int num : arrays[i]) cout << num << " ";
        cout << endl;
    }

    vector<int> merged = mergeKSortedArrays(arrays);
    cout << "Merged result: ";
    for (int num : merged) cout << num << " ";
    cout << endl;

    return 0;
}