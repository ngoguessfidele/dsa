#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

/*
 * Segment Tree
 * A tree data structure for storing information about intervals/segments.
 * Allows querying which segments contain a given point efficiently.
 * 
 * Time Complexity:
 *   - Build: O(n)
 *   - Query (range sum/min/max): O(log n)
 *   - Update (point): O(log n)
 *   - Update (range with lazy propagation): O(log n)
 * Space Complexity: O(n) - typically 4*n for array representation
 * 
 * Strengths:
 *   - Efficient range queries
 *   - Efficient point updates
 *   - Can support various operations (sum, min, max, GCD, etc.)
 *   - Lazy propagation for range updates
 *   - Versatile for competitive programming
 * 
 * Weaknesses:
 *   - Uses 4x memory of input array
 *   - More complex than simple arrays
 *   - Overkill for simple problems
 *   - Not cache-friendly due to tree structure
 */

// ==================== RANGE SUM SEGMENT TREE ====================

typedef struct SumSegTree {
    int *tree;
    int *lazy;  // For lazy propagation
    int n;
} SumSegTree;

/*
 * PSEUDOCODE: Create Sum Segment Tree - O(n)
 * -------------------------------------------
 * CREATE_SUM_SEG_TREE(n):
 *   st ← allocate SumSegTree
 *   st.n ← n
 *   st.tree ← allocate array[4*n] initialized to 0
 *   st.lazy ← allocate array[4*n] initialized to 0
 *   return st
 */
SumSegTree* createSumSegTree(int n) {
    SumSegTree *st = (SumSegTree *)malloc(sizeof(SumSegTree));
    st->n = n;
    st->tree = (int *)calloc(4 * n, sizeof(int));
    st->lazy = (int *)calloc(4 * n, sizeof(int));
    return st;
}

/*
 * PSEUDOCODE: Build Sum Segment Tree - O(n)
 * ------------------------------------------
 * BUILD_SUM(st, arr, node, start, end):
 *   if start = end then
 *     st.tree[node] ← arr[start]
 *   else
 *     mid ← (start + end) / 2
 *     BUILD_SUM(st, arr, 2*node, start, mid)
 *     BUILD_SUM(st, arr, 2*node+1, mid+1, end)
 *     st.tree[node] ← st.tree[2*node] + st.tree[2*node+1]
 *   end if
 */
void buildSum(SumSegTree *st, int arr[], int node, int start, int end) {
    if (start == end) {
        st->tree[node] = arr[start];
    } else {
        int mid = (start + end) / 2;
        buildSum(st, arr, 2 * node, start, mid);
        buildSum(st, arr, 2 * node + 1, mid + 1, end);
        st->tree[node] = st->tree[2 * node] + st->tree[2 * node + 1];
    }
}

/*
 * PSEUDOCODE: Push Down Lazy Value - O(1)
 * ----------------------------------------
 * PUSH_DOWN(st, node, start, end):
 *   if st.lazy[node] ≠ 0 then
 *     st.tree[node] += (end - start + 1) * st.lazy[node]
 *     if start ≠ end then
 *       st.lazy[2*node] += st.lazy[node]
 *       st.lazy[2*node+1] += st.lazy[node]
 *     end if
 *     st.lazy[node] ← 0
 *   end if
 */
void pushDown(SumSegTree *st, int node, int start, int end) {
    if (st->lazy[node] != 0) {
        st->tree[node] += (end - start + 1) * st->lazy[node];
        if (start != end) {
            st->lazy[2 * node] += st->lazy[node];
            st->lazy[2 * node + 1] += st->lazy[node];
        }
        st->lazy[node] = 0;
    }
}

/*
 * PSEUDOCODE: Point Update - O(log n)
 * ------------------------------------
 * UPDATE_POINT(st, node, start, end, idx, val):
 *   if start = end then
 *     st.tree[node] ← val
 *   else
 *     mid ← (start + end) / 2
 *     if idx ≤ mid then
 *       UPDATE_POINT(st, 2*node, start, mid, idx, val)
 *     else
 *       UPDATE_POINT(st, 2*node+1, mid+1, end, idx, val)
 *     end if
 *     st.tree[node] ← st.tree[2*node] + st.tree[2*node+1]
 *   end if
 */
