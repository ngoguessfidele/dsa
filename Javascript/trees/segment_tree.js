/**
 * Segment Tree Implementation in JavaScript
 * 
 * A tree data structure for efficient range queries and updates.
 * Supports range sum, range min/max, and point updates.
 */

// ==================== SEGMENT TREE (SUM) ====================

/**
 * Segment Tree for Range Sum Queries
 * 
 * Strengths:
 *   - O(log n) range queries
 *   - O(log n) point updates
 *   - Flexible for various operations (sum, min, max, gcd, etc.)
 *   - Can handle lazy propagation for range updates
 * 
 * Weaknesses:
 *   - O(n) space complexity
 *   - Complex implementation
 *   - Fixed size array
 *   - Overkill for simple problems
 */
class SegmentTree {
    /**
     * Build segment tree
     * Time Complexity: O(n)
     * Space Complexity: O(n)
     * 
     * PSEUDOCODE:
     * BUILD(arr, node, start, end):
     *   if start = end then
     *     tree[node] ← arr[start]
     *   else
     *     mid ← (start + end) / 2
     *     BUILD(arr, 2*node, start, mid)
     *     BUILD(arr, 2*node+1, mid+1, end)
     *     tree[node] ← tree[2*node] + tree[2*node+1]
     *   end if
     */
    constructor(arr) {
        this.n = arr.length;
        this.tree = new Array(4 * this.n).fill(0);
        this.arr = arr;
        
        if (this.n > 0) {
            this._build(0, 0, this.n - 1);
        }
    }

    _build(node, start, end) {
        if (start === end) {
            this.tree[node] = this.arr[start];
        } else {
            const mid = Math.floor((start + end) / 2);
            this._build(2 * node + 1, start, mid);
            this._build(2 * node + 2, mid + 1, end);
            this.tree[node] = this.tree[2 * node + 1] + this.tree[2 * node + 2];
        }
    }

    /**
     * Range sum query
     * Time Complexity: O(log n)
     * 
     * PSEUDOCODE:
     * QUERY(node, start, end, l, r):
     *   if r < start OR end < l then
     *     return 0  // Outside range
     *   if l ≤ start AND end ≤ r then
     *     return tree[node]  // Completely inside range
     *   mid ← (start + end) / 2
     *   leftSum ← QUERY(2*node, start, mid, l, r)
     *   rightSum ← QUERY(2*node+1, mid+1, end, l, r)
     *   return leftSum + rightSum
     */
    query(l, r) {
        return this._query(0, 0, this.n - 1, l, r);
    }

    _query(node, start, end, l, r) {
        // Outside range
        if (r < start || end < l) {
            return 0;
        }
        
        // Completely inside range
        if (l <= start && end <= r) {
            return this.tree[node];
        }
        
        // Partially inside
        const mid = Math.floor((start + end) / 2);
        const leftSum = this._query(2 * node + 1, start, mid, l, r);
        const rightSum = this._query(2 * node + 2, mid + 1, end, l, r);
        
        return leftSum + rightSum;
    }

    /**
     * Point update
     * Time Complexity: O(log n)
     * 
     * PSEUDOCODE:
     * UPDATE(node, start, end, index, value):
     *   if start = end then
     *     tree[node] ← value
     *   else
     *     mid ← (start + end) / 2
     *     if index ≤ mid then
     *       UPDATE(2*node, start, mid, index, value)
     *     else
     *       UPDATE(2*node+1, mid+1, end, index, value)
     *     end if
     *     tree[node] ← tree[2*node] + tree[2*node+1]
     *   end if
     */
    update(index, value) {
        this.arr[index] = value;
        this._update(0, 0, this.n - 1, index, value);
    }

    _update(node, start, end, index, value) {
        if (start === end) {
            this.tree[node] = value;
        } else {
            const mid = Math.floor((start + end) / 2);
            
            if (index <= mid) {
                this._update(2 * node + 1, start, mid, index, value);
            } else {
                this._update(2 * node + 2, mid + 1, end, index, value);
            }
            
            this.tree[node] = this.tree[2 * node + 1] + this.tree[2 * node + 2];
        }
    }

    /**
     * Add value to element at index
     */
    add(index, delta) {
        this.update(index, this.arr[index] + delta);
    }
}

// ==================== SEGMENT TREE (MIN) ====================

/**
 * Segment Tree for Range Minimum Queries
 */
class SegmentTreeMin {
    constructor(arr) {
        this.n = arr.length;
        this.tree = new Array(4 * this.n).fill(Infinity);
        this.arr = arr;
        
        if (this.n > 0) {
            this._build(0, 0, this.n - 1);
        }
    }

    _build(node, start, end) {
        if (start === end) {
            this.tree[node] = this.arr[start];
        } else {
            const mid = Math.floor((start + end) / 2);
            this._build(2 * node + 1, start, mid);
            this._build(2 * node + 2, mid + 1, end);
            this.tree[node] = Math.min(this.tree[2 * node + 1], this.tree[2 * node + 2]);
        }
    }

