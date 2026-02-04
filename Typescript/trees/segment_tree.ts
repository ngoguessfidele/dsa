/**
 * Segment Tree Implementation in TypeScript
 * 
 * A tree data structure for efficient range queries and updates.
 */

// ==================== SEGMENT TREE (SUM QUERIES) ====================

/**
 * Segment Tree for Sum Queries
 * 
 * Time Complexities:
 *   - Build: O(n)
 *   - Query: O(log n)
 *   - Update: O(log n)
 * 
 * Space Complexity: O(n)
 * 
 * Strengths:
 *   - Efficient range queries
 *   - Efficient point/range updates
 *   - Can handle various operations (sum, min, max, gcd)
 * 
 * Weaknesses:
 *   - Uses 4n space
 *   - More complex than simple arrays
 * 
 * PSEUDOCODE:
 * BUILD(arr, node, start, end):
 *   if start = end then
 *     tree[node] ← arr[start]
 *     return
 *   end if
 *   mid ← (start + end) / 2
 *   BUILD(arr, 2*node, start, mid)
 *   BUILD(arr, 2*node+1, mid+1, end)
 *   tree[node] ← tree[2*node] + tree[2*node+1]
 */
class SegmentTree {
    private tree: number[];
    private n: number;
    
    constructor(arr: number[]) {
        this.n = arr.length;
        this.tree = new Array(4 * this.n).fill(0);
        if (this.n > 0) {
            this.build(arr, 1, 0, this.n - 1);
        }
    }
    
    /**
     * Build the segment tree
     * Time Complexity: O(n)
     */
    private build(arr: number[], node: number, start: number, end: number): void {
        if (start === end) {
            this.tree[node] = arr[start];
            return;
        }
        
        const mid = Math.floor((start + end) / 2);
        this.build(arr, 2 * node, start, mid);
        this.build(arr, 2 * node + 1, mid + 1, end);
        this.tree[node] = this.tree[2 * node] + this.tree[2 * node + 1];
    }
    
    /**
     * Range sum query
     * Time Complexity: O(log n)
     * 
     * PSEUDOCODE:
     * QUERY(node, start, end, l, r):
     *   if r < start OR l > end then
     *     return 0 // Out of range
     *   end if
     *   if l ≤ start AND end ≤ r then
     *     return tree[node] // Complete overlap
     *   end if
     *   // Partial overlap
     *   mid ← (start + end) / 2
     *   leftSum ← QUERY(2*node, start, mid, l, r)
     *   rightSum ← QUERY(2*node+1, mid+1, end, l, r)
     *   return leftSum + rightSum
     */
    query(l: number, r: number): number {
        return this.queryHelper(1, 0, this.n - 1, l, r);
    }
    
    private queryHelper(node: number, start: number, end: number, l: number, r: number): number {
        if (r < start || l > end) {
            return 0; // Out of range
        }
        
        if (l <= start && end <= r) {
            return this.tree[node]; // Complete overlap
        }
        
        // Partial overlap
        const mid = Math.floor((start + end) / 2);
        const leftSum = this.queryHelper(2 * node, start, mid, l, r);
        const rightSum = this.queryHelper(2 * node + 1, mid + 1, end, l, r);
        return leftSum + rightSum;
    }
    
    /**
     * Point update
     * Time Complexity: O(log n)
     * 
     * PSEUDOCODE:
     * UPDATE(node, start, end, idx, val):
     *   if start = end then
     *     tree[node] ← val
     *     return
     *   end if
     *   mid ← (start + end) / 2
     *   if idx ≤ mid then
     *     UPDATE(2*node, start, mid, idx, val)
     *   else
     *     UPDATE(2*node+1, mid+1, end, idx, val)
     *   end if
     *   tree[node] ← tree[2*node] + tree[2*node+1]
     */
    update(idx: number, val: number): void {
        this.updateHelper(1, 0, this.n - 1, idx, val);
    }
    
