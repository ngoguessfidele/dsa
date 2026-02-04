/*
Singly Linked List Implementation in C++

This file contains a complete implementation of singly linked list
with various operations and algorithms.
*/

#include <iostream>
#include <stdexcept>

using namespace std;

// ==================== NODE CLASS ====================

template <typename T>
class Node {
public:
    T data;
    Node* next;

    Node(T val) : data(val), next(nullptr) {}
};

// ==================== SINGLY LINKED LIST CLASS ====================

template <typename T>
class SinglyLinkedList {
private:
    Node<T>* head;
    int size;

public:
    // Constructor
    SinglyLinkedList() : head(nullptr), size(0) {}

    // Destructor
    ~SinglyLinkedList() {
        clear();
    }

    // ==================== BASIC OPERATIONS ====================

    /*
    Insert at beginning
    Time Complexity: O(1)
    */
    void insertAtBeginning(T data) {
        Node<T>* newNode = new Node<T>(data);
        newNode->next = head;
        head = newNode;
        size++;
    }

    /*
    Insert at end
    Time Complexity: O(n)
    */
    void insertAtEnd(T data) {
        Node<T>* newNode = new Node<T>(data);

        if (head == nullptr) {
            head = newNode;
        } else {
            Node<T>* temp = head;
            while (temp->next != nullptr) {
                temp = temp->next;
            }
            temp->next = newNode;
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

        Node<T>* newNode = new Node<T>(data);
        Node<T>* temp = head;

        for (int i = 0; i < position - 1; ++i) {
            temp = temp->next;
        }

        newNode->next = temp->next;
        temp->next = newNode;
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

        Node<T>* temp = head;
        head = head->next;
        delete temp;
        size--;
    }

    /*
    Delete from end
    Time Complexity: O(n)
    */
    void deleteFromEnd() {
        if (head == nullptr) {
            throw underflow_error("List is empty");
        }

        if (head->next == nullptr) {
            delete head;
            head = nullptr;
        } else {
            Node<T>* temp = head;
            while (temp->next->next != nullptr) {
                temp = temp->next;
            }
            delete temp->next;
            temp->next = nullptr;
        }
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

        Node<T>* temp = head;
        for (int i = 0; i < position - 1; ++i) {
            temp = temp->next;
        }

        Node<T>* nodeToDelete = temp->next;
        temp->next = nodeToDelete->next;
        delete nodeToDelete;
        size--;
    }

    /*
    Delete by value
    Time Complexity: O(n)
    */
    void deleteByValue(T value) {
        if (head == nullptr) return;

        if (head->data == value) {
            deleteFromBeginning();
            return;
        }

        Node<T>* temp = head;
        while (temp->next != nullptr && temp->next->data != value) {
            temp = temp->next;
        }

        if (temp->next != nullptr) {
            Node<T>* nodeToDelete = temp->next;
            temp->next = nodeToDelete->next;
            delete nodeToDelete;
            size--;
        }
    }

    /*
    Search for value
    Time Complexity: O(n)
    */
    bool search(T value) const {
        Node<T>* temp = head;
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

        Node<T>* temp = head;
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

        Node<T>* temp = head;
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
            Node<T>* temp = head;
            head = head->next;
            delete temp;
        }
        size = 0;
    }

