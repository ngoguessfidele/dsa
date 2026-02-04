/*
Doubly Linked List Implementation in C++

This file contains a complete implementation of doubly linked list
with various operations and algorithms.
*/

#include <iostream>
#include <stdexcept>

using namespace std;

// ==================== NODE CLASS ====================

template <typename T>
class DoublyNode {
public:
    T data;
    DoublyNode* next;
    DoublyNode* prev;

    DoublyNode(T val) : data(val), next(nullptr), prev(nullptr) {}
};

// ==================== DOUBLY LINKED LIST CLASS ====================

template <typename T>
class DoublyLinkedList {
private:
    DoublyNode<T>* head;
    DoublyNode<T>* tail;
    int size;

public:
    // Constructor
    DoublyLinkedList() : head(nullptr), tail(nullptr), size(0) {}

    // Destructor
    ~DoublyLinkedList() {
        clear();
    }

    // ==================== BASIC OPERATIONS ====================

    /*
    Insert at beginning
    Time Complexity: O(1)
    */
    void insertAtBeginning(T data) {
        DoublyNode<T>* newNode = new DoublyNode<T>(data);

        if (head == nullptr) {
            head = tail = newNode;
        } else {
            newNode->next = head;
            head->prev = newNode;
            head = newNode;
        }
        size++;
    }

    /*
    Insert at end
    Time Complexity: O(1)
    */
    void insertAtEnd(T data) {
        DoublyNode<T>* newNode = new DoublyNode<T>(data);

        if (tail == nullptr) {
            head = tail = newNode;
        } else {
            newNode->prev = tail;
            tail->next = newNode;
            tail = newNode;
        }
        size++;
    }

    /*
    Insert at position
    Time Complexity: O(n)
    */
    void insertAtPosition(int position, T data) {
        if (position < 0 || position > size) {
            throw out_of_range("Invalid position");
        }

        if (position == 0) {
            insertAtBeginning(data);
            return;
        }

        if (position == size) {
            insertAtEnd(data);
            return;
        }

        DoublyNode<T>* newNode = new DoublyNode<T>(data);
        DoublyNode<T>* temp = head;

        for (int i = 0; i < position; ++i) {
            temp = temp->next;
        }

        newNode->next = temp;
        newNode->prev = temp->prev;
        temp->prev->next = newNode;
        temp->prev = newNode;
        size++;
    }

    /*
    Delete from beginning
    Time Complexity: O(1)
    */
    void deleteFromBeginning() {
        if (head == nullptr) {
            throw underflow_error("List is empty");
        }

        DoublyNode<T>* temp = head;

        if (head == tail) {
            head = tail = nullptr;
        } else {
            head = head->next;
            head->prev = nullptr;
        }

        delete temp;
        size--;
    }

    /*
    Delete from end
    Time Complexity: O(1)
    */
    void deleteFromEnd() {
        if (tail == nullptr) {
            throw underflow_error("List is empty");
        }

        DoublyNode<T>* temp = tail;

        if (head == tail) {
            head = tail = nullptr;
        } else {
            tail = tail->prev;
            tail->next = nullptr;
        }

        delete temp;
        size--;
    }

    /*
    Delete at position
    Time Complexity: O(n)
    */
    void deleteAtPosition(int position) {
        if (position < 0 || position >= size) {
            throw out_of_range("Invalid position");
        }

        if (position == 0) {
            deleteFromBeginning();
            return;
        }

        if (position == size - 1) {
            deleteFromEnd();
            return;
        }

        DoublyNode<T>* temp = head;

        for (int i = 0; i < position; ++i) {
            temp = temp->next;
        }

        temp->prev->next = temp->next;
        temp->next->prev = temp->prev;
        delete temp;
        size--;
    }

