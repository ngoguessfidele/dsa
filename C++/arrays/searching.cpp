/*
Searching Algorithms in C++

This file contains implementations of various searching algorithms
including linear search, binary search, jump search, interpolation search,
exponential search, and ternary search.
*/

#include <iostream>
#include <vector>
#include <cmath>
#include <algorithm>

using namespace std;

// ==================== LINEAR SEARCH ====================

/*
Linear Search
Time Complexity: O(n)
Space Complexity: O(1)

PSEUDOCODE:
LINEAR_SEARCH(arr, target):
  n ← length(arr)
  for i ← 0 to n-1 do
    if arr[i] == target then
      return i
    end if
  end for
  return -1
*/
int linearSearch(const vector<int>& arr, int target) {
    for (size_t i = 0; i < arr.size(); ++i) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}

// ==================== BINARY SEARCH ====================

/*
Binary Search (Iterative)
Time Complexity: O(log n)
Space Complexity: O(1)

PSEUDOCODE:
BINARY_SEARCH(arr, target):
  left ← 0, right ← n-1
  while left <= right do
    mid ← (left + right) / 2
    if arr[mid] == target then
      return mid
    else if arr[mid] < target then
      left ← mid + 1
    else
      right ← mid - 1
    end if
  end while
  return -1
*/
int binarySearch(const vector<int>& arr, int target) {
    int left = 0;
    int right = arr.size() - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return -1;
}

/*
Binary Search (Recursive)
Time Complexity: O(log n)
Space Complexity: O(log n)
*/
int binarySearchRecursive(const vector<int>& arr, int target, int left, int right) {
    if (left <= right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            return binarySearchRecursive(arr, target, mid + 1, right);
        } else {
            return binarySearchRecursive(arr, target, left, mid - 1);
        }
    }
    return -1;
}

int binarySearchRecursive(const vector<int>& arr, int target) {
    return binarySearchRecursive(arr, target, 0, arr.size() - 1);
}

// ==================== JUMP SEARCH ====================

/*
Jump Search
Time Complexity: O(√n)
Space Complexity: O(1)

PSEUDOCODE:
JUMP_SEARCH(arr, target):
  n ← length(arr)
  step ← √n
  prev ← 0
  while arr[min(step, n)-1] < target do
    prev ← step
    step ← step + √n
    if prev >= n then return -1
  end while
  for i ← prev to min(step, n)-1 do
    if arr[i] == target then return i
  end for
  return -1
*/
int jumpSearch(const vector<int>& arr, int target) {
    int n = arr.size();
    int step = sqrt(n);
    int prev = 0;

    while (arr[min(step, n) - 1] < target) {
        prev = step;
        step += sqrt(n);
        if (prev >= n) {
            return -1;
        }
    }

    for (int i = prev; i < min(step, n); ++i) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}

// ==================== INTERPOLATION SEARCH ====================

/*
Interpolation Search
Time Complexity: O(log log n) average for uniform distribution
Space Complexity: O(1)

PSEUDOCODE:
INTERPOLATION_SEARCH(arr, target):
  low ← 0, high ← n-1
  while low <= high and target >= arr[low] and target <= arr[high] do
    if low == high then
      if arr[low] == target then return low
      return -1
    end if
    pos ← low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low])
    if arr[pos] == target then return pos
    else if arr[pos] < target then low ← pos + 1
    else high ← pos - 1
  end while
  return -1
*/
int interpolationSearch(const vector<int>& arr, int target) {
    int low = 0;
    int high = arr.size() - 1;

    while (low <= high && target >= arr[low] && target <= arr[high]) {
        if (low == high) {
            if (arr[low] == target) {
                return low;
            }
            return -1;
        }

        int pos = low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low]);

        if (arr[pos] == target) {
            return pos;
        } else if (arr[pos] < target) {
            low = pos + 1;
        } else {
            high = pos - 1;
        }
    }
    return -1;
}

// ==================== EXPONENTIAL SEARCH ====================

/*
Exponential Search
Time Complexity: O(log n)
Space Complexity: O(1)

PSEUDOCODE:
EXPONENTIAL_SEARCH(arr, target):
  if arr[0] == target then return 0
  i ← 1
  while i < n and arr[i] <= target do
    i ← i * 2
  end while
  return BINARY_SEARCH(arr, target, i/2, min(i, n-1))
*/
int exponentialSearch(const vector<int>& arr, int target) {
    int n = arr.size();

    if (arr[0] == target) {
        return 0;
    }

    int i = 1;
    while (i < n && arr[i] <= target) {
        i *= 2;
    }

    return binarySearchRecursive(arr, target, i / 2, min(i, n - 1));
}

// ==================== TERNARY SEARCH ====================

/*
Ternary Search (Iterative)
Time Complexity: O(log3 n)
Space Complexity: O(1)

PSEUDOCODE:
TERNARY_SEARCH(arr, target):
  left ← 0, right ← n-1
  while left <= right do
    mid1 ← left + (right - left) / 3
    mid2 ← right - (right - left) / 3
    if arr[mid1] == target then return mid1
    if arr[mid2] == target then return mid2
    if target < arr[mid1] then right ← mid1 - 1
    else if target > arr[mid2] then left ← mid2 + 1
    else left ← mid1 + 1, right ← mid2 - 1
  end while
  return -1
*/
int ternarySearch(const vector<int>& arr, int target) {
    int left = 0;
    int right = arr.size() - 1;

    while (left <= right) {
        int mid1 = left + (right - left) / 3;
        int mid2 = right - (right - left) / 3;

        if (arr[mid1] == target) {
            return mid1;
        }
        if (arr[mid2] == target) {
            return mid2;
        }

        if (target < arr[mid1]) {
            right = mid1 - 1;
        } else if (target > arr[mid2]) {
            left = mid2 + 1;
        } else {
            left = mid1 + 1;
            right = mid2 - 1;
        }
    }
    return -1;
}

