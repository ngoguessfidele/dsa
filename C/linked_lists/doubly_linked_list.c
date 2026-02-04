#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *prev;
    struct Node *next;
} Node;

/*
 * PSEUDOCODE: Create Node
 * -----------------------
 * CREATE_NODE(data):
 *   newNode ← allocate memory for Node
 *   newNode.data ← data
 *   newNode.prev ← NULL
 *   newNode.next ← NULL
 *   return newNode
 */
Node* createNode(int data) {
    Node *newNode = (Node *)malloc(sizeof(Node));
    newNode->data = data;
    newNode->prev = NULL;
    newNode->next = NULL;
    return newNode;
}

/*
 * PSEUDOCODE: Insert at Head - O(1)
 * ----------------------------------
 * INSERT_AT_HEAD(head, data):
 *   newNode ← CREATE_NODE(data)
 *   if head ≠ NULL then
 *     head.prev ← newNode
 *   end if
 *   newNode.next ← head
 *   head ← newNode
 */
void insertAtHead(Node **head, int data) {
    Node *newNode = createNode(data);
    if (*head != NULL) {
        (*head)->prev = newNode;
    }
    newNode->next = *head;
    *head = newNode;
}

/*
 * PSEUDOCODE: Insert at Tail - O(n)
 * ----------------------------------
 * INSERT_AT_TAIL(head, data):
 *   newNode ← CREATE_NODE(data)
 *   if head = NULL then
 *     head ← newNode
 *     return
 *   end if
 *   temp ← head
 *   while temp.next ≠ NULL do
 *     temp ← temp.next
 *   end while
 *   temp.next ← newNode
 *   newNode.prev ← temp
 */
void insertAtTail(Node **head, int data) {
    Node *newNode = createNode(data);
    if (*head == NULL) {
        *head = newNode;
        return;
    }
    Node *temp = *head;
    while (temp->next != NULL) {
        temp = temp->next;
    }
    temp->next = newNode;
    newNode->prev = temp;
}

/*
 * PSEUDOCODE: Insert After Node - O(1)
 * -------------------------------------
 * INSERT_AFTER(prevNode, data):
 *   if prevNode = NULL then return error
 *   newNode ← CREATE_NODE(data)
 *   newNode.next ← prevNode.next
 *   newNode.prev ← prevNode
 *   prevNode.next ← newNode
 *   if newNode.next ≠ NULL then
 *     newNode.next.prev ← newNode
 *   end if
 */
void insertAfter(Node *prevNode, int data) {
    if (prevNode == NULL) {
        printf("Previous node cannot be NULL\n");
        return;
    }
    Node *newNode = createNode(data);
    newNode->next = prevNode->next;
    newNode->prev = prevNode;
    prevNode->next = newNode;
    if (newNode->next != NULL) {
        newNode->next->prev = newNode;
    }
}

/*
 * PSEUDOCODE: Delete from Head - O(1)
 * ------------------------------------
 * DELETE_FROM_HEAD(head):
 *   if head = NULL then return "List is empty"
 *   temp ← head
 *   head ← head.next
 *   if head ≠ NULL then
 *     head.prev ← NULL
 *   end if
 *   free(temp)
 */
void deleteFromHead(Node **head) {
    if (*head == NULL) {
        printf("List is empty\n");
        return;
    }
    Node *temp = *head;
    *head = (*head)->next;
    if (*head != NULL) {
        (*head)->prev = NULL;
    }
    free(temp);
}

/*
 * PSEUDOCODE: Delete from Tail - O(n)
 * ------------------------------------
 * DELETE_FROM_TAIL(head):
 *   if head = NULL then return "List is empty"
 *   temp ← head
 *   if temp.next = NULL then
 *     head ← NULL
 *     free(temp)
 *     return
 *   end if
 *   while temp.next ≠ NULL do
 *     temp ← temp.next
 *   end while
 *   temp.prev.next ← NULL
 *   free(temp)
 */
void deleteFromTail(Node **head) {
    if (*head == NULL) {
        printf("List is empty\n");
        return;
    }
    Node *temp = *head;
    if (temp->next == NULL) {
        *head = NULL;
        free(temp);
        return;
    }
    while (temp->next != NULL) {
        temp = temp->next;
    }
    temp->prev->next = NULL;
    free(temp);
}