    /*
    Delete by value
    Time Complexity: O(n)
    */
    void deleteByValue(T value) {
        DoublyNode<T>* temp = head;

        while (temp != nullptr) {
            if (temp->data == value) {
                if (temp == head) {
                    deleteFromBeginning();
                } else if (temp == tail) {
                    deleteFromEnd();
                } else {
                    temp->prev->next = temp->next;
                    temp->next->prev = temp->prev;
                    delete temp;
                    size--;
                }
                return;
            }
            temp = temp->next;
        }
    }

    /*
    Search for value
    Time Complexity: O(n)
    */
    bool search(T value) const {
        DoublyNode<T>* temp = head;
        while (temp != nullptr) {
            if (temp->data == value) {
                return true;
            }
            temp = temp->next;
        }
        return false;
    }

    /*
    Get element at position
    Time Complexity: O(n)
    */
    T get(int position) const {
        if (position < 0 || position >= size) {
            throw out_of_range("Invalid position");
        }

        DoublyNode<T>* temp = head;
        for (int i = 0; i < position; ++i) {
            temp = temp->next;
        }
        return temp->data;
    }

    /*
    Update element at position
    Time Complexity: O(n)
    */
    void update(int position, T data) {
        if (position < 0 || position >= size) {
            throw out_of_range("Invalid position");
        }

        DoublyNode<T>* temp = head;
        for (int i = 0; i < position; ++i) {
            temp = temp->next;
        }
        temp->data = data;
    }

    // ==================== UTILITY FUNCTIONS ====================

    /*
    Get size
    Time Complexity: O(1)
    */
    int getSize() const {
        return size;
    }

    /*
    Check if empty
    Time Complexity: O(1)
    */
    bool isEmpty() const {
        return head == nullptr;
    }

    /*
    Clear the list
    Time Complexity: O(n)
    */
    void clear() {
        while (head != nullptr) {
            DoublyNode<T>* temp = head;
            head = head->next;
            delete temp;
        }
        tail = nullptr;
        size = 0;
    }

    /*
    Print the list forward
    Time Complexity: O(n)
    */
    void printForward() const {
        DoublyNode<T>* temp = head;
        while (temp != nullptr) {
            cout << temp->data;
            if (temp->next != nullptr) cout << " <-> ";
            temp = temp->next;
        }
        cout << endl;
    }

    /*
    Print the list backward
    Time Complexity: O(n)
    */
    void printBackward() const {
        DoublyNode<T>* temp = tail;
        while (temp != nullptr) {
            cout << temp->data;
            if (temp->prev != nullptr) cout << " <-> ";
            temp = temp->prev;
        }
        cout << endl;
    }

    // ==================== ADVANCED OPERATIONS ====================

    /*
    Reverse the list
    Time Complexity: O(n)
    Space Complexity: O(1)
    */
    void reverse() {
        DoublyNode<T>* current = head;
        DoublyNode<T>* temp = nullptr;

        while (current != nullptr) {
            temp = current->prev;
            current->prev = current->next;
            current->next = temp;
            current = current->prev;
        }

        if (temp != nullptr) {
            head = temp->prev;
        }

        swap(head, tail);
    }

    /*
    Find middle element
    Time Complexity: O(n)
    */
    T findMiddle() const {
        if (head == nullptr) {
            throw underflow_error("List is empty");
        }

        DoublyNode<T>* slow = head;
        DoublyNode<T>* fast = head;

        while (fast != nullptr && fast->next != nullptr) {
            slow = slow->next;
            fast = fast->next->next;
        }

        return slow->data;
    }

    /*
    Detect cycle
    Time Complexity: O(n)
    Space Complexity: O(1)
    */
    bool hasCycle() const {
        if (head == nullptr) return false;

        DoublyNode<T>* slow = head;
        DoublyNode<T>* fast = head;

        while (fast != nullptr && fast->next != nullptr) {
            slow = slow->next;
            fast = fast->next->next;

            if (slow == fast) {
                return true;
            }
        }

        return false;
    }

