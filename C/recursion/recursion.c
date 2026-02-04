#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// ==================== FACTORIAL ====================

/**
 * Calculate factorial of n
 * Time Complexity: O(n)
 * Space Complexity: O(n) due to recursion stack
 */
long long factorial(int n) {
    if (n < 0) return -1;  // Error case
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

// ==================== FIBONACCI ====================

/**
 * Calculate nth Fibonacci number (naive recursive)
 * Time Complexity: O(2^n)
 * Space Complexity: O(n)
 */
long long fibonacci(int n) {
    if (n < 0) return -1;
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

/**
 * Fibonacci with memoization
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
long long fibonacciMemo(int n, long long* memo) {
    if (n < 0) return -1;
    if (n <= 1) return n;
    if (memo[n] != -1) return memo[n];
    memo[n] = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo);
    return memo[n];
}

// ==================== BINARY SEARCH ====================

/**
 * Recursive binary search
 * Time Complexity: O(log n)
 * Space Complexity: O(log n)
 */
int binarySearchRecursive(int arr[], int left, int right, int target) {
    if (left > right) return -1;
    
    int mid = left + (right - left) / 2;
    
    if (arr[mid] == target) return mid;
    if (arr[mid] > target) return binarySearchRecursive(arr, left, mid - 1, target);
    return binarySearchRecursive(arr, mid + 1, right, target);
}

// ==================== POWER ====================

/**
 * Calculate base^exponent using recursion
 * Time Complexity: O(log n) - using fast exponentiation
 * Space Complexity: O(log n)
 */
long long power(long long base, int exponent) {
    if (exponent == 0) return 1;
    if (exponent < 0) return 0;  // For simplicity, not handling negative exponents
    
    long long half = power(base, exponent / 2);
    if (exponent % 2 == 0) {
        return half * half;
    } else {
        return base * half * half;
    }
}

// ==================== GCD (Greatest Common Divisor) ====================

/**
 * Calculate GCD using Euclidean algorithm
 * Time Complexity: O(log(min(a, b)))
 * Space Complexity: O(log(min(a, b)))
 */
int gcd(int a, int b) {
    if (b == 0) return a;
    return gcd(b, a % b);
}

/**
 * Calculate LCM using GCD
 */
int lcm(int a, int b) {
    return (a / gcd(a, b)) * b;
}

// ==================== SUM OF ARRAY ====================

/**
 * Recursive sum of array elements
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
int sumArray(int arr[], int n) {
    if (n <= 0) return 0;
    return arr[n - 1] + sumArray(arr, n - 1);
}

// ==================== REVERSE STRING ====================

/**
 * Reverse a string recursively
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
void reverseString(char* str, int start, int end) {
    if (start >= end) return;
    
    char temp = str[start];
    str[start] = str[end];
    str[end] = temp;
    
    reverseString(str, start + 1, end - 1);
}

// ==================== PALINDROME CHECK ====================

/**
 * Check if string is palindrome
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
int isPalindrome(char* str, int start, int end) {
    if (start >= end) return 1;
    if (str[start] != str[end]) return 0;
    return isPalindrome(str, start + 1, end - 1);
}

// ==================== TOWER OF HANOI ====================

/**
 * Solve Tower of Hanoi puzzle
 * Time Complexity: O(2^n)
 * Space Complexity: O(n)
 */
void towerOfHanoi(int n, char from, char to, char aux) {
    if (n == 0) return;
    
    towerOfHanoi(n - 1, from, aux, to);
    printf("Move disk %d from %c to %c\n", n, from, to);
    towerOfHanoi(n - 1, aux, to, from);
}

// ==================== PERMUTATIONS ====================

/**
 * Swap two characters
 */
void swap(char* a, char* b) {
    char temp = *a;
    *a = *b;
    *b = temp;
}

/**
 * Generate all permutations of a string
 * Time Complexity: O(n! * n)
 * Space Complexity: O(n)
 */
void permutations(char* str, int left, int right) {
    if (left == right) {
        printf("%s\n", str);
        return;
    }
    
    for (int i = left; i <= right; i++) {
        swap(&str[left], &str[i]);
        permutations(str, left + 1, right);
        swap(&str[left], &str[i]);  // backtrack
    }
}

// ==================== SUBSETS ====================

/**
 * Generate all subsets of an array
 * Time Complexity: O(2^n)
 * Space Complexity: O(n)
 */
void subsets(int arr[], int n, int index, int subset[], int subsetSize) {
    // Print current subset
    printf("{ ");
    for (int i = 0; i < subsetSize; i++) {
        printf("%d ", subset[i]);
    }
    printf("}\n");
    
    for (int i = index; i < n; i++) {
        subset[subsetSize] = arr[i];
        subsets(arr, n, i + 1, subset, subsetSize + 1);
    }
}

// ==================== MERGE SORT ====================

/**
 * Merge two sorted subarrays
 */
void merge(int arr[], int left, int mid, int right) {
    int n1 = mid - left + 1;
    int n2 = right - mid;
    
    int* L = (int*)malloc(n1 * sizeof(int));
    int* R = (int*)malloc(n2 * sizeof(int));
    
    for (int i = 0; i < n1; i++) L[i] = arr[left + i];
    for (int j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];
    
    int i = 0, j = 0, k = left;
    
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) {
            arr[k++] = L[i++];
        } else {
            arr[k++] = R[j++];
        }
    }
    
    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];
    
    free(L);
    free(R);
}