    private updateHelper(node: number, start: number, end: number, idx: number, val: number): void {
        if (start === end) {
            this.tree[node] = val;
            return;
        }
        
        const mid = Math.floor((start + end) / 2);
        if (idx <= mid) {
            this.updateHelper(2 * node, start, mid, idx, val);
        } else {
            this.updateHelper(2 * node + 1, mid + 1, end, idx, val);
        }
        
        this.tree[node] = this.tree[2 * node] + this.tree[2 * node + 1];
    }
}

// ==================== SEGMENT TREE (MIN QUERIES) ====================

/**
 * Segment Tree for Minimum Queries
 */
class SegmentTreeMin {
    private tree: number[];
    private n: number;
    
    constructor(arr: number[]) {
        this.n = arr.length;
        this.tree = new Array(4 * this.n).fill(Infinity);
        if (this.n > 0) {
            this.build(arr, 1, 0, this.n - 1);
        }
    }
    
    private build(arr: number[], node: number, start: number, end: number): void {
        if (start === end) {
            this.tree[node] = arr[start];
            return;
        }
        
        const mid = Math.floor((start + end) / 2);
        this.build(arr, 2 * node, start, mid);
        this.build(arr, 2 * node + 1, mid + 1, end);
        this.tree[node] = Math.min(this.tree[2 * node], this.tree[2 * node + 1]);
    }
    
    /**
     * Range minimum query
     * Time Complexity: O(log n)
     */
    query(l: number, r: number): number {
        return this.queryHelper(1, 0, this.n - 1, l, r);
    }
    
    private queryHelper(node: number, start: number, end: number, l: number, r: number): number {
        if (r < start || l > end) {
            return Infinity;
        }
        
        if (l <= start && end <= r) {
            return this.tree[node];
        }
        
        const mid = Math.floor((start + end) / 2);
        const leftMin = this.queryHelper(2 * node, start, mid, l, r);
        const rightMin = this.queryHelper(2 * node + 1, mid + 1, end, l, r);
        return Math.min(leftMin, rightMin);
    }
    
    /**
     * Point update
     */
    update(idx: number, val: number): void {
        this.updateHelper(1, 0, this.n - 1, idx, val);
    }
    
    private updateHelper(node: number, start: number, end: number, idx: number, val: number): void {
        if (start === end) {
            this.tree[node] = val;
            return;
        }
        
        const mid = Math.floor((start + end) / 2);
        if (idx <= mid) {
            this.updateHelper(2 * node, start, mid, idx, val);
        } else {
            this.updateHelper(2 * node + 1, mid + 1, end, idx, val);
        }
        
        this.tree[node] = Math.min(this.tree[2 * node], this.tree[2 * node + 1]);
    }
}

// ==================== SEGMENT TREE (MAX QUERIES) ====================

/**
 * Segment Tree for Maximum Queries
 */
class SegmentTreeMax {
    private tree: number[];
    private n: number;
    
    constructor(arr: number[]) {
        this.n = arr.length;
        this.tree = new Array(4 * this.n).fill(-Infinity);
        if (this.n > 0) {
            this.build(arr, 1, 0, this.n - 1);
        }
    }
    
    private build(arr: number[], node: number, start: number, end: number): void {
        if (start === end) {
            this.tree[node] = arr[start];
            return;
        }
        
        const mid = Math.floor((start + end) / 2);
        this.build(arr, 2 * node, start, mid);
        this.build(arr, 2 * node + 1, mid + 1, end);
        this.tree[node] = Math.max(this.tree[2 * node], this.tree[2 * node + 1]);
    }
    
    /**
     * Range maximum query
     */
    query(l: number, r: number): number {
        return this.queryHelper(1, 0, this.n - 1, l, r);
    }
    
    private queryHelper(node: number, start: number, end: number, l: number, r: number): number {
        if (r < start || l > end) {
            return -Infinity;
        }
        
        if (l <= start && end <= r) {
            return this.tree[node];
        }
        
        const mid = Math.floor((start + end) / 2);
        const leftMax = this.queryHelper(2 * node, start, mid, l, r);
        const rightMax = this.queryHelper(2 * node + 1, mid + 1, end, l, r);
        return Math.max(leftMax, rightMax);
    }
    