    /*
    Remove duplicates from sorted list
    Time Complexity: O(n)
    */
    void removeDuplicatesSorted() {
        if (head == nullptr) return;

        DoublyNode<T>* current = head;

        while (current->next != nullptr) {
            if (current->data == current->next->data) {
                DoublyNode<T>* temp = current->next;
                current->next = temp->next;
                if (temp->next != nullptr) {
                    temp->next->prev = current;
                } else {
                    tail = current;
                }
                delete temp;
                size--;
            } else {
                current = current->next;
            }
        }
    }

    /*
    Remove duplicates from unsorted list
    Time Complexity: O(n^2)
    */
    void removeDuplicatesUnsorted() {
        DoublyNode<T>* current = head;

        while (current != nullptr) {
            DoublyNode<T>* runner = current->next;

            while (runner != nullptr) {
                if (runner->data == current->data) {
                    DoublyNode<T>* temp = runner;
                    runner = runner->next;

                    if (temp->prev != nullptr) {
                        temp->prev->next = temp->next;
                    }
                    if (temp->next != nullptr) {
                        temp->next->prev = temp->prev;
                    } else {
                        tail = temp->prev;
                    }

                    delete temp;
                    size--;
                } else {
                    runner = runner->next;
                }
            }

            current = current->next;
        }
    }

    /*
    Merge two sorted lists
    Time Complexity: O(n + m)
    */
    static DoublyLinkedList<T> mergeSorted(const DoublyLinkedList<T>& list1,
                                          const DoublyLinkedList<T>& list2) {
        DoublyLinkedList<T> result;
        DoublyNode<T>* ptr1 = list1.head;
        DoublyNode<T>* ptr2 = list2.head;

        while (ptr1 != nullptr && ptr2 != nullptr) {
            if (ptr1->data <= ptr2->data) {
                result.insertAtEnd(ptr1->data);
                ptr1 = ptr1->next;
            } else {
                result.insertAtEnd(ptr2->data);
                ptr2 = ptr2->next;
            }
        }

        while (ptr1 != nullptr) {
            result.insertAtEnd(ptr1->data);
            ptr1 = ptr1->next;
        }

        while (ptr2 != nullptr) {
            result.insertAtEnd(ptr2->data);
            ptr2 = ptr2->next;
        }

        return result;
    }

    /*
    Check if palindrome
    Time Complexity: O(n)
    Space Complexity: O(1)
    */
    bool isPalindrome() const {
        if (head == nullptr) return true;

        DoublyNode<T>* left = head;
        DoublyNode<T>* right = tail;

        while (left != right && left->prev != right) {
            if (left->data != right->data) {
                return false;
            }
            left = left->next;
            right = right->prev;
        }

        return true;
    }

    /*
    Rotate list by k positions
    Time Complexity: O(n)
    */
    void rotate(int k) {
        if (head == nullptr || k == 0) return;

        k = k % size;
        if (k < 0) k += size;

        if (k == 0) return;

        // Find the kth node from end
        DoublyNode<T>* current = head;
        for (int i = 1; i < size - k; ++i) {
            current = current->next;
        }

        // New head and tail
        DoublyNode<T>* newHead = current->next;
        DoublyNode<T>* newTail = current;

        // Update pointers
        tail->next = head;
        head->prev = tail;

        newTail->next = nullptr;
        newHead->prev = nullptr;

        head = newHead;
        tail = newTail;
    }

    // ==================== SORTING ALGORITHMS ====================

    /*
    Bubble Sort for Doubly Linked List
    Time Complexity: O(n^2)
    */
    void bubbleSort() {
        if (head == nullptr) return;

        bool swapped;
        do {
            swapped = false;
            DoublyNode<T>* current = head;

            while (current->next != nullptr) {
                if (current->data > current->next->data) {
                    swap(current->data, current->next->data);
                    swapped = true;
                }
                current = current->next;
            }
        } while (swapped);
    }

