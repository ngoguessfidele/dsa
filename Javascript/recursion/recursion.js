// ==================== FACTORIAL ====================

/**
 * Calculate factorial of n
 * Time Complexity: O(n)
 * Space Complexity: O(n) due to recursion stack
 */
function factorial(n) {
    if (n < 0) return -1;
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

// ==================== FIBONACCI ====================

/**
 * Calculate nth Fibonacci number (naive recursive)
 * Time Complexity: O(2^n)
 * Space Complexity: O(n)
 */
function fibonacci(n) {
    if (n < 0) return -1;
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

/**
 * Fibonacci with memoization
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
function fibonacciMemo(n, memo = {}) {
    if (n < 0) return -1;
    if (n <= 1) return n;
    if (memo[n] !== undefined) return memo[n];
    memo[n] = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo);
    return memo[n];
}

// ==================== BINARY SEARCH ====================

/**
 * Recursive binary search
 * Time Complexity: O(log n)
 * Space Complexity: O(log n)
 */
function binarySearchRecursive(arr, target, left = 0, right = arr.length - 1) {
    if (left > right) return -1;
    
    const mid = Math.floor(left + (right - left) / 2);
    
    if (arr[mid] === target) return mid;
    if (arr[mid] > target) return binarySearchRecursive(arr, target, left, mid - 1);
    return binarySearchRecursive(arr, target, mid + 1, right);
}

// ==================== POWER ====================

/**
 * Calculate base^exponent using recursion (fast exponentiation)
 * Time Complexity: O(log n)
 * Space Complexity: O(log n)
 */
function power(base, exponent) {
    if (exponent === 0) return 1;
    if (exponent < 0) return 1 / power(base, -exponent);
    
    const half = power(base, Math.floor(exponent / 2));
    if (exponent % 2 === 0) {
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
function gcd(a, b) {
    if (b === 0) return a;
    return gcd(b, a % b);
}

/**
 * Calculate LCM using GCD
 */
function lcm(a, b) {
    return (a / gcd(a, b)) * b;
}

// ==================== SUM OF ARRAY ====================

/**
 * Recursive sum of array elements
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
function sumArray(arr, n = arr.length) {
    if (n <= 0) return 0;
    return arr[n - 1] + sumArray(arr, n - 1);
}

// ==================== REVERSE STRING ====================

/**
 * Reverse a string recursively
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
function reverseString(str) {
    if (str.length <= 1) return str;
    return reverseString(str.slice(1)) + str[0];
}

// ==================== PALINDROME CHECK ====================

/**
 * Check if string is palindrome
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
function isPalindrome(str, start = 0, end = str.length - 1) {
    if (start >= end) return true;
    if (str[start] !== str[end]) return false;
    return isPalindrome(str, start + 1, end - 1);
}

// ==================== TOWER OF HANOI ====================

/**
 * Solve Tower of Hanoi puzzle
 * Time Complexity: O(2^n)
 * Space Complexity: O(n)
 */
function towerOfHanoi(n, from = 'A', to = 'C', aux = 'B', moves = []) {
    if (n === 0) return moves;
    
    towerOfHanoi(n - 1, from, aux, to, moves);
    moves.push(`Move disk ${n} from ${from} to ${to}`);
    towerOfHanoi(n - 1, aux, to, from, moves);
    
    return moves;
}

// ==================== PERMUTATIONS ====================

/**
 * Generate all permutations of an array
 * Time Complexity: O(n! * n)
 * Space Complexity: O(n)
 */
function permutations(arr, start = 0, result = []) {
    if (start === arr.length) {
        result.push([...arr]);
        return result;
    }
    
    for (let i = start; i < arr.length; i++) {
        [arr[start], arr[i]] = [arr[i], arr[start]];
        permutations(arr, start + 1, result);
        [arr[start], arr[i]] = [arr[i], arr[start]]; // backtrack
    }
    
    return result;
}

/**
 * Generate all permutations of a string
 */
function stringPermutations(str) {
    return permutations([...str]).map(arr => arr.join(''));
}

// ==================== SUBSETS ====================

/**
 * Generate all subsets of an array
 * Time Complexity: O(2^n)
 * Space Complexity: O(n)
 */
function subsets(arr, index = 0, current = [], result = []) {
    result.push([...current]);
    
    for (let i = index; i < arr.length; i++) {
        current.push(arr[i]);
        subsets(arr, i + 1, current, result);
        current.pop(); // backtrack
    }
    
    return result;
}

// ==================== COMBINATIONS ====================

/**
 * Generate all combinations of size k
 * Time Complexity: O(C(n,k) * k)
 * Space Complexity: O(k)
 */
function combinations(arr, k, start = 0, current = [], result = []) {
    if (current.length === k) {
        result.push([...current]);
        return result;
    }
    
    for (let i = start; i < arr.length; i++) {
        current.push(arr[i]);
        combinations(arr, k, i + 1, current, result);
        current.pop(); // backtrack
    }
    
    return result;
}

// ==================== MERGE SORT ====================

/**
 * Recursive merge sort
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 */
function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    
    return merge(left, right);
}

function merge(left, right) {
    const result = [];
    let i = 0, j = 0;
    
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            result.push(left[i++]);
        } else {
            result.push(right[j++]);
        }
    }
    
    return result.concat(left.slice(i)).concat(right.slice(j));
}

// ==================== QUICK SORT ====================

/**
 * Recursive quick sort
 * Time Complexity: O(n log n) average, O(n^2) worst
 * Space Complexity: O(log n)
 */
function quickSort(arr, low = 0, high = arr.length - 1) {
    if (low >= high) return arr;
    
    const pivotIndex = partition(arr, low, high);
    quickSort(arr, low, pivotIndex - 1);
    quickSort(arr, pivotIndex + 1, high);
    
    return arr;
}

function partition(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1;
    
    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }
    
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
}