// ==================== FIBONACCI SEARCH ====================

/*
Fibonacci Search
Time Complexity: O(log n)
Space Complexity: O(1)

PSEUDOCODE:
FIBONACCI_SEARCH(arr, target):
  fib2 ← 0, fib1 ← 1, fib ← fib1 + fib2
  while fib < n do
    fib2 ← fib1, fib1 ← fib, fib ← fib1 + fib2
  end while
  offset ← -1
  while fib > 1 do
    i ← min(offset + fib2, n-1)
    if arr[i] < target then
      fib ← fib1, fib1 ← fib2, fib2 ← fib - fib1
      offset ← i
    else if arr[i] > target then
      fib ← fib2, fib1 ← fib1 - fib2, fib2 ← fib - fib1
    else return i
  end while
  if fib1 and arr[offset+1] == target then return offset+1
  return -1
*/
int fibonacciSearch(const vector<int>& arr, int target) {
    int n = arr.size();
    int fib2 = 0;     // (m-2)'th Fibonacci No.
    int fib1 = 1;     // (m-1)'th Fibonacci No.
    int fib = fib1 + fib2;  // m'th Fibonacci

    while (fib < n) {
        fib2 = fib1;
        fib1 = fib;
        fib = fib1 + fib2;
    }

    int offset = -1;

    while (fib > 1) {
        int i = min(offset + fib2, n - 1);

        if (arr[i] < target) {
            fib = fib1;
            fib1 = fib2;
            fib2 = fib - fib1;
            offset = i;
        } else if (arr[i] > target) {
            fib = fib2;
            fib1 = fib1 - fib2;
            fib2 = fib - fib1;
        } else {
            return i;
        }
    }

    if (fib1 && arr[offset + 1] == target) {
        return offset + 1;
    }

    return -1;
}

// ==================== META BINARY SEARCH ====================

/*
Meta Binary Search (One-sided Binary Search)
Time Complexity: O(log n)
Space Complexity: O(1)

This is a variation that uses a different approach to binary search.
*/
int metaBinarySearch(const vector<int>& arr, int target) {
    int n = arr.size();
    int lg = 0;

    for (int i = 1; i < n; i *= 2) {
        lg++;
    }

    int pos = 0;
    for (int i = lg; i >= 0; --i) {
        if (pos + (1 << i) < n && arr[pos + (1 << i)] <= target) {
            pos += (1 << i);
        }
    }

    if (arr[pos] == target) {
        return pos;
    }
    return -1;
}

// ==================== MAIN / DEMO ====================

int main() {
    cout << "=== Searching Algorithms Demo ===\n";

    vector<int> arr = {2, 3, 4, 10, 40, 50, 60, 70, 80, 90, 100};
    int target = 40;

    cout << "Array: ";
    for (int num : arr) cout << num << " ";
    cout << "\nTarget: " << target << "\n\n";

    // Linear Search
    int result = linearSearch(arr, target);
    cout << "Linear Search: " << (result != -1 ? "Found at index " + to_string(result) : "Not found") << endl;

    // Binary Search (Iterative)
    result = binarySearch(arr, target);
    cout << "Binary Search (Iterative): " << (result != -1 ? "Found at index " + to_string(result) : "Not found") << endl;

    // Binary Search (Recursive)
    result = binarySearchRecursive(arr, target);
    cout << "Binary Search (Recursive): " << (result != -1 ? "Found at index " + to_string(result) : "Not found") << endl;

    // Jump Search
    result = jumpSearch(arr, target);
    cout << "Jump Search: " << (result != -1 ? "Found at index " + to_string(result) : "Not found") << endl;

    // Interpolation Search
    result = interpolationSearch(arr, target);
    cout << "Interpolation Search: " << (result != -1 ? "Found at index " + to_string(result) : "Not found") << endl;

    // Exponential Search
    result = exponentialSearch(arr, target);
    cout << "Exponential Search: " << (result != -1 ? "Found at index " + to_string(result) : "Not found") << endl;

    // Ternary Search
    result = ternarySearch(arr, target);
    cout << "Ternary Search: " << (result != -1 ? "Found at index " + to_string(result) : "Not found") << endl;

    // Fibonacci Search
    result = fibonacciSearch(arr, target);
    cout << "Fibonacci Search: " << (result != -1 ? "Found at index " + to_string(result) : "Not found") << endl;

    // Meta Binary Search
    result = metaBinarySearch(arr, target);
    cout << "Meta Binary Search: " << (result != -1 ? "Found at index " + to_string(result) : "Not found") << endl;

    // Test with element not in array
    target = 55;
    cout << "\nSearching for " << target << " (not in array):\n";
    result = binarySearch(arr, target);
    cout << "Binary Search: " << (result != -1 ? "Found at index " + to_string(result) : "Not found") << endl;

    return 0;
}