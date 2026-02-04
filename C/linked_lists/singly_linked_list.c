#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

/*
 * PSEUDOCODE: Create Node
 * -----------------------
 * CREATE_NODE(data):
 *   newNode ← allocate memory for Node
 *   newNode.data ← data
 *   newNode.next ← NULL
 *   return newNode
 */
Node* createNode(int data) {
    Node *newNode = (Node *)malloc(sizeof(Node));
    newNode->data = data;
    newNode->next = NULL;
    return newNode;
}

/*
 * PSEUDOCODE: Insert at Head - O(1)
 * ----------------------------------
 * INSERT_AT_HEAD(head, data):
 *   newNode ← CREATE_NODE(data)
 *   newNode.next ← head
 *   head ← newNode
 */
void insertAtHead(Node **head, int data) {
    Node *newNode = createNode(data);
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
}

/*
 * PSEUDOCODE: Insert at Position - O(n)
 * --------------------------------------
 * INSERT_AT_POSITION(head, data, position):
 *   if position = 0 then
 *     INSERT_AT_HEAD(head, data)
 *     return
 *   end if
 *   newNode ← CREATE_NODE(data)
 *   temp ← head
 *   for i ← 0 to position-2 do
 *     if temp = NULL then return "Position out of bounds"
 *     temp ← temp.next
 *   end for
 *   newNode.next ← temp.next
 *   temp.next ← newNode
 */
void insertAtPosition(Node **head, int data, int position) {
    if (position == 0) {
        insertAtHead(head, data);
        return;
    }
    Node *newNode = createNode(data);
    Node *temp = *head;
    for (int i = 0; i < position - 1 && temp != NULL; i++) {
        temp = temp->next;
    }
    if (temp == NULL) {
        printf("Position out of bounds\n");
        free(newNode);
        return;
    }
    newNode->next = temp->next;
    temp->next = newNode;
}

/*
 * PSEUDOCODE: Delete from Head - O(1)
 * ------------------------------------
 * DELETE_FROM_HEAD(head):
 *   if head = NULL then
 *     return "List is empty"
 *   end if
 *   temp ← head
 *   head ← head.next
 *   free(temp)
 */
void deleteFromHead(Node **head) {
    if (*head == NULL) {
        printf("List is empty\n");
        return;
    }
    Node *temp = *head;
    *head = (*head)->next;
    free(temp);
}

/*
 * PSEUDOCODE: Delete from Tail - O(n)
 * ------------------------------------
 * DELETE_FROM_TAIL(head):
 *   if head = NULL then
 *     return "List is empty"
 *   end if
 *   if head.next = NULL then
 *     free(head)
 *     head ← NULL
 *     return
 *   end if
 *   temp ← head
 *   while temp.next.next ≠ NULL do
 *     temp ← temp.next
 *   end while
 *   free(temp.next)
 *   temp.next ← NULL
 */
void deleteFromTail(Node **head) {
    if (*head == NULL) {
        printf("List is empty\n");
        return;
    }
    if ((*head)->next == NULL) {
        free(*head);
        *head = NULL;
        return;
    }
    Node *temp = *head;
    while (temp->next->next != NULL) {
        temp = temp->next;
    }
    free(temp->next);
    temp->next = NULL;
}

/*
 * PSEUDOCODE: Delete Value - O(n)
 * --------------------------------
 * DELETE_VALUE(head, value):
 *   if head = NULL then return
 *   if head.data = value then
 *     DELETE_FROM_HEAD(head)
 *     return
 *   end if
 *   temp ← head
 *   while temp.next ≠ NULL AND temp.next.data ≠ value do
 *     temp ← temp.next
 *   end while
 *   if temp.next ≠ NULL then
 *     toDelete ← temp.next
 *     temp.next ← temp.next.next
 *     free(toDelete)
 *   end if
 */
void deleteValue(Node **head, int value) {
    if (*head == NULL) return;
    
    if ((*head)->data == value) {
        deleteFromHead(head);
        return;
    }
    
    Node *temp = *head;
    while (temp->next != NULL && temp->next->data != value) {
        temp = temp->next;
    }
    
    if (temp->next != NULL) {
        Node *toDelete = temp->next;
        temp->next = temp->next->next;
        free(toDelete);
    }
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
 * PSEUDOCODE: Reverse Linked List - O(n)
 * ---------------------------------------
 * REVERSE(head):
 *   prev ← NULL
 *   current ← head
 *   while current ≠ NULL do
 *     next ← current.next
 *     current.next ← prev
 *     prev ← current
 *     current ← next
 *   end while
 *   head ← prev
 */
void reverse(Node **head) {
    Node *prev = NULL, *current = *head, *next = NULL;
    while (current != NULL) {
        next = current->next;
        current->next = prev;
        prev = current;
        current = next;
    }
    *head = prev;
}

/*
 * PSEUDOCODE: Find Middle (Floyd's Tortoise) - O(n)
 * --------------------------------------------------
 * FIND_MIDDLE(head):
 *   if head = NULL then return NULL
 *   slow ← head
 *   fast ← head
 *   while fast ≠ NULL AND fast.next ≠ NULL do
 *     slow ← slow.next        // Move 1 step
 *     fast ← fast.next.next   // Move 2 steps
 *   end while
 *   return slow
 */
Node* findMiddle(Node *head) {
    if (head == NULL) return NULL;
    Node *slow = head, *fast = head;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}

/*
 * PSEUDOCODE: Detect Cycle (Floyd's Algorithm) - O(n)
 * ----------------------------------------------------
 * HAS_CYCLE(head):
 *   if head = NULL then return false
 *   slow ← head
 *   fast ← head
 *   while fast ≠ NULL AND fast.next ≠ NULL do
 *     slow ← slow.next
 *     fast ← fast.next.next
 *     if slow = fast then
 *       return true
 *     end if
 *   end while
 *   return false
 */
int hasCycle(Node *head) {
    if (head == NULL) return 0;
    Node *slow = head, *fast = head;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return 1;
    }
    return 0;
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
 * PSEUDOCODE: Print List - O(n)
 * ------------------------------
 * PRINT_LIST(head):
 *   temp ← head
 *   while temp ≠ NULL do
 *     print temp.data
 *     temp ← temp.next
 *   end while
 */
void printList(Node *head) {
    Node *temp = head;
    while (temp != NULL) {
        printf("%d -> ", temp->data);
        temp = temp->next;
    }
    printf("NULL\n");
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
    insertAtPosition(&head, 15, 2);

    printf("Linked List: ");
    printList(head);

    printf("Length: %d\n", getLength(head));
    printf("Middle element: %d\n", findMiddle(head)->data);

    printf("Reversing list...\n");
    reverse(&head);
    printf("Reversed List: ");
    printList(head);

    printf("Has cycle: %s\n", hasCycle(head) ? "Yes" : "No");

    freeList(&head);
    return 0;
}
