/*
Sorting Algorithms in C++

This file contains implementations of various sorting algorithms
including bubble sort, selection sort, insertion sort, merge sort,
quick sort, heap sort, counting sort, radix sort, and timsort.
*/

#include <iostream>
#include <vector>
#include <algorithm>
#include <cmath>
#include <limits>
#include <functional>

using namespace std;

// ==================== UTILITY FUNCTIONS ====================

void printArray(const vector<int>& arr) {
    for (size_t i = 0; i < arr.size(); ++i) {
        cout << arr[i];
        if (i < arr.size() - 1) cout << " ";
    }
    cout << endl;
}

void swap(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

// ==================== BUBBLE SORT ====================

/*
Bubble Sort
Time Complexity: O(n^2)
Space Complexity: O(1)
Stable: Yes

PSEUDOCODE:
BUBBLE_SORT(arr):
  n ← length(arr)
  for i ← 0 to n-1 do
    for j ← 0 to n-i-2 do
      if arr[j] > arr[j+1] then
        SWAP(arr[j], arr[j+1])
      end if
    end for
  end for
*/
void bubbleSort(vector<int>& arr) {
    size_t n = arr.size();
    for (size_t i = 0; i < n - 1; ++i) {
        for (size_t j = 0; j < n - i - 1; ++j) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}

// ==================== SELECTION SORT ====================

/*
Selection Sort
Time Complexity: O(n^2)
Space Complexity: O(1)
Stable: No

PSEUDOCODE:
SELECTION_SORT(arr):
  n ← length(arr)
  for i ← 0 to n-2 do
    min_idx ← i
    for j ← i+1 to n-1 do
      if arr[j] < arr[min_idx] then
        min_idx ← j
      end if
    end for
    SWAP(arr[i], arr[min_idx])
  end for
*/
void selectionSort(vector<int>& arr) {
    size_t n = arr.size();
    for (size_t i = 0; i < n - 1; ++i) {
        size_t min_idx = i;
        for (size_t j = i + 1; j < n; ++j) {
            if (arr[j] < arr[min_idx]) {
                min_idx = j;
            }
        }
        swap(arr[i], arr[min_idx]);
    }
}

// ==================== INSERTION SORT ====================

/*
Insertion Sort
Time Complexity: O(n^2)
Space Complexity: O(1)
Stable: Yes

PSEUDOCODE:
INSERTION_SORT(arr):
  n ← length(arr)
  for i ← 1 to n-1 do
    key ← arr[i]
    j ← i - 1
    while j >= 0 and arr[j] > key do
      arr[j+1] ← arr[j]
      j ← j - 1
    end while
    arr[j+1] ← key
  end for
*/
void insertionSort(vector<int>& arr) {
    size_t n = arr.size();
    for (size_t i = 1; i < n; ++i) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

// ==================== MERGE SORT ====================

/*
Merge Sort
Time Complexity: O(n log n)
Space Complexity: O(n)
Stable: Yes

PSEUDOCODE:
MERGE_SORT(arr, left, right):
  if left < right then
    mid ← (left + right) / 2
    MERGE_SORT(arr, left, mid)
    MERGE_SORT(arr, mid+1, right)
    MERGE(arr, left, mid, right)
  end if

MERGE(arr, left, mid, right):
  n1 ← mid - left + 1
  n2 ← right - mid
  Create L[0..n1-1] and R[0..n2-1]
  for i ← 0 to n1-1 do L[i] ← arr[left+i]
  for j ← 0 to n2-1 do R[j] ← arr[mid+1+j]
  i ← 0, j ← 0, k ← left
  while i < n1 and j < n2 do
    if L[i] <= R[j] then
      arr[k] ← L[i], i++
    else
      arr[k] ← R[j], j++
    end if
    k++
  end while
  Copy remaining elements
*/
void merge(vector<int>& arr, int left, int mid, int right) {
    int n1 = mid - left + 1;
    int n2 = right - mid;

    vector<int> L(n1), R(n2);

    for (int i = 0; i < n1; ++i)
        L[i] = arr[left + i];
    for (int j = 0; j < n2; ++j)
        R[j] = arr[mid + 1 + j];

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
}

void mergeSortHelper(vector<int>& arr, int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        mergeSortHelper(arr, left, mid);
        mergeSortHelper(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}

void mergeSort(vector<int>& arr) {
    mergeSortHelper(arr, 0, arr.size() - 1);
}

// ==================== QUICK SORT ====================

/*
Quick Sort
Time Complexity: O(n log n) average, O(n^2) worst
Space Complexity: O(log n)
Stable: No

PSEUDOCODE:
QUICK_SORT(arr, low, high):
  if low < high then
    pi ← PARTITION(arr, low, high)
    QUICK_SORT(arr, low, pi-1)
    QUICK_SORT(arr, pi+1, high)
  end if

PARTITION(arr, low, high):
  pivot ← arr[high]
  i ← low - 1
  for j ← low to high-1 do
    if arr[j] < pivot then
      i++, SWAP(arr[i], arr[j])
    end if
  end for
  SWAP(arr[i+1], arr[high])
  return i+1
*/
int partition(vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;

    for (int j = low; j < high; ++j) {
        if (arr[j] < pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }
    swap(arr[i + 1], arr[high]);
    return i + 1;
}

void quickSortHelper(vector<int>& arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSortHelper(arr, low, pi - 1);
        quickSortHelper(arr, pi + 1, high);
    }
}

void quickSort(vector<int>& arr) {
    quickSortHelper(arr, 0, arr.size() - 1);
}

// ==================== HEAP SORT ====================

/*
Heap Sort
Time Complexity: O(n log n)
Space Complexity: O(1)
Stable: No

PSEUDOCODE:
HEAP_SORT(arr):
  n ← length(arr)
  for i ← n/2 - 1 down to 0 do
    HEAPIFY(arr, n, i)
  end for
  for i ← n - 1 down to 1 do
    SWAP(arr[0], arr[i])
    HEAPIFY(arr, i, 0)
  end for

HEAPIFY(arr, n, i):
  largest ← i
  left ← 2*i + 1
  right ← 2*i + 2
  if left < n and arr[left] > arr[largest] then largest ← left
  if right < n and arr[right] > arr[largest] then largest ← right
  if largest != i then
    SWAP(arr[i], arr[largest])
    HEAPIFY(arr, n, largest)
  end if
*/
void heapify(vector<int>& arr, int n, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest])
        largest = left;

    if (right < n && arr[right] > arr[largest])
        largest = right;

    if (largest != i) {
        swap(arr[i], arr[largest]);
        heapify(arr, n, largest);
    }
}

void heapSort(vector<int>& arr) {
    int n = arr.size();

    for (int i = n / 2 - 1; i >= 0; --i)
        heapify(arr, n, i);

    for (int i = n - 1; i > 0; --i) {
        swap(arr[0], arr[i]);
        heapify(arr, i, 0);
    }
}

// ==================== COUNTING SORT ====================

/*
Counting Sort
Time Complexity: O(n + k) where k is range
Space Complexity: O(n + k)
Stable: Yes

PSEUDOCODE:
COUNTING_SORT(arr):
  n ← length(arr)
  Find max_val
  Create count[0..max_val]
  for i ← 0 to n-1 do count[arr[i]]++
  for i ← 1 to max_val do count[i] += count[i-1]
  Create output[n]
  for i ← n-1 down to 0 do
    output[count[arr[i]]-1] ← arr[i]
    count[arr[i]]--
  end for
  Copy output to arr
*/
void countingSort(vector<int>& arr) {
    if (arr.empty()) return;

    int n = arr.size();
    int max_val = *max_element(arr.begin(), arr.end());
    int min_val = *min_element(arr.begin(), arr.end());

    int range = max_val - min_val + 1;
    vector<int> count(range, 0);
    vector<int> output(n);

    for (int num : arr)
        count[num - min_val]++;

    for (int i = 1; i < range; ++i)
        count[i] += count[i - 1];

    for (int i = n - 1; i >= 0; --i) {
        output[count[arr[i] - min_val] - 1] = arr[i];
        count[arr[i] - min_val]--;
    }

    arr = output;
}

// ==================== RADIX SORT ====================

/*
Radix Sort
Time Complexity: O(n * d) where d is digits
Space Complexity: O(n + k)
Stable: Yes

PSEUDOCODE:
RADIX_SORT(arr):
  max_val ← maximum in arr
  exp ← 1
  while max_val / exp > 0 do
    COUNTING_SORT_BY_DIGIT(arr, exp)
    exp ← exp * 10
  end while
*/
void countingSortByDigit(vector<int>& arr, int exp) {
    int n = arr.size();
    vector<int> output(n);
    vector<int> count(10, 0);

    for (int num : arr)
        count[(num / exp) % 10]++;

    for (int i = 1; i < 10; ++i)
        count[i] += count[i - 1];

    for (int i = n - 1; i >= 0; --i) {
        output[count[(arr[i] / exp) % 10] - 1] = arr[i];
        count[(arr[i] / exp) % 10]--;
    }

    arr = output;
}

void radixSort(vector<int>& arr) {
    if (arr.empty()) return;

    int max_val = *max_element(arr.begin(), arr.end());

    for (int exp = 1; max_val / exp > 0; exp *= 10)
        countingSortByDigit(arr, exp);
}

// ==================== TIMSORT ====================

/*
Timsort - Hybrid sorting algorithm
Time Complexity: O(n log n)
Space Complexity: O(n)
Stable: Yes

Timsort is a hybrid sorting algorithm derived from merge sort and insertion sort.
It finds subsequences of the data (runs) that are already ordered and merges them.
*/

const int MIN_MERGE = 32;

int minRunLength(int n) {
    int r = 0;
    while (n >= MIN_MERGE) {
        r |= n & 1;
        n >>= 1;
    }
    return n + r;
}

void insertionSortForTimsort(vector<int>& arr, int left, int right) {
    for (int i = left + 1; i <= right; ++i) {
        int key = arr[i];
        int j = i - 1;
        while (j >= left && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

void mergeTimsort(vector<int>& arr, int left, int mid, int right) {
    int len1 = mid - left + 1, len2 = right - mid;
    vector<int> left_arr(len1), right_arr(len2);

    for (int i = 0; i < len1; ++i)
        left_arr[i] = arr[left + i];
    for (int i = 0; i < len2; ++i)
        right_arr[i] = arr[mid + 1 + i];

    int i = 0, j = 0, k = left;

    while (i < len1 && j < len2) {
        if (left_arr[i] <= right_arr[j]) {
            arr[k++] = left_arr[i++];
        } else {
            arr[k++] = right_arr[j++];
        }
    }

    while (i < len1) arr[k++] = left_arr[i++];
    while (j < len2) arr[k++] = right_arr[j++];
}

void timsort(vector<int>& arr) {
    int n = arr.size();
    int minRun = minRunLength(n);

    for (int i = 0; i < n; i += minRun) {
        insertionSortForTimsort(arr, i, min(i + minRun - 1, n - 1));
    }

    for (int size = minRun; size < n; size = 2 * size) {
        for (int left = 0; left < n; left += 2 * size) {
            int mid = left + size - 1;
            int right = min(left + 2 * size - 1, n - 1);
            if (mid < right) {
                mergeTimsort(arr, left, mid, right);
            }
        }
    }
}

// ==================== MAIN / DEMO ====================

int main() {
    cout << "=== Sorting Algorithms Demo ===\n";

    vector<int> arr = {64, 34, 25, 12, 22, 11, 90};

    cout << "Original array: ";
    printArray(arr);

    // Bubble Sort
    vector<int> bubble_arr = arr;
    bubbleSort(bubble_arr);
    cout << "Bubble Sort: ";
    printArray(bubble_arr);

    // Selection Sort
    vector<int> selection_arr = arr;
    selectionSort(selection_arr);
    cout << "Selection Sort: ";
    printArray(selection_arr);

    // Insertion Sort
    vector<int> insertion_arr = arr;
    insertionSort(insertion_arr);
    cout << "Insertion Sort: ";
    printArray(insertion_arr);

    // Merge Sort
    vector<int> merge_arr = arr;
    mergeSort(merge_arr);
    cout << "Merge Sort: ";
    printArray(merge_arr);

    // Quick Sort
    vector<int> quick_arr = arr;
    quickSort(quick_arr);
    cout << "Quick Sort: ";
    printArray(quick_arr);

    // Heap Sort
    vector<int> heap_arr = arr;
    heapSort(heap_arr);
    cout << "Heap Sort: ";
    printArray(heap_arr);

    // Counting Sort
    vector<int> counting_arr = {4, 2, 2, 8, 3, 3, 1};
    countingSort(counting_arr);
    cout << "Counting Sort: ";
    printArray(counting_arr);

    // Radix Sort
    vector<int> radix_arr = {170, 45, 75, 90, 802, 24, 2, 66};
    radixSort(radix_arr);
    cout << "Radix Sort: ";
    printArray(radix_arr);

    // Timsort
    vector<int> tim_arr = arr;
    timsort(tim_arr);
    cout << "Timsort: ";
    printArray(tim_arr);

    return 0;
}