void updatePoint(SumSegTree *st, int node, int start, int end, int idx, int val) {
    if (start == end) {
        st->tree[node] = val;
    } else {
        int mid = (start + end) / 2;
        if (idx <= mid) {
            updatePoint(st, 2 * node, start, mid, idx, val);
        } else {
            updatePoint(st, 2 * node + 1, mid + 1, end, idx, val);
        }
        st->tree[node] = st->tree[2 * node] + st->tree[2 * node + 1];
    }
}

/*
 * PSEUDOCODE: Range Update with Lazy Propagation - O(log n)
 * ----------------------------------------------------------
 * UPDATE_RANGE(st, node, start, end, l, r, val):
 *   PUSH_DOWN(st, node, start, end)
 *   if start > r OR end < l then return  // Out of range
 *   if start ≥ l AND end ≤ r then        // Fully in range
 *     st.lazy[node] += val
 *     PUSH_DOWN(st, node, start, end)
 *     return
 *   end if
 *   mid ← (start + end) / 2
 *   UPDATE_RANGE(st, 2*node, start, mid, l, r, val)
 *   UPDATE_RANGE(st, 2*node+1, mid+1, end, l, r, val)
 *   st.tree[node] ← st.tree[2*node] + st.tree[2*node+1]
 */
void updateRange(SumSegTree *st, int node, int start, int end, int l, int r, int val) {
    pushDown(st, node, start, end);
    
    if (start > r || end < l) {
        return;  // Out of range
    }
    
    if (start >= l && end <= r) {
        st->lazy[node] += val;
        pushDown(st, node, start, end);
        return;
    }
    
    int mid = (start + end) / 2;
    updateRange(st, 2 * node, start, mid, l, r, val);
    updateRange(st, 2 * node + 1, mid + 1, end, l, r, val);
    st->tree[node] = st->tree[2 * node] + st->tree[2 * node + 1];
}

/*
 * PSEUDOCODE: Range Sum Query - O(log n)
 * ---------------------------------------
 * QUERY_SUM(st, node, start, end, l, r):
 *   PUSH_DOWN(st, node, start, end)
 *   if start > r OR end < l then return 0  // Out of range
 *   if start ≥ l AND end ≤ r then          // Fully in range
 *     return st.tree[node]
 *   end if
 *   mid ← (start + end) / 2
 *   leftSum ← QUERY_SUM(st, 2*node, start, mid, l, r)
 *   rightSum ← QUERY_SUM(st, 2*node+1, mid+1, end, l, r)
 *   return leftSum + rightSum
 */
int querySum(SumSegTree *st, int node, int start, int end, int l, int r) {
    pushDown(st, node, start, end);
    
    if (start > r || end < l) {
        return 0;  // Out of range
    }
    
    if (start >= l && end <= r) {
        return st->tree[node];
    }
    
    int mid = (start + end) / 2;
    int leftSum = querySum(st, 2 * node, start, mid, l, r);
    int rightSum = querySum(st, 2 * node + 1, mid + 1, end, l, r);
    
    return leftSum + rightSum;
}

void freeSumSegTree(SumSegTree *st) {
    free(st->tree);
    free(st->lazy);
    free(st);
}

// ==================== RANGE MIN SEGMENT TREE ====================

/*
 * PSEUDOCODE: Create Min Segment Tree - O(n)
 * -------------------------------------------
 * CREATE_MIN_SEG_TREE(n):
 *   st ← allocate MinSegTree
 *   st.n ← n
 *   st.tree ← allocate array[4*n]
 *   return st
 */
MinSegTree* createMinSegTree(int n) {
    MinSegTree *st = (MinSegTree *)malloc(sizeof(MinSegTree));
    st->n = n;
    st->tree = (int *)malloc(4 * n * sizeof(int));
    return st;
}

/*
 * PSEUDOCODE: Build Min Segment Tree - O(n)
 * ------------------------------------------
 * BUILD_MIN(st, arr, node, start, end):
 *   if start = end then
 *     st.tree[node] ← arr[start]
 *   else
 *     mid ← (start + end) / 2
 *     BUILD_MIN(st, arr, 2*node, start, mid)
 *     BUILD_MIN(st, arr, 2*node+1, mid+1, end)
 *     st.tree[node] ← MIN(st.tree[2*node], st.tree[2*node+1])
 *   end if
 */
