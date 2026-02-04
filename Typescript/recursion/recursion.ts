// ==================== FACTORIAL ====================

/**
 * Calculate factorial of n
 * Time Complexity: O(n)
 * Space Complexity: O(n) due to recursion stack
 */
export function factorial(n: number): number {
    if (n < 0) throw new Error("Factorial not defined for negative numbers");
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

// ==================== FIBONACCI ====================

/**
 * Calculate nth Fibonacci number (naive recursive)
 * Time Complexity: O(2^n)
 * Space Complexity: O(n)
 */
export function fibonacci(n: number): number {
    if (n < 0) throw new Error("Fibonacci not defined for negative numbers");
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

/**
 * Fibonacci with memoization
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function fibonacciMemo(n: number, memo: Map<number, number> = new Map()): number {
    if (n < 0) throw new Error("Fibonacci not defined for negative numbers");
    if (n <= 1) return n;
    if (memo.has(n)) return memo.get(n)!;
    
    const result = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo);
    memo.set(n, result);
    return result;
}

// ==================== BINARY SEARCH ====================

/**
 * Recursive binary search
 * Time Complexity: O(log n)
 * Space Complexity: O(log n)
 */
export function binarySearchRecursive<T>(
    arr: T[],
    target: T,
    left: number = 0,
    right: number = arr.length - 1
): number {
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
export function power(base: number, exponent: number): number {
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
export function gcd(a: number, b: number): number {
    if (b === 0) return a;
    return gcd(b, a % b);
}

/**
 * Calculate LCM using GCD
 */
export function lcm(a: number, b: number): number {
    return (a / gcd(a, b)) * b;
}

// ==================== SUM OF ARRAY ====================

/**
 * Recursive sum of array elements
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function sumArray(arr: number[], n: number = arr.length): number {
    if (n <= 0) return 0;
    return arr[n - 1] + sumArray(arr, n - 1);
}

// ==================== REVERSE STRING ====================

/**
 * Reverse a string recursively
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function reverseString(str: string): string {
    if (str.length <= 1) return str;
    return reverseString(str.slice(1)) + str[0];
}

// ==================== PALINDROME CHECK ====================

/**
 * Check if string is palindrome
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function isPalindrome(str: string, start: number = 0, end: number = str.length - 1): boolean {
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
export function towerOfHanoi(
    n: number,
    from: string = 'A',
    to: string = 'C',
    aux: string = 'B',
    moves: string[] = []
): string[] {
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
export function permutations<T>(arr: T[], start: number = 0, result: T[][] = []): T[][] {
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
export function stringPermutations(str: string): string[] {
    return permutations([...str]).map(arr => arr.join(''));
}

// ==================== SUBSETS ====================

/**
 * Generate all subsets of an array
 * Time Complexity: O(2^n)
 * Space Complexity: O(n)
 */
export function subsets<T>(arr: T[], index: number = 0, current: T[] = [], result: T[][] = []): T[][] {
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
export function combinations<T>(
    arr: T[],
    k: number,
    start: number = 0,
    current: T[] = [],
    result: T[][] = []
): T[][] {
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
export function mergeSort<T>(arr: T[]): T[] {
    if (arr.length <= 1) return arr;
    
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    
    return merge(left, right);
}

function merge<T>(left: T[], right: T[]): T[] {
    const result: T[] = [];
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
export function quickSort(arr: number[], low: number = 0, high: number = arr.length - 1): number[] {
    if (low >= high) return arr;
    
    const pivotIndex = partition(arr, low, high);
    quickSort(arr, low, pivotIndex - 1);
    quickSort(arr, pivotIndex + 1, high);
    
    return arr;
}

function partition(arr: number[], low: number, high: number): number {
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
export function solveNQueens(n: number): string[][] {
    const result: string[][] = [];
    const board: string[][] = Array(n).fill(null).map(() => Array(n).fill('.'));
    
    function isSafe(row: number, col: number): boolean {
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
    
    function solve(col: number): void {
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
export function floodFill(image: number[][], sr: number, sc: number, newColor: number): number[][] {
    const rows = image.length;
    const cols = image[0].length;
    const oldColor = image[sr][sc];
    
    if (oldColor === newColor) return image;
    
    function fill(row: number, col: number): void {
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

type NestedArray<T> = (T | NestedArray<T>)[];

/**
 * Recursively flatten a nested array
 * Time Complexity: O(n) where n is total elements
 * Space Complexity: O(d) where d is max depth
 */
export function flattenArray<T>(arr: NestedArray<T>): T[] {
    const result: T[] = [];
    
    function flatten(item: T | NestedArray<T>): void {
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
export function deepClone<T>(obj: T): T {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }
    
    if (Array.isArray(obj)) {
        return obj.map(item => deepClone(item)) as unknown as T;
    }
    
    const cloned: Record<string, unknown> = {};
    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            cloned[key] = deepClone((obj as Record<string, unknown>)[key]);
        }
    }
    
    return cloned as T;
}

// ==================== TREE TRAVERSALS ====================

export class TreeNode<T> {
    val: T;
    left: TreeNode<T> | null;
    right: TreeNode<T> | null;
    
    constructor(val: T) {
        this.val = val;
        this.left = null;
        this.right = null;
    }
}

/**
 * Inorder traversal (Left, Root, Right)
 */
export function inorderTraversal<T>(root: TreeNode<T> | null, result: T[] = []): T[] {
    if (root === null) return result;
    
    inorderTraversal(root.left, result);
    result.push(root.val);
    inorderTraversal(root.right, result);
    
    return result;
}

/**
 * Preorder traversal (Root, Left, Right)
 */
export function preorderTraversal<T>(root: TreeNode<T> | null, result: T[] = []): T[] {
    if (root === null) return result;
    
    result.push(root.val);
    preorderTraversal(root.left, result);
    preorderTraversal(root.right, result);
    
    return result;
}

/**
 * Postorder traversal (Left, Right, Root)
 */
export function postorderTraversal<T>(root: TreeNode<T> | null, result: T[] = []): T[] {
    if (root === null) return result;
    
    postorderTraversal(root.left, result);
    postorderTraversal(root.right, result);
    result.push(root.val);
    
    return result;
}

/**
 * Calculate height of a binary tree
 * Time Complexity: O(n)
 * Space Complexity: O(h) where h is height
 */
export function treeHeight<T>(root: TreeNode<T> | null): number {
    if (root === null) return -1;
    return 1 + Math.max(treeHeight(root.left), treeHeight(root.right));
}

// ==================== COUNT PATHS IN GRID ====================

/**
 * Count unique paths in a grid from top-left to bottom-right
 * Time Complexity: O(2^(m+n)) without memoization
 * Space Complexity: O(m+n)
 */
export function countPaths(m: number, n: number, memo: Map<string, number> = new Map()): number {
    if (m === 1 || n === 1) return 1;
    
    const key = `${m},${n}`;
    if (memo.has(key)) return memo.get(key)!;
    
    const result = countPaths(m - 1, n, memo) + countPaths(m, n - 1, memo);
    memo.set(key, result);
    return result;
}

// ==================== DEMO ====================

function demo(): void {
    console.log("=== Recursive Algorithms Demo ===\n");
    
    // Factorial
    console.log(`Factorial of 5: ${factorial(5)}`);
    
    // Fibonacci
    console.log(`Fibonacci(10): ${fibonacci(10)}`);
    console.log(`Fibonacci(30) with memoization: ${fibonacciMemo(30)}`);
    
    // Power
    console.log(`2^10: ${power(2, 10)}`);
    
    // GCD
    console.log(`GCD(48, 18): ${gcd(48, 18)}`);
    
    // Binary Search
    const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    console.log(`Binary search for 7: index ${binarySearchRecursive(arr, 7)}`);
    
    // Sum of array
    console.log(`Sum of array: ${sumArray(arr)}`);
    
    // Palindrome
    console.log(`Is 'radar' palindrome? ${isPalindrome('radar')}`);
    
    // Tower of Hanoi
    console.log(`\nTower of Hanoi (3 disks):`);
    towerOfHanoi(3).forEach(move => console.log(`  ${move}`));
    
    // Permutations
    console.log(`\nPermutations of 'ABC': ${stringPermutations('ABC').join(', ')}`);
    
    // Subsets
    console.log(`\nSubsets of [1, 2, 3]: ${JSON.stringify(subsets([1, 2, 3]))}`);
    
    // Merge Sort
    const unsorted = [64, 34, 25, 12, 22, 11, 90];
    console.log(`\nMerge sorted array: ${mergeSort(unsorted)}`);
    
    // N-Queens
    console.log(`\nNumber of 4-Queens solutions: ${solveNQueens(4).length}`);
    
    // Flatten array
    const nested: NestedArray<number> = [1, [2, 3, [4, 5]], 6, [7, [8, [9]]]];
    console.log(`\nFlattened array: ${flattenArray(nested)}`);
    
    // Count paths
    console.log(`\nUnique paths in 3x3 grid: ${countPaths(3, 3)}`);
}

// Run demo if this is the main module
demo();
