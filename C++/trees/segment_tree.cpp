/*
Segment Tree Implementation in C++

This file contains implementations of segment trees, including
range queries, range updates, lazy propagation, Fenwick trees,
and sparse tables.
*/

#include <iostream>
#include <vector>
#include <algorithm>
#include <cmath>
#include <climits>

using namespace std;

// ==================== SEGMENT TREE ====================

template <typename T>
class SegmentTree {
private:
    vector<T> tree;
    vector<T> lazy;
    int n;

    void build(int node, int start, int end, const vector<T>& arr) {
        if (start == end) {
            tree[node] = arr[start];
            return;
        }

        int mid = (start + end) / 2;
        build(2 * node, start, mid, arr);
        build(2 * node + 1, mid + 1, end, arr);

        tree[node] = tree[2 * node] + tree[2 * node + 1]; // Sum operation
    }

    void updateRange(int node, int start, int end, int l, int r, T val) {
        // Apply pending lazy updates
        if (lazy[node] != 0) {
            tree[node] += (end - start + 1) * lazy[node];
            if (start != end) {
                lazy[2 * node] += lazy[node];
                lazy[2 * node + 1] += lazy[node];
            }
            lazy[node] = 0;
        }

        // No overlap
        if (start > end || start > r || end < l) return;

        // Complete overlap
        if (l <= start && end <= r) {
            tree[node] += (end - start + 1) * val;
            if (start != end) {
                lazy[2 * node] += val;
                lazy[2 * node + 1] += val;
            }
            return;
        }

        // Partial overlap
        int mid = (start + end) / 2;
        updateRange(2 * node, start, mid, l, r, val);
        updateRange(2 * node + 1, mid + 1, end, l, r, val);

        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }

    T queryRange(int node, int start, int end, int l, int r) {
        // Apply pending lazy updates
        if (lazy[node] != 0) {
            tree[node] += (end - start + 1) * lazy[node];
            if (start != end) {
                lazy[2 * node] += lazy[node];
                lazy[2 * node + 1] += lazy[node];
            }
            lazy[node] = 0;
        }

        // No overlap
        if (start > end || start > r || end < l) return 0;

        // Complete overlap
        if (l <= start && end <= r) {
            return tree[node];
        }

        // Partial overlap
        int mid = (start + end) / 2;
        T p1 = queryRange(2 * node, start, mid, l, r);
        T p2 = queryRange(2 * node + 1, mid + 1, end, l, r);

        return p1 + p2;
    }

public:
    SegmentTree(int _n) : n(_n) {
        tree.assign(4 * n, 0);
        lazy.assign(4 * n, 0);
    }

    SegmentTree(const vector<T>& arr) {
        n = arr.size();
        tree.assign(4 * n, 0);
        lazy.assign(4 * n, 0);
        build(1, 0, n - 1, arr);
    }

    void updateRange(int l, int r, T val) {
        updateRange(1, 0, n - 1, l, r, val);
    }

    T queryRange(int l, int r) {
        return queryRange(1, 0, n - 1, l, r);
    }

    void updatePoint(int idx, T val) {
        updateRange(idx, idx, val - queryRange(idx, idx));
    }

    T queryPoint(int idx) {
        return queryRange(idx, idx);
    }
};

// ==================== FENWICK TREE (BINARY INDEXED TREE) ====================

template <typename T>
class FenwickTree {
private:
    vector<T> tree;
    int n;

public:
    FenwickTree(int _n) : n(_n) {
        tree.assign(n + 1, 0);
    }

    FenwickTree(const vector<T>& arr) : n(arr.size()) {
        tree.assign(n + 1, 0);
        for (int i = 0; i < n; ++i) {
            update(i, arr[i]);
        }
    }

    void update(int idx, T val) {
        idx++; // 1-based indexing
        while (idx <= n) {
            tree[idx] += val;
            idx += idx & -idx;
        }
    }