void buildMin(MinSegTree *st, int arr[], int node, int start, int end) {
    if (start == end) {
        st->tree[node] = arr[start];
    } else {
        int mid = (start + end) / 2;
        buildMin(st, arr, 2 * node, start, mid);
        buildMin(st, arr, 2 * node + 1, mid + 1, end);
        st->tree[node] = (st->tree[2 * node] < st->tree[2 * node + 1]) 
                         ? st->tree[2 * node] : st->tree[2 * node + 1];
    }
}

/*
 * PSEUDOCODE: Point Update for Min Tree - O(log n)
 * -------------------------------------------------
 * UPDATE_MIN(st, node, start, end, idx, val):
 *   if start = end then
 *     st.tree[node] ← val
 *   else
 *     mid ← (start + end) / 2
 *     if idx ≤ mid then
 *       UPDATE_MIN(st, 2*node, start, mid, idx, val)
 *     else
 *       UPDATE_MIN(st, 2*node+1, mid+1, end, idx, val)
 *     end if
 *     st.tree[node] ← MIN(st.tree[2*node], st.tree[2*node+1])
 *   end if
 */
void updateMin(MinSegTree *st, int node, int start, int end, int idx, int val) {
    if (start == end) {
        st->tree[node] = val;
    } else {
        int mid = (start + end) / 2;
        if (idx <= mid) {
            updateMin(st, 2 * node, start, mid, idx, val);
        } else {
            updateMin(st, 2 * node + 1, mid + 1, end, idx, val);
        }
        st->tree[node] = (st->tree[2 * node] < st->tree[2 * node + 1]) 
                         ? st->tree[2 * node] : st->tree[2 * node + 1];
    }
}

/*
 * PSEUDOCODE: Range Minimum Query - O(log n)
 * -------------------------------------------
 * QUERY_MIN(st, node, start, end, l, r):
 *   if start > r OR end < l then return INT_MAX  // Out of range
 *   if start ≥ l AND end ≤ r then                // Fully in range
 *     return st.tree[node]
 *   end if
 *   mid ← (start + end) / 2
 *   leftMin ← QUERY_MIN(st, 2*node, start, mid, l, r)
 *   rightMin ← QUERY_MIN(st, 2*node+1, mid+1, end, l, r)
 *   return MIN(leftMin, rightMin)
 */
int queryMin(MinSegTree *st, int node, int start, int end, int l, int r) {
    if (start > r || end < l) {
        return INT_MAX;  // Out of range
    }
    
    if (start >= l && end <= r) {
        return st->tree[node];
    }
    
    int mid = (start + end) / 2;
    int leftMin = queryMin(st, 2 * node, start, mid, l, r);
    int rightMin = queryMin(st, 2 * node + 1, mid + 1, end, l, r);
    
    return (leftMin < rightMin) ? leftMin : rightMin;
}

void freeMinSegTree(MinSegTree *st) {
    free(st->tree);
    free(st);
}

// ==================== RANGE MAX SEGMENT TREE ====================

/*
 * PSEUDOCODE: Create Max Segment Tree - O(n)
 * -------------------------------------------
 * CREATE_MAX_SEG_TREE(n):
 *   st ← allocate MaxSegTree
 *   st.n ← n
 *   st.tree ← allocate array[4*n]
 *   return st
 */
MaxSegTree* createMaxSegTree(int n) {
    MaxSegTree *st = (MaxSegTree *)malloc(sizeof(MaxSegTree));
    st->n = n;
    st->tree = (int *)malloc(4 * n * sizeof(int));
    return st;
}

/*
 * PSEUDOCODE: Build Max Segment Tree - O(n)
 * ------------------------------------------
 * BUILD_MAX(st, arr, node, start, end):
 *   if start = end then
 *     st.tree[node] ← arr[start]
 *   else
 *     mid ← (start + end) / 2
 *     BUILD_MAX(st, arr, 2*node, start, mid)
 *     BUILD_MAX(st, arr, 2*node+1, mid+1, end)
 *     st.tree[node] ← MAX(st.tree[2*node], st.tree[2*node+1])
 *   end if
 */