    /*
    Quick Sort for Doubly Linked List
    Time Complexity: O(n log n) average
    */
    DoublyNode<T>* partition(DoublyNode<T>* low, DoublyNode<T>* high) {
        T pivot = high->data;
        DoublyNode<T>* i = low->prev;

        for (DoublyNode<T>* j = low; j != high; j = j->next) {
            if (j->data <= pivot) {
                i = (i == nullptr) ? low : i->next;
                swap(i->data, j->data);
            }
        }

        i = (i == nullptr) ? low : i->next;
        swap(i->data, high->data);
        return i;
    }

    void quickSortHelper(DoublyNode<T>* low, DoublyNode<T>* high) {
        if (high != nullptr && low != high && low != high->next) {
            DoublyNode<T>* p = partition(low, high);
            quickSortHelper(low, p->prev);
            quickSortHelper(p->next, high);
        }
    }

    void quickSort() {
        DoublyNode<T>* h = tail;
        quickSortHelper(head, h);
    }
};

// ==================== MAIN / DEMO ====================

int main() {
    cout << "=== Doubly Linked List Demo ===\n";

    DoublyLinkedList<int> list;

    // Insert elements
    cout << "Inserting elements at end: 10, 20, 30, 40, 50" << endl;
    list.insertAtEnd(10);
    list.insertAtEnd(20);
    list.insertAtEnd(30);
    list.insertAtEnd(40);
    list.insertAtEnd(50);

    cout << "List (forward): ";
    list.printForward();
    cout << "List (backward): ";
    list.printBackward();

    // Insert at beginning
    cout << "\nInserting 5 at beginning:" << endl;
    list.insertAtBeginning(5);
    cout << "List (forward): ";
    list.printForward();

    // Insert at position
    cout << "\nInserting 25 at position 3:" << endl;
    list.insertAtPosition(3, 25);
    cout << "List (forward): ";
    list.printForward();

    // Search
    cout << "\nSearching for 25: " << (list.search(25) ? "Found" : "Not found") << endl;

    // Get element
    cout << "\nElement at position 2: " << list.get(2) << endl;

    // Update element
    cout << "\nUpdating position 2 to 35:" << endl;
    list.update(2, 35);
    cout << "List (forward): ";
    list.printForward();

    // Find middle
    cout << "\nMiddle element: " << list.findMiddle() << endl;

    // Reverse
    cout << "\nReversing the list:" << endl;
    list.reverse();
    cout << "List (forward): ";
    list.printForward();

    // Rotate
    cout << "\nRotating list by 2 positions:" << endl;
    list.rotate(2);
    cout << "List (forward): ";
    list.printForward();

    // Sort
    cout << "\nSorting the list (quick sort):" << endl;
    list.quickSort();
    cout << "List (forward): ";
    list.printForward();

    // Remove duplicates
    cout << "\nAdding duplicates and removing them:" << endl;
    list.insertAtEnd(20);
    list.insertAtEnd(30);
    cout << "List with duplicates: ";
    list.printForward();
    list.removeDuplicatesUnsorted();
    cout << "After removing duplicates: ";
    list.printForward();

    // Check palindrome
    DoublyLinkedList<int> palList;
    palList.insertAtEnd(1);
    palList.insertAtEnd(2);
    palList.insertAtEnd(3);
    palList.insertAtEnd(2);
    palList.insertAtEnd(1);
    cout << "\nPalindrome check for [1,2,3,2,1]: " << (palList.isPalindrome() ? "Yes" : "No") << endl;

    // Merge two sorted lists
    DoublyLinkedList<int> list1, list2;
    list1.insertAtEnd(1);
    list1.insertAtEnd(3);
    list1.insertAtEnd(5);
    list2.insertAtEnd(2);
    list2.insertAtEnd(4);
    list2.insertAtEnd(6);

    cout << "\nMerging [1,3,5] and [2,4,6]:" << endl;
    DoublyLinkedList<int> merged = DoublyLinkedList<int>::mergeSorted(list1, list2);
    cout << "Merged list: ";
    merged.printForward();

    return 0;
}