// ==================== N-QUEENS PROBLEM ====================

/**
 * Solve N-Queens problem using backtracking
 * Time Complexity: O(n!)
 * Space Complexity: O(n^2)
 */
function solveNQueens(n) {
    const result = [];
    const board = Array(n).fill(null).map(() => Array(n).fill('.'));
    
    function isSafe(row, col) {
        // Check row on left side
        for (let i = 0; i < col; i++) {
            if (board[row][i] === 'Q') return false;
        }
        
        // Check upper diagonal on left side
        for (let i = row, j = col; i >= 0 && j >= 0; i--, j--) {
            if (board[i][j] === 'Q') return false;
        }
        
        // Check lower diagonal on left side
        for (let i = row, j = col; i < n && j >= 0; i++, j--) {
            if (board[i][j] === 'Q') return false;
        }
        
        return true;
    }
    
    function solve(col) {
        if (col >= n) {
            result.push(board.map(row => row.join('')));
            return;
        }
        
        for (let i = 0; i < n; i++) {
            if (isSafe(i, col)) {
                board[i][col] = 'Q';
                solve(col + 1);
                board[i][col] = '.'; // backtrack
            }
        }
    }
    
    solve(0);
    return result;
}

// ==================== FLOOD FILL ====================

/**
 * Flood fill algorithm (like paint bucket tool)
 * Time Complexity: O(m * n)
 * Space Complexity: O(m * n)
 */
function floodFill(image, sr, sc, newColor) {
    const rows = image.length;
    const cols = image[0].length;
    const oldColor = image[sr][sc];
    
    if (oldColor === newColor) return image;
    
    function fill(row, col) {
        if (row < 0 || row >= rows || col < 0 || col >= cols) return;
        if (image[row][col] !== oldColor) return;
        
        image[row][col] = newColor;
        
        fill(row + 1, col);
        fill(row - 1, col);
        fill(row, col + 1);
        fill(row, col - 1);
    }
    
    fill(sr, sc);
    return image;
}

// ==================== FLATTEN NESTED ARRAY ====================

/**
 * Recursively flatten a nested array
 * Time Complexity: O(n) where n is total elements
 * Space Complexity: O(d) where d is max depth
 */
function flattenArray(arr) {
    const result = [];
    
    function flatten(item) {
        if (Array.isArray(item)) {
            for (const element of item) {
                flatten(element);
            }
        } else {
            result.push(item);
        }
    }
    
    flatten(arr);
    return result;
}

// ==================== DEEP CLONE ====================

/**
 * Deep clone an object recursively
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }
    
    if (Array.isArray(obj)) {
        return obj.map(item => deepClone(item));
    }
    
    const cloned = {};
    for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
            cloned[key] = deepClone(obj[key]);
        }
    }
    
    return cloned;
}

// ==================== TREE TRAVERSALS ====================

class TreeNode {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
    }
}

/**
 * Inorder traversal (Left, Root, Right)
 */
function inorderTraversal(root, result = []) {
    if (root === null) return result;
    
    inorderTraversal(root.left, result);
    result.push(root.val);
    inorderTraversal(root.right, result);
    
    return result;
}

/**
 * Preorder traversal (Root, Left, Right)
 */
function preorderTraversal(root, result = []) {
    if (root === null) return result;
    
    result.push(root.val);
    preorderTraversal(root.left, result);
    preorderTraversal(root.right, result);
    
    return result;
}

/**
 * Postorder traversal (Left, Right, Root)
 */
function postorderTraversal(root, result = []) {
    if (root === null) return result;
    
    postorderTraversal(root.left, result);
    postorderTraversal(root.right, result);
    result.push(root.val);
    
    return result;
}

// ==================== EXPORTS ====================

module.exports = {
    factorial,
    fibonacci,
    fibonacciMemo,
    binarySearchRecursive,
    power,
    gcd,
    lcm,
    sumArray,
    reverseString,
    isPalindrome,
    towerOfHanoi,
    permutations,
    stringPermutations,
    subsets,
    combinations,
    mergeSort,
    quickSort,
    solveNQueens,
    floodFill,
    flattenArray,
    deepClone,
    TreeNode,
    inorderTraversal,
    preorderTraversal,
    postorderTraversal
};