void buildMax(MaxSegTree *st, int arr[], int node, int start, int end) {
    if (start == end) {
        st->tree[node] = arr[start];
    } else {
        int mid = (start + end) / 2;
        buildMax(st, arr, 2 * node, start, mid);
        buildMax(st, arr, 2 * node + 1, mid + 1, end);
        st->tree[node] = (st->tree[2 * node] > st->tree[2 * node + 1]) 
                         ? st->tree[2 * node] : st->tree[2 * node + 1];
    }
}

/*
 * PSEUDOCODE: Range Maximum Query - O(log n)
 * -------------------------------------------
 * QUERY_MAX(st, node, start, end, l, r):
 *   if start > r OR end < l then return INT_MIN  // Out of range
 *   if start ≥ l AND end ≤ r then                // Fully in range
 *     return st.tree[node]
 *   end if
 *   mid ← (start + end) / 2
 *   leftMax ← QUERY_MAX(st, 2*node, start, mid, l, r)
 *   rightMax ← QUERY_MAX(st, 2*node+1, mid+1, end, l, r)
 *   return MAX(leftMax, rightMax)
 */
int queryMax(MaxSegTree *st, int node, int start, int end, int l, int r) {
    if (start > r || end < l) {
        return INT_MIN;  // Out of range
    }
    
    if (start >= l && end <= r) {
        return st->tree[node];
    }
    
    int mid = (start + end) / 2;
    int leftMax = queryMax(st, 2 * node, start, mid, l, r);
    int rightMax = queryMax(st, 2 * node + 1, mid + 1, end, l, r);
    
    return (leftMax > rightMax) ? leftMax : rightMax;
}

void freeMaxSegTree(MaxSegTree *st) {
    free(st->tree);
    free(st);
}

int main() {
    int arr[] = {1, 3, 5, 7, 9, 11};
    int n = sizeof(arr) / sizeof(arr[0]);
    
    printf("Array: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\n\n");
    
    // Sum Segment Tree
    printf("=== RANGE SUM SEGMENT TREE ===\n");
    SumSegTree *sumTree = createSumSegTree(n);
    buildSum(sumTree, arr, 1, 0, n - 1);
    
    printf("Sum of range [1, 4]: %d\n", querySum(sumTree, 1, 0, n - 1, 1, 4));
    printf("Sum of range [0, 5]: %d\n", querySum(sumTree, 1, 0, n - 1, 0, n - 1));
    
    printf("\nPoint update: arr[2] = 10\n");
    updatePoint(sumTree, 1, 0, n - 1, 2, 10);
    printf("Sum of range [1, 4] after update: %d\n", querySum(sumTree, 1, 0, n - 1, 1, 4));
    
    printf("\nRange update: add 2 to range [1, 3]\n");
    updateRange(sumTree, 1, 0, n - 1, 1, 3, 2);
    printf("Sum of range [1, 4] after range update: %d\n", querySum(sumTree, 1, 0, n - 1, 1, 4));
    
    freeSumSegTree(sumTree);
    
    // Min Segment Tree
    printf("\n=== RANGE MIN SEGMENT TREE ===\n");
    MinSegTree *minTree = createMinSegTree(n);
    buildMin(minTree, arr, 1, 0, n - 1);
    
    printf("Minimum in range [1, 4]: %d\n", queryMin(minTree, 1, 0, n - 1, 1, 4));
    printf("Minimum in range [0, 2]: %d\n", queryMin(minTree, 1, 0, n - 1, 0, 2));
    printf("Minimum in range [3, 5]: %d\n", queryMin(minTree, 1, 0, n - 1, 3, 5));
    
    freeMinSegTree(minTree);
    
    // Max Segment Tree
    printf("\n=== RANGE MAX SEGMENT TREE ===\n");
    MaxSegTree *maxTree = createMaxSegTree(n);
    buildMax(maxTree, arr, 1, 0, n - 1);
    
    printf("Maximum in range [1, 4]: %d\n", queryMax(maxTree, 1, 0, n - 1, 1, 4));
    printf("Maximum in range [0, 2]: %d\n", queryMax(maxTree, 1, 0, n - 1, 0, 2));
    printf("Maximum in range [3, 5]: %d\n", queryMax(maxTree, 1, 0, n - 1, 3, 5));
    
    freeMaxSegTree(maxTree);
    
    return 0;
}