    T query(int idx) {
        idx++; // 1-based indexing
        T sum = 0;
        while (idx > 0) {
            sum += tree[idx];
            idx -= idx & -idx;
        }
        return sum;
    }

    T queryRange(int left, int right) {
        if (left > right) return 0;
        return query(right) - (left > 0 ? query(left - 1) : 0);
    }
};

// ==================== SPARSE TABLE ====================

template <typename T>
class SparseTable {
private:
    vector<vector<T>> st;
    vector<int> log;
    int n;

    T combine(T a, T b) {
        return min(a, b); // For range minimum queries
    }

public:
    SparseTable(const vector<T>& arr) {
        n = arr.size();
        int max_log = 32 - __builtin_clz(n);

        st.assign(max_log, vector<T>(n));
        log.assign(n + 1, 0);

        // Precompute log values
        for (int i = 2; i <= n; ++i) {
            log[i] = log[i / 2] + 1;
        }

        // Build sparse table
        for (int i = 0; i < n; ++i) {
            st[0][i] = arr[i];
        }

        for (int j = 1; j < max_log; ++j) {
            for (int i = 0; i + (1 << j) <= n; ++i) {
                st[j][i] = combine(st[j - 1][i], st[j - 1][i + (1 << (j - 1))]);
            }
        }
    }

    T query(int left, int right) {
        int j = log[right - left + 1];
        return combine(st[j][left], st[j][right - (1 << j) + 1]);
    }
};

// ==================== SEGMENT TREE VARIATIONS ====================

// Range Minimum Query Segment Tree
template <typename T>
class RMQSegmentTree {
private:
    vector<T> tree;
    int n;

    void build(int node, int start, int end, const vector<T>& arr) {
        if (start == end) {
            tree[node] = arr[start];
            return;
        }

        int mid = (start + end) / 2;
        build(2 * node, start, mid, arr);
        build(2 * node + 1, mid + 1, end, arr);

        tree[node] = min(tree[2 * node], tree[2 * node + 1]);
    }

    void update(int node, int start, int end, int idx, T val) {
        if (start == end) {
            tree[node] = val;
            return;
        }

        int mid = (start + end) / 2;
        if (idx <= mid) {
            update(2 * node, start, mid, idx, val);
        } else {
            update(2 * node + 1, mid + 1, end, idx, val);
        }

        tree[node] = min(tree[2 * node], tree[2 * node + 1]);
    }

    T query(int node, int start, int end, int l, int r) {
        if (r < start || end < l) return INT_MAX;
        if (l <= start && end <= r) return tree[node];

        int mid = (start + end) / 2;
        T p1 = query(2 * node, start, mid, l, r);
        T p2 = query(2 * node + 1, mid + 1, end, l, r);

        if (p1 == INT_MAX) return p2;
        if (p2 == INT_MAX) return p1;
        return min(p1, p2);
    }

public:
    RMQSegmentTree(const vector<T>& arr) {
        n = arr.size();
        tree.assign(4 * n, 0);
        build(1, 0, n - 1, arr);
    }

    void update(int idx, T val) {
        update(1, 0, n - 1, idx, val);
    }

    T query(int l, int r) {
        return query(1, 0, n - 1, l, r);
    }
};

// ==================== APPLICATIONS ====================

vector<int> findRangeSumQueries(const vector<int>& arr, const vector<pair<int, int>>& queries) {
    SegmentTree<int> st(arr);
    vector<int> results;

    for (auto& q : queries) {
        results.push_back(st.queryRange(q.first, q.second));
    }

    return results;
}

vector<int> findRangeMinQueries(const vector<int>& arr, const vector<pair<int, int>>& queries) {
    RMQSegmentTree<int> st(arr);
    vector<int> results;

    for (auto& q : queries) {
        results.push_back(st.query(q.first, q.second));
    }

    return results;
}