    /**
     * Point update
     */
    update(idx: number, val: number): void {
        this.updateHelper(1, 0, this.n - 1, idx, val);
    }
    
    private updateHelper(node: number, start: number, end: number, idx: number, val: number): void {
        if (start === end) {
            this.tree[node] = val;
            return;
        }
        
        const mid = Math.floor((start + end) / 2);
        if (idx <= mid) {
            this.updateHelper(2 * node, start, mid, idx, val);
        } else {
            this.updateHelper(2 * node + 1, mid + 1, end, idx, val);
        }
        
        this.tree[node] = Math.max(this.tree[2 * node], this.tree[2 * node + 1]);
    }
}

// ==================== SEGMENT TREE WITH LAZY PROPAGATION ====================

/**
 * Segment Tree with Lazy Propagation (Range Updates)
 * 
 * Supports efficient range updates in O(log n)
 * 
 * PSEUDOCODE:
 * RANGE_UPDATE(node, start, end, l, r, val):
 *   PUSH_DOWN(node) // Apply pending updates
 *   if r < start OR l > end then
 *     return
 *   end if
 *   if l ≤ start AND end ≤ r then
 *     tree[node] ← tree[node] + val * (end - start + 1)
 *     if start ≠ end then
 *       lazy[2*node] ← lazy[2*node] + val
 *       lazy[2*node+1] ← lazy[2*node+1] + val
 *     end if
 *     return
 *   end if
 *   mid ← (start + end) / 2
 *   RANGE_UPDATE(2*node, start, mid, l, r, val)
 *   RANGE_UPDATE(2*node+1, mid+1, end, l, r, val)
 *   tree[node] ← tree[2*node] + tree[2*node+1]
 */
class SegmentTreeLazy {
    private tree: number[];
    private lazy: number[];
    private n: number;
    
    constructor(arr: number[]) {
        this.n = arr.length;
        this.tree = new Array(4 * this.n).fill(0);
        this.lazy = new Array(4 * this.n).fill(0);
        if (this.n > 0) {
            this.build(arr, 1, 0, this.n - 1);
        }
    }
    
    private build(arr: number[], node: number, start: number, end: number): void {
        if (start === end) {
            this.tree[node] = arr[start];
            return;
        }
        
        const mid = Math.floor((start + end) / 2);
        this.build(arr, 2 * node, start, mid);
        this.build(arr, 2 * node + 1, mid + 1, end);
        this.tree[node] = this.tree[2 * node] + this.tree[2 * node + 1];
    }
    
    /**
     * Push down lazy values
     */
    private pushDown(node: number, start: number, end: number): void {
        if (this.lazy[node] !== 0) {
            this.tree[node] += this.lazy[node] * (end - start + 1);
            
            if (start !== end) {
                this.lazy[2 * node] += this.lazy[node];
                this.lazy[2 * node + 1] += this.lazy[node];
            }
            
            this.lazy[node] = 0;
        }
    }
    
    /**
     * Range update (add val to all elements in [l, r])
     * Time Complexity: O(log n)
     */
    rangeUpdate(l: number, r: number, val: number): void {
        this.rangeUpdateHelper(1, 0, this.n - 1, l, r, val);
    }
    
    private rangeUpdateHelper(node: number, start: number, end: number, l: number, r: number, val: number): void {
        this.pushDown(node, start, end);
        
        if (r < start || l > end) {
            return;
        }
        
        if (l <= start && end <= r) {
            this.tree[node] += val * (end - start + 1);
            if (start !== end) {
                this.lazy[2 * node] += val;
                this.lazy[2 * node + 1] += val;
            }
            return;
        }
        
        const mid = Math.floor((start + end) / 2);
        this.rangeUpdateHelper(2 * node, start, mid, l, r, val);
        this.rangeUpdateHelper(2 * node + 1, mid + 1, end, l, r, val);
        this.tree[node] = this.tree[2 * node] + this.tree[2 * node + 1];
    }
    