    /**
     * Range minimum query
     * Time Complexity: O(log n)
     */
    query(l, r) {
        return this._query(0, 0, this.n - 1, l, r);
    }

    _query(node, start, end, l, r) {
        if (r < start || end < l) {
            return Infinity;
        }
        
        if (l <= start && end <= r) {
            return this.tree[node];
        }
        
        const mid = Math.floor((start + end) / 2);
        const leftMin = this._query(2 * node + 1, start, mid, l, r);
        const rightMin = this._query(2 * node + 2, mid + 1, end, l, r);
        
        return Math.min(leftMin, rightMin);
    }

    /**
     * Point update
     */
    update(index, value) {
        this.arr[index] = value;
        this._update(0, 0, this.n - 1, index, value);
    }

    _update(node, start, end, index, value) {
        if (start === end) {
            this.tree[node] = value;
        } else {
            const mid = Math.floor((start + end) / 2);
            
            if (index <= mid) {
                this._update(2 * node + 1, start, mid, index, value);
            } else {
                this._update(2 * node + 2, mid + 1, end, index, value);
            }
            
            this.tree[node] = Math.min(this.tree[2 * node + 1], this.tree[2 * node + 2]);
        }
    }
}

// ==================== SEGMENT TREE (MAX) ====================

/**
 * Segment Tree for Range Maximum Queries
 */
class SegmentTreeMax {
    constructor(arr) {
        this.n = arr.length;
        this.tree = new Array(4 * this.n).fill(-Infinity);
        this.arr = arr;
        
        if (this.n > 0) {
            this._build(0, 0, this.n - 1);
        }
    }

    _build(node, start, end) {
        if (start === end) {
            this.tree[node] = this.arr[start];
        } else {
            const mid = Math.floor((start + end) / 2);
            this._build(2 * node + 1, start, mid);
            this._build(2 * node + 2, mid + 1, end);
            this.tree[node] = Math.max(this.tree[2 * node + 1], this.tree[2 * node + 2]);
        }
    }

    /**
     * Range maximum query
     * Time Complexity: O(log n)
     */
    query(l, r) {
        return this._query(0, 0, this.n - 1, l, r);
    }

    _query(node, start, end, l, r) {
        if (r < start || end < l) {
            return -Infinity;
        }
        
        if (l <= start && end <= r) {
            return this.tree[node];
        }
        
        const mid = Math.floor((start + end) / 2);
        const leftMax = this._query(2 * node + 1, start, mid, l, r);
        const rightMax = this._query(2 * node + 2, mid + 1, end, l, r);
        
        return Math.max(leftMax, rightMax);
    }

    /**
     * Point update
     */
    update(index, value) {
        this.arr[index] = value;
        this._update(0, 0, this.n - 1, index, value);
    }

    _update(node, start, end, index, value) {
        if (start === end) {
            this.tree[node] = value;
        } else {
            const mid = Math.floor((start + end) / 2);
            
            if (index <= mid) {
                this._update(2 * node + 1, start, mid, index, value);
            } else {
                this._update(2 * node + 2, mid + 1, end, index, value);
            }
            
            this.tree[node] = Math.max(this.tree[2 * node + 1], this.tree[2 * node + 2]);
        }
    }
}

// ==================== SEGMENT TREE WITH LAZY PROPAGATION ====================

/**
 * Segment Tree with Lazy Propagation for Range Updates
 * Supports range add and range sum queries
 */
class SegmentTreeLazy {
    constructor(arr) {
        this.n = arr.length;
        this.tree = new Array(4 * this.n).fill(0);
        this.lazy = new Array(4 * this.n).fill(0);
        this.arr = arr;
        
        if (this.n > 0) {
            this._build(0, 0, this.n - 1);
        }
    }

    _build(node, start, end) {
        if (start === end) {
            this.tree[node] = this.arr[start];
        } else {
            const mid = Math.floor((start + end) / 2);
            this._build(2 * node + 1, start, mid);
            this._build(2 * node + 2, mid + 1, end);
            this.tree[node] = this.tree[2 * node + 1] + this.tree[2 * node + 2];
        }
    }

    _pushDown(node, start, end) {
        if (this.lazy[node] !== 0) {
            const mid = Math.floor((start + end) / 2);
            
            // Update children
            this.tree[2 * node + 1] += this.lazy[node] * (mid - start + 1);
            this.tree[2 * node + 2] += this.lazy[node] * (end - mid);
            
            // Propagate lazy value to children
            this.lazy[2 * node + 1] += this.lazy[node];
            this.lazy[2 * node + 2] += this.lazy[node];
            
            // Clear current lazy value
            this.lazy[node] = 0;
        }
    }