/*
 * PSEUDOCODE: Delete Node - O(1)
 * -------------------------------
 * DELETE_NODE(head, del):
 *   if head = NULL OR del = NULL then return
 *   if head = del then
 *     head ← del.next
 *   end if
 *   if del.next ≠ NULL then
 *     del.next.prev ← del.prev
 *   end if
 *   if del.prev ≠ NULL then
 *     del.prev.next ← del.next
 *   end if
 *   free(del)
 */
void deleteNode(Node **head, Node *del) {
    if (*head == NULL || del == NULL) return;
    
    if (*head == del) {
        *head = del->next;
    }
    if (del->next != NULL) {
        del->next->prev = del->prev;
    }
    if (del->prev != NULL) {
        del->prev->next = del->next;
    }
    free(del);
}

/*
 * PSEUDOCODE: Search - O(n)
 * --------------------------
 * SEARCH(head, value):
 *   temp ← head
 *   while temp ≠ NULL do
 *     if temp.data = value then
 *       return temp
 *     end if
 *     temp ← temp.next
 *   end while
 *   return NULL
 */
Node* search(Node *head, int value) {
    Node *temp = head;
    while (temp != NULL) {
        if (temp->data == value) {
            return temp;
        }
        temp = temp->next;
    }
    return NULL;
}

/*
 * PSEUDOCODE: Reverse Doubly Linked List - O(n)
 * ----------------------------------------------
 * REVERSE(head):
 *   temp ← NULL
 *   current ← head
 *   while current ≠ NULL do
 *     temp ← current.prev
 *     current.prev ← current.next  // Swap prev and next
 *     current.next ← temp
 *     current ← current.prev       // Move to next (which is now prev)
 *   end while
 *   if temp ≠ NULL then
 *     head ← temp.prev
 *   end if
 */
void reverse(Node **head) {
    Node *temp = NULL;
    Node *current = *head;
    
    while (current != NULL) {
        temp = current->prev;
        current->prev = current->next;
        current->next = temp;
        current = current->prev;
    }
    
    if (temp != NULL) {
        *head = temp->prev;
    }
}

/*
 * PSEUDOCODE: Print Forward - O(n)
 * ---------------------------------
 * PRINT_FORWARD(head):
 *   temp ← head
 *   while temp ≠ NULL do
 *     print temp.data
 *     temp ← temp.next
 *   end while
 */
void printForward(Node *head) {
    Node *temp = head;
    printf("Forward: ");
    while (temp != NULL) {
        printf("%d <-> ", temp->data);
        temp = temp->next;
    }
    printf("NULL\n");
}

/*
 * PSEUDOCODE: Print Backward - O(n)
 * ----------------------------------
 * PRINT_BACKWARD(head):
 *   if head = NULL then return
 *   temp ← head
 *   while temp.next ≠ NULL do
 *     temp ← temp.next
 *   end while
 *   while temp ≠ NULL do
 *     print temp.data
 *     temp ← temp.prev
 *   end while
 */
void printBackward(Node *head) {
    if (head == NULL) return;
    
    Node *temp = head;
    while (temp->next != NULL) {
        temp = temp->next;
    }
    
    printf("Backward: ");
    while (temp != NULL) {
        printf("%d <-> ", temp->data);
        temp = temp->prev;
    }
    printf("NULL\n");
}

/*
 * PSEUDOCODE: Get Length - O(n)
 * ------------------------------
 * GET_LENGTH(head):
 *   count ← 0
 *   temp ← head
 *   while temp ≠ NULL do
 *     count ← count + 1
 *     temp ← temp.next
 *   end while
 *   return count
 */
int getLength(Node *head) {
    int count = 0;
    Node *temp = head;
    while (temp != NULL) {
        count++;
        temp = temp->next;
    }
    return count;
}

/*
 * PSEUDOCODE: Free List - O(n)
 * -----------------------------
 * FREE_LIST(head):
 *   while head ≠ NULL do
 *     temp ← head
 *     head ← head.next
 *     free(temp)
 *   end while
 */
void freeList(Node **head) {
    Node *temp;
    while (*head != NULL) {
        temp = *head;
        *head = (*head)->next;
        free(temp);
    }
}

int main() {
    Node *head = NULL;

    insertAtTail(&head, 10);
    insertAtTail(&head, 20);
    insertAtTail(&head, 30);
    insertAtHead(&head, 5);

    printf("Doubly Linked List:\n");
    printForward(head);
    printBackward(head);

    printf("Length: %d\n", getLength(head));

    printf("\nReversing list...\n");
    reverse(&head);
    printForward(head);
    printBackward(head);

    freeList(&head);
    return 0;
}