    /*
    Print the list
    Time Complexity: O(n)
    */
    void print() const {
        Node<T>* temp = head;
        while (temp != nullptr) {
            cout << temp->data;
            if (temp->next != nullptr) cout << " -> ";
            temp = temp->next;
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
        Node<T>* prev = nullptr;
        Node<T>* current = head;
        Node<T>* next = nullptr;

        while (current != nullptr) {
            next = current->next;
            current->next = prev;
            prev = current;
            current = next;
        }

        head = prev;
    }

    /*
    Find middle element
    Time Complexity: O(n)
    */
    T findMiddle() const {
        if (head == nullptr) {
            throw underflow_error("List is empty");
        }

        Node<T>* slow = head;
        Node<T>* fast = head;

        while (fast != nullptr && fast->next != nullptr) {
            slow = slow->next;
            fast = fast->next->next;
        }

        return slow->data;
    }

    /*
    Detect cycle (Floyd's Cycle Detection)
    Time Complexity: O(n)
    Space Complexity: O(1)
    */
    bool hasCycle() const {
        if (head == nullptr) return false;

        Node<T>* slow = head;
        Node<T>* fast = head;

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

        Node<T>* current = head;

        while (current->next != nullptr) {
            if (current->data == current->next->data) {
                Node<T>* temp = current->next;
                current->next = current->next->next;
                delete temp;
                size--;
            } else {
                current = current->next;
            }
        }
    }

    /*
    Remove duplicates from unsorted list
    Time Complexity: O(n^2) - can be optimized with hash set
    */
    void removeDuplicatesUnsorted() {
        if (head == nullptr) return;

        Node<T>* current = head;

        while (current != nullptr) {
            Node<T>* runner = current;

            while (runner->next != nullptr) {
                if (runner->next->data == current->data) {
                    Node<T>* temp = runner->next;
                    runner->next = runner->next->next;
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
    static SinglyLinkedList<T> mergeSorted(const SinglyLinkedList<T>& list1,
                                          const SinglyLinkedList<T>& list2) {
        SinglyLinkedList<T> result;
        Node<T>* ptr1 = list1.head;
        Node<T>* ptr2 = list2.head;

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
    Space Complexity: O(n) - can be optimized to O(1) with reversal
    */
    bool isPalindrome() const {
        if (head == nullptr) return true;

        // Find middle
        Node<T>* slow = head;
        Node<T>* fast = head;
        while (fast != nullptr && fast->next != nullptr) {
            slow = slow->next;
            fast = fast->next->next;
        }

        // Reverse second half
        Node<T>* prev = nullptr;
        Node<T>* current = slow;
        Node<T>* next = nullptr;

        while (current != nullptr) {
            next = current->next;
            current->next = prev;
            prev = current;
            current = next;
        }

        // Compare
        Node<T>* first = head;
        Node<T>* second = prev;
        bool result = true;

        while (second != nullptr) {
            if (first->data != second->data) {
                result = false;
                break;
            }
            first = first->next;
            second = second->next;
        }

        // Restore the list (optional)
        // Reverse the second half back

        return result;
    }

    // ==================== SORTING ALGORITHMS ====================

    /*
    Bubble Sort for Linked List
    Time Complexity: O(n^2)
    */
    void bubbleSort() {
        if (head == nullptr) return;

        bool swapped;
        do {
            swapped = false;
            Node<T>* current = head;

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
    Selection Sort for Linked List
    Time Complexity: O(n^2)
    */
    void selectionSort() {
        Node<T>* current = head;

        while (current != nullptr) {
            Node<T>* minNode = current;
            Node<T>* temp = current->next;

            while (temp != nullptr) {
                if (temp->data < minNode->data) {
                    minNode = temp;
                }
                temp = temp->next;
            }

            if (minNode != current) {
                swap(current->data, minNode->data);
            }

            current = current->next;
        }
    }

    /*
    Insertion Sort for Linked List
    Time Complexity: O(n^2)
    */
    void insertionSort() {
        if (head == nullptr) return;

        Node<T>* sorted = nullptr;
        Node<T>* current = head;

        while (current != nullptr) {
            Node<T>* next = current->next;

            // Insert current into sorted list
            if (sorted == nullptr || sorted->data >= current->data) {
                current->next = sorted;
                sorted = current;
            } else {
                Node<T>* temp = sorted;
                while (temp->next != nullptr && temp->next->data < current->data) {
                    temp = temp->next;
                }
                current->next = temp->next;
                temp->next = current;
            }

            current = next;
        }

        head = sorted;
    }
};

// ==================== MAIN / DEMO ====================

int main() {
    cout << "=== Singly Linked List Demo ===\n";

    SinglyLinkedList<int> list;

    // Insert elements
    cout << "Inserting elements at end: 10, 20, 30, 40, 50" << endl;
    list.insertAtEnd(10);
    list.insertAtEnd(20);
    list.insertAtEnd(30);
    list.insertAtEnd(40);
    list.insertAtEnd(50);

    cout << "List: ";
    list.print();

    // Insert at beginning
    cout << "\nInserting 5 at beginning:" << endl;
    list.insertAtBeginning(5);
    cout << "List: ";
    list.print();

    // Insert at position
    cout << "\nInserting 25 at position 3:" << endl;
    list.insertAtPosition(3, 25);
    cout << "List: ";
    list.print();

    // Search
    cout << "\nSearching for 25: " << (list.search(25) ? "Found" : "Not found") << endl;
    cout << "Searching for 100: " << (list.search(100) ? "Found" : "Not found") << endl;

    // Get element
    cout << "\nElement at position 2: " << list.get(2) << endl;

    // Update element
    cout << "\nUpdating position 2 to 35:" << endl;
    list.update(2, 35);
    cout << "List: ";
    list.print();

    // Find middle
    cout << "\nMiddle element: " << list.findMiddle() << endl;

    // Reverse
    cout << "\nReversing the list:" << endl;
    list.reverse();
    cout << "List: ";
    list.print();

    // Sort
    cout << "\nSorting the list (insertion sort):" << endl;
    list.insertionSort();
    cout << "List: ";
    list.print();

    // Remove duplicates (add some duplicates first)
    cout << "\nAdding duplicates and removing them:" << endl;
    list.insertAtEnd(20);
    list.insertAtEnd(30);
    list.insertAtEnd(20);
    cout << "List with duplicates: ";
    list.print();
    list.removeDuplicatesUnsorted();
    cout << "After removing duplicates: ";
    list.print();

    // Check palindrome
    SinglyLinkedList<int> palList;
    palList.insertAtEnd(1);
    palList.insertAtEnd(2);
    palList.insertAtEnd(3);
    palList.insertAtEnd(2);
    palList.insertAtEnd(1);
    cout << "\nPalindrome check for [1,2,3,2,1]: " << (palList.isPalindrome() ? "Yes" : "No") << endl;

    // Merge two sorted lists
    SinglyLinkedList<int> list1, list2;
    list1.insertAtEnd(1);
    list1.insertAtEnd(3);
    list1.insertAtEnd(5);
    list2.insertAtEnd(2);
    list2.insertAtEnd(4);
    list2.insertAtEnd(6);

    cout << "\nMerging [1,3,5] and [2,4,6]:" << endl;
    SinglyLinkedList<int> merged = SinglyLinkedList<int>::mergeSorted(list1, list2);
    cout << "Merged list: ";
    merged.print();

    return 0;
}