/**
 * Recursive merge sort
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 */
void mergeSort(int arr[], int left, int right) {
    if (left >= right) return;
    
    int mid = left + (right - left) / 2;
    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);
    merge(arr, left, mid, right);
}

// ==================== QUICK SORT ====================

/**
 * Partition function for quick sort
 */
int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
    
    int temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    
    return i + 1;
}

/**
 * Recursive quick sort
 * Time Complexity: O(n log n) average, O(n^2) worst
 * Space Complexity: O(log n)
 */
void quickSort(int arr[], int low, int high) {
    if (low >= high) return;
    
    int pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
}

// ==================== N-QUEENS PROBLEM ====================

/**
 * Check if a queen can be placed at board[row][col]
 */
int isSafe(int** board, int row, int col, int n) {
    // Check row on left side
    for (int i = 0; i < col; i++) {
        if (board[row][i]) return 0;
    }
    
    // Check upper diagonal on left side
    for (int i = row, j = col; i >= 0 && j >= 0; i--, j--) {
        if (board[i][j]) return 0;
    }
    
    // Check lower diagonal on left side
    for (int i = row, j = col; i < n && j >= 0; i++, j--) {
        if (board[i][j]) return 0;
    }
    
    return 1;
}

/**
 * Solve N-Queens problem using backtracking
 * Time Complexity: O(n!)
 * Space Complexity: O(n^2)
 */
int solveNQueens(int** board, int col, int n) {
    if (col >= n) return 1;
    
    for (int i = 0; i < n; i++) {
        if (isSafe(board, i, col, n)) {
            board[i][col] = 1;
            
            if (solveNQueens(board, col + 1, n)) {
                return 1;
            }
            
            board[i][col] = 0;  // backtrack
        }
    }
    
    return 0;
}

// ==================== FLOOD FILL ====================

/**
 * Flood fill algorithm (like paint bucket tool)
 * Time Complexity: O(m * n)
 * Space Complexity: O(m * n)
 */
void floodFill(int** image, int rows, int cols, int row, int col, int oldColor, int newColor) {
    if (row < 0 || row >= rows || col < 0 || col >= cols) return;
    if (image[row][col] != oldColor) return;
    if (oldColor == newColor) return;
    
    image[row][col] = newColor;
    
    floodFill(image, rows, cols, row + 1, col, oldColor, newColor);
    floodFill(image, rows, cols, row - 1, col, oldColor, newColor);
    floodFill(image, rows, cols, row, col + 1, oldColor, newColor);
    floodFill(image, rows, cols, row, col - 1, oldColor, newColor);
}

// ==================== MAIN - DEMO ====================

int main() {
    printf("=== Recursive Algorithms Demo ===\n\n");
    
    // Factorial
    printf("Factorial of 5: %lld\n", factorial(5));
    
    // Fibonacci
    printf("Fibonacci(10): %lld\n", fibonacci(10));
    
    // Power
    printf("2^10: %lld\n", power(2, 10));
    
    // GCD
    printf("GCD(48, 18): %d\n", gcd(48, 18));
    
    // Binary Search
    int arr[] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
    int n = sizeof(arr) / sizeof(arr[0]);
    printf("Binary search for 7: index %d\n", binarySearchRecursive(arr, 0, n - 1, 7));
    
    // Sum of array
    printf("Sum of array: %d\n", sumArray(arr, n));
    
    // Palindrome
    char palindromeTest[] = "radar";
    printf("Is 'radar' palindrome? %s\n", isPalindrome(palindromeTest, 0, strlen(palindromeTest) - 1) ? "Yes" : "No");
    
    // Tower of Hanoi
    printf("\nTower of Hanoi (3 disks):\n");
    towerOfHanoi(3, 'A', 'C', 'B');
    
    // Permutations
    printf("\nPermutations of 'ABC':\n");
    char perm[] = "ABC";
    permutations(perm, 0, strlen(perm) - 1);
    
    // Merge Sort
    int sortArr[] = {64, 34, 25, 12, 22, 11, 90};
    int sortN = sizeof(sortArr) / sizeof(sortArr[0]);
    mergeSort(sortArr, 0, sortN - 1);
    printf("\nMerge sorted array: ");
    for (int i = 0; i < sortN; i++) printf("%d ", sortArr[i]);
    printf("\n");
    
    return 0;
}