    /**
     * Range sum query
     * Time Complexity: O(log n)
     */
    query(l: number, r: number): number {
        return this.queryHelper(1, 0, this.n - 1, l, r);
    }
    
    private queryHelper(node: number, start: number, end: number, l: number, r: number): number {
        this.pushDown(node, start, end);
        
        if (r < start || l > end) {
            return 0;
        }
        
        if (l <= start && end <= r) {
            return this.tree[node];
        }
        
        const mid = Math.floor((start + end) / 2);
        const leftSum = this.queryHelper(2 * node, start, mid, l, r);
        const rightSum = this.queryHelper(2 * node + 1, mid + 1, end, l, r);
        return leftSum + rightSum;
    }
    
    /**
     * Point update
     */
    update(idx: number, val: number): void {
        this.rangeUpdate(idx, idx, val);
    }
}

// ==================== MAIN / DEMO ====================

function main(): void {
    console.log("=== Segment Tree Demo (TypeScript) ===\n");
    
    const arr = [1, 3, 5, 7, 9, 11];
    console.log(`Original array: [${arr.join(", ")}]`);
    
    // Sum Segment Tree
    console.log("\n--- Segment Tree (Sum) ---");
    const sumTree = new SegmentTree(arr);
    console.log(`Sum [0, 5]: ${sumTree.query(0, 5)}`); // Sum of all
    console.log(`Sum [1, 3]: ${sumTree.query(1, 3)}`); // 3 + 5 + 7 = 15
    console.log(`Sum [2, 4]: ${sumTree.query(2, 4)}`); // 5 + 7 + 9 = 21
    
    sumTree.update(2, 10); // Change arr[2] from 5 to 10
    console.log("After update arr[2] = 10:");
    console.log(`Sum [1, 3]: ${sumTree.query(1, 3)}`); // 3 + 10 + 7 = 20
    
    // Min Segment Tree
    console.log("\n--- Segment Tree (Min) ---");
    const minTree = new SegmentTreeMin(arr);
    console.log(`Min [0, 5]: ${minTree.query(0, 5)}`); // 1
    console.log(`Min [2, 5]: ${minTree.query(2, 5)}`); // 5
    console.log(`Min [3, 4]: ${minTree.query(3, 4)}`); // 7
    
    // Max Segment Tree
    console.log("\n--- Segment Tree (Max) ---");
    const maxTree = new SegmentTreeMax(arr);
    console.log(`Max [0, 5]: ${maxTree.query(0, 5)}`); // 11
    console.log(`Max [0, 2]: ${maxTree.query(0, 2)}`); // 5
    console.log(`Max [1, 4]: ${maxTree.query(1, 4)}`); // 9
    
    // Lazy Segment Tree
    console.log("\n--- Segment Tree with Lazy Propagation ---");
    const lazyTree = new SegmentTreeLazy([1, 2, 3, 4, 5]);
    console.log("Array: [1, 2, 3, 4, 5]");
    console.log(`Sum [0, 4]: ${lazyTree.query(0, 4)}`); // 15
    
    lazyTree.rangeUpdate(1, 3, 10); // Add 10 to indices 1, 2, 3
    console.log("After adding 10 to range [1, 3]:");
    console.log(`Sum [0, 4]: ${lazyTree.query(0, 4)}`); // 1 + 12 + 13 + 14 + 5 = 45
    console.log(`Sum [1, 3]: ${lazyTree.query(1, 3)}`); // 12 + 13 + 14 = 39
    
    lazyTree.rangeUpdate(0, 4, 5); // Add 5 to all
    console.log("After adding 5 to range [0, 4]:");
    console.log(`Sum [0, 4]: ${lazyTree.query(0, 4)}`); // 45 + 25 = 70
}

// Export for use as module
export {
    SegmentTree,
    SegmentTreeMin,
    SegmentTreeMax,
    SegmentTreeLazy
};

// Run demo
main();