    /**
     * Range update (add value to range [l, r])
     * Time Complexity: O(log n)
     * 
     * PSEUDOCODE:
     * RANGE_UPDATE(node, start, end, l, r, value):
     *   if r < start OR end < l then return
     *   if l ≤ start AND end ≤ r then
     *     tree[node] ← tree[node] + value * (end - start + 1)
     *     lazy[node] ← lazy[node] + value
     *     return
     *   end if
     *   PUSH_DOWN(node, start, end)
     *   mid ← (start + end) / 2
     *   RANGE_UPDATE(2*node, start, mid, l, r, value)
     *   RANGE_UPDATE(2*node+1, mid+1, end, l, r, value)
     *   tree[node] ← tree[2*node] + tree[2*node+1]
     */
    rangeUpdate(l, r, value) {
        this._rangeUpdate(0, 0, this.n - 1, l, r, value);
    }

    _rangeUpdate(node, start, end, l, r, value) {
        if (r < start || end < l) {
            return;
        }
        
        if (l <= start && end <= r) {
            this.tree[node] += value * (end - start + 1);
            this.lazy[node] += value;
            return;
        }
        
        this._pushDown(node, start, end);
        
        const mid = Math.floor((start + end) / 2);
        this._rangeUpdate(2 * node + 1, start, mid, l, r, value);
        this._rangeUpdate(2 * node + 2, mid + 1, end, l, r, value);
        
        this.tree[node] = this.tree[2 * node + 1] + this.tree[2 * node + 2];
    }

    /**
     * Range sum query with lazy propagation
     * Time Complexity: O(log n)
     */
    query(l, r) {
        return this._query(0, 0, this.n - 1, l, r);
    }

    _query(node, start, end, l, r) {
        if (r < start || end < l) {
            return 0;
        }
        
        if (l <= start && end <= r) {
            return this.tree[node];
        }
        
        this._pushDown(node, start, end);
        
        const mid = Math.floor((start + end) / 2);
        const leftSum = this._query(2 * node + 1, start, mid, l, r);
        const rightSum = this._query(2 * node + 2, mid + 1, end, l, r);
        
        return leftSum + rightSum;
    }
}

// ==================== MAIN / DEMO ====================

function main() {
    console.log("=== Segment Tree Demo ===\n");
    
    // Sum Segment Tree
    console.log("--- Range Sum Segment Tree ---");
    const arr = [1, 3, 5, 7, 9, 11];
    console.log(`Array: [${arr.join(", ")}]`);
    
    const sumTree = new SegmentTree(arr);
    
    console.log(`Sum of range [1, 3]: ${sumTree.query(1, 3)}`);  // 3+5+7 = 15
    console.log(`Sum of range [0, 5]: ${sumTree.query(0, 5)}`);  // All elements
    console.log(`Sum of range [2, 4]: ${sumTree.query(2, 4)}`);  // 5+7+9 = 21
    
    console.log("\nUpdating index 3 to 10...");
    sumTree.update(3, 10);
    console.log(`Sum of range [1, 3] after update: ${sumTree.query(1, 3)}`);  // 3+5+10 = 18
    
    // Min Segment Tree
    console.log("\n--- Range Min Segment Tree ---");
    const arr2 = [5, 2, 8, 1, 9, 3, 7];
    console.log(`Array: [${arr2.join(", ")}]`);
    
    const minTree = new SegmentTreeMin(arr2);
    
    console.log(`Min of range [0, 3]: ${minTree.query(0, 3)}`);  // 1
    console.log(`Min of range [4, 6]: ${minTree.query(4, 6)}`);  // 3
    console.log(`Min of range [1, 5]: ${minTree.query(1, 5)}`);  // 1
    
    // Max Segment Tree
    console.log("\n--- Range Max Segment Tree ---");
    const maxTree = new SegmentTreeMax(arr2);
    
    console.log(`Max of range [0, 3]: ${maxTree.query(0, 3)}`);  // 8
    console.log(`Max of range [4, 6]: ${maxTree.query(4, 6)}`);  // 9
    console.log(`Max of range [1, 5]: ${maxTree.query(1, 5)}`);  // 9
    
    // Lazy Propagation
    console.log("\n--- Segment Tree with Lazy Propagation ---");
    const arr3 = [1, 2, 3, 4, 5];
    console.log(`Array: [${arr3.join(", ")}]`);
    
    const lazyTree = new SegmentTreeLazy(arr3);
    
    console.log(`Sum of range [0, 4]: ${lazyTree.query(0, 4)}`);  // 15
    
    console.log("Adding 10 to range [1, 3]...");
    lazyTree.rangeUpdate(1, 3, 10);  // [1, 12, 13, 14, 5]
    
    console.log(`Sum of range [0, 4] after update: ${lazyTree.query(0, 4)}`);  // 45
    console.log(`Sum of range [1, 3] after update: ${lazyTree.query(1, 3)}`);  // 39
}

// Export for use as module
module.exports = {
    SegmentTree,
    SegmentTreeMin,
    SegmentTreeMax,
    SegmentTreeLazy
};

// Run demo if this is the main module
if (require.main === module) {
    main();
}