int findKthSmallest(const vector<int>& arr, int k) {
    // Using Fenwick Tree for frequency counting
    int max_val = *max_element(arr.begin(), arr.end());
    FenwickTree<int> ft(max_val + 1);

    for (int num : arr) {
        ft.update(num, 1);
    }

    int count = 0;
    for (int i = 0; i <= max_val; ++i) {
        count += ft.query(i) - (i > 0 ? ft.query(i - 1) : 0);
        if (count >= k) {
            return i;
        }
    }

    return -1; // Not found
}

// ==================== MAIN / DEMO ====================

int main() {
    cout << "=== Segment Tree Implementation Demo ===\n";

    // Segment Tree Demo
    cout << "--- Segment Tree (Range Sum) ---" << endl;
    vector<int> arr = {1, 3, 5, 7, 9, 11};
    SegmentTree<int> st(arr);

    cout << "Array: ";
    for (int num : arr) cout << num << " ";
    cout << endl;

    cout << "Range sum queries:" << endl;
    cout << "  Sum [0, 2]: " << st.queryRange(0, 2) << endl;
    cout << "  Sum [1, 4]: " << st.queryRange(1, 4) << endl;
    cout << "  Sum [2, 5]: " << st.queryRange(2, 5) << endl;

    cout << "Range updates:" << endl;
    st.updateRange(1, 3, 10);
    cout << "  After adding 10 to range [1, 3]:" << endl;
    cout << "  Sum [0, 2]: " << st.queryRange(0, 2) << endl;
    cout << "  Sum [1, 4]: " << st.queryRange(1, 4) << endl;

    // Fenwick Tree Demo
    cout << "\n--- Fenwick Tree (Binary Indexed Tree) ---" << endl;
    FenwickTree<int> ft(arr);

    cout << "Prefix sum queries:" << endl;
    cout << "  Sum [0, 2]: " << ft.queryRange(0, 2) << endl;
    cout << "  Sum [1, 4]: " << ft.queryRange(1, 4) << endl;

    ft.update(3, 5);
    cout << "  After adding 5 to index 3:" << endl;
    cout << "  Sum [0, 3]: " << ft.queryRange(0, 3) << endl;

    // Sparse Table Demo
    cout << "\n--- Sparse Table (Range Minimum) ---" << endl;
    SparseTable<int> spt(arr);

    cout << "Range minimum queries:" << endl;
    cout << "  Min [0, 2]: " << spt.query(0, 2) << endl;
    cout << "  Min [1, 4]: " << spt.query(1, 4) << endl;
    cout << "  Min [2, 5]: " << spt.query(2, 5) << endl;

    // RMQ Segment Tree Demo
    cout << "\n--- RMQ Segment Tree ---" << endl;
    RMQSegmentTree<int> rmq(arr);

    cout << "Range minimum queries:" << endl;
    cout << "  Min [0, 2]: " << rmq.query(0, 2) << endl;
    cout << "  Min [1, 4]: " << rmq.query(1, 4) << endl;

    rmq.update(2, 0);
    cout << "  After updating index 2 to 0:" << endl;
    cout << "  Min [0, 4]: " << rmq.query(0, 4) << endl;

    // Applications Demo
    cout << "\n--- Applications ---" << endl;

    vector<pair<int, int>> queries = {{0, 2}, {1, 4}, {2, 5}};
    vector<int> sum_results = findRangeSumQueries(arr, queries);
    cout << "Range sum query results: ";
    for (int res : sum_results) cout << res << " ";
    cout << endl;

    vector<int> min_results = findRangeMinQueries(arr, queries);
    cout << "Range min query results: ";
    for (int res : min_results) cout << res << " ";
    cout << endl;

    vector<int> test_arr = {7, 10, 4, 3, 20, 15};
    int k = 3;
    int kth = findKthSmallest(test_arr, k);
    cout << k << "th smallest element in {";
    for (size_t i = 0; i < test_arr.size(); ++i) {
        cout << test_arr[i];
        if (i < test_arr.size() - 1) cout << ",";
    }
    cout << "}: " << kth << endl;

    return 0;
}