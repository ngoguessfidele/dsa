"""
Trie Implementation in Python

This file contains implementations of trie (prefix tree) data structures
including basic trie, compressed trie, and ternary search tree.
"""


# ==================== BASIC TRIE ====================

class TrieNode:
    """Trie Node"""
    def __init__(self):
        self.children = {}
        self.is_end_of_word = False
        self.count = 0  # Number of words passing through this node


class Trie:
    """
    Trie (Prefix Tree)

    Strengths:
      - Fast prefix searches O(m) where m is key length
      - Efficient string storage with common prefixes
      - Good for autocomplete and spell checking
      - Supports prefix-based operations

    Weaknesses:
      - High memory usage for sparse data
      - Not good for very long keys
      - Complex implementation
    """

    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        """
        Insert word into trie
        Time Complexity: O(m) where m is word length
        """
        node = self.root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
            node.count += 1
        node.is_end_of_word = True

    def search(self, word):
        """
        Search for exact word
        Time Complexity: O(m)
        """
        node = self.root
        for char in word:
            if char not in node.children:
                return False
            node = node.children[char]
        return node.is_end_of_word

    def starts_with(self, prefix):
        """
        Check if any word starts with given prefix
        Time Complexity: O(m)
        """
        node = self.root
        for char in prefix:
            if char not in node.children:
                return False
            node = node.children[char]
        return True

    def count_words_with_prefix(self, prefix):
        """
        Count words that start with given prefix
        Time Complexity: O(m)
        """
        node = self.root
        for char in prefix:
            if char not in node.children:
                return 0
            node = node.children[char]
        return node.count

    def delete(self, word):
        """
        Delete word from trie
        Time Complexity: O(m)
        """
        def _delete_helper(node, word, index):
            if index == len(word):
                if not node.is_end_of_word:
                    return False
                node.is_end_of_word = False
                return len(node.children) == 0

            char = word[index]
            if char not in node.children:
                return False

            should_delete_child = _delete_helper(node.children[char], word, index + 1)

            if should_delete_child:
                del node.children[char]
                node.count -= 1
            else:
                return False

            return len(node.children) == 0 and not node.is_end_of_word

        return _delete_helper(self.root, word, 0)

    def get_all_words(self):
        """
        Get all words in trie
        Time Complexity: O(total characters)
        """
        result = []

        def dfs(node, current_word):
            if node.is_end_of_word:
                result.append(current_word)

            for char in sorted(node.children.keys()):
                dfs(node.children[char], current_word + char)

        dfs(self.root, "")
        return result

    def autocomplete(self, prefix):
        """
        Get all words that start with prefix
        Time Complexity: O(m + k) where k is number of completions
        """
        node = self.root
        for char in prefix:
            if char not in node.children:
                return []
            node = node.children[char]

        result = []

        def dfs(current_node, current_word):
            if current_node.is_end_of_word:
                result.append(prefix + current_word)

            for char in sorted(current_node.children.keys()):
                dfs(current_node.children[char], current_word + char)

        dfs(node, "")
        return result

    def longest_common_prefix(self):
        """
        Find longest common prefix of all words
        Time Complexity: O(total characters)
        """
        if not self.root.children:
            return ""

        prefix = ""
        node = self.root

        while len(node.children) == 1 and not node.is_end_of_word:
            char = next(iter(node.children.keys()))
            prefix += char
            node = node.children[char]

        return prefix


# ==================== COMPRESSED TRIE (RADIX TREE) ====================

class CompressedTrieNode:
    """Compressed Trie Node"""
    def __init__(self):
        self.children = {}
        self.is_end_of_word = False
        self.prefix = ""  # Store the prefix string


class CompressedTrie:
    """
    Compressed Trie (Radix Tree)

    Strengths:
      - More memory efficient than regular trie
      - Combines common prefixes into single nodes
      - Good for memory-constrained applications
      - Still fast for prefix operations

    Weaknesses:
      - More complex implementation
      - Harder to modify
      - Less intuitive than regular trie
    """

    def __init__(self):
        self.root = CompressedTrieNode()

    def insert(self, word):
        """
        Insert word into compressed trie
        Time Complexity: O(m)
        """
        if not word:
            self.root.is_end_of_word = True
            return

        node = self.root
        i = 0

        while i < len(word):
            found = False
            for child_prefix, child_node in node.children.items():
                # Find common prefix
                common_len = 0
                min_len = min(len(child_prefix), len(word) - i)

                for j in range(min_len):
                    if child_prefix[j] == word[i + j]:
                        common_len += 1
                    else:
                        break

                if common_len > 0:
                    if common_len == len(child_prefix):
                        # Complete match, continue with remaining word
                        node = child_node
                        i += common_len
                    else:
                        # Partial match, split the node
                        remaining_prefix = child_prefix[common_len:]
                        new_node = CompressedTrieNode()
                        new_node.prefix = remaining_prefix
                        new_node.children = child_node.children
                        new_node.is_end_of_word = child_node.is_end_of_word

                        child_node.prefix = child_prefix[:common_len]
                        child_node.children = {remaining_prefix[0]: new_node}
                        child_node.is_end_of_word = False

                        # Insert remaining word
                        remaining_word = word[i + common_len:]
                        if remaining_word:
                            new_child = CompressedTrieNode()
                            new_child.prefix = remaining_word
                            new_child.is_end_of_word = True
                            child_node.children[remaining_word[0]] = new_child
                        else:
                            child_node.is_end_of_word = True

                    found = True
                    break

            if not found:
                # No matching child, create new one
                new_node = CompressedTrieNode()
                new_node.prefix = word[i:]
                new_node.is_end_of_word = True
                node.children[word[i]] = new_node
                break

    def search(self, word):
        """
        Search for exact word
        Time Complexity: O(m)
        """
        node = self.root
        i = 0

        while i < len(word):
            found = False
            for child_prefix, child_node in node.children.items():
                if word[i:i + len(child_prefix)] == child_prefix:
                    i += len(child_prefix)
                    node = child_node
                    found = True
                    break

            if not found:
                return False

        return node.is_end_of_word

    def starts_with(self, prefix):
        """
        Check if any word starts with given prefix
        Time Complexity: O(m)
        """
        node = self.root
        i = 0

        while i < len(prefix):
            found = False
            for child_prefix, child_node in node.children.items():
                common_len = min(len(child_prefix), len(prefix) - i)
                if prefix[i:i + common_len] == child_prefix[:common_len]:
                    if len(child_prefix) <= len(prefix) - i:
                        i += len(child_prefix)
                        node = child_node
                    else:
                        # Prefix is within current child prefix
                        return True
                    found = True
                    break

            if not found:
                return False

        return True


# ==================== TERNARY SEARCH TREE ====================

class TernarySearchTreeNode:
    """Ternary Search Tree Node"""
    def __init__(self, char):
        self.char = char
        self.left = None
        self.middle = None
        self.right = None
        self.is_end_of_word = False


class TernarySearchTree:
    """
    Ternary Search Tree

    Strengths:
      - Space efficient (3 pointers per node)
      - Fast search operations
      - Good for sorted traversal
      - Supports prefix operations

    Weaknesses:
      - Complex implementation
      - Not as memory efficient as compressed trie
      - Harder to understand than regular trie
    """

    def __init__(self):
        self.root = None

    def insert(self, word):
        """
        Insert word into ternary search tree
        Time Complexity: O(m)
        """
        self.root = self._insert_helper(self.root, word, 0)

    def _insert_helper(self, node, word, index):
        char = word[index]

        if node is None:
            node = TernarySearchTreeNode(char)

        if char < node.char:
            node.left = self._insert_helper(node.left, word, index)
        elif char > node.char:
            node.right = self._insert_helper(node.right, word, index)
        else:
            if index + 1 < len(word):
                node.middle = self._insert_helper(node.middle, word, index + 1)
            else:
                node.is_end_of_word = True

        return node

    def search(self, word):
        """
        Search for exact word
        Time Complexity: O(m)
        """
        return self._search_helper(self.root, word, 0)

    def _search_helper(self, node, word, index):
        if node is None:
            return False

        char = word[index]

        if char < node.char:
            return self._search_helper(node.left, word, index)
        elif char > node.char:
            return self._search_helper(node.right, word, index)
        else:
            if index + 1 == len(word):
                return node.is_end_of_word
            return self._search_helper(node.middle, word, index + 1)

    def starts_with(self, prefix):
        """
        Check if any word starts with given prefix
        Time Complexity: O(m)
        """
        return self._starts_with_helper(self.root, prefix, 0)

    def _starts_with_helper(self, node, prefix, index):
        if node is None:
            return False

        char = prefix[index]

        if char < node.char:
            return self._starts_with_helper(node.left, prefix, index)
        elif char > node.char:
            return self._starts_with_helper(node.right, prefix, index)
        else:
            if index + 1 == len(prefix):
                return True
            return self._starts_with_helper(node.middle, prefix, index + 1)

    def traverse(self):
        """
        Traverse tree in sorted order
        Time Complexity: O(n)
        """
        result = []
        self._traverse_helper(self.root, "", result)
        return result

    def _traverse_helper(self, node, current_word, result):
        if node is None:
            return

        # Left subtree
        self._traverse_helper(node.left, current_word, result)

        # Current node
        new_word = current_word + node.char
        if node.is_end_of_word:
            result.append(new_word)

        # Middle subtree
        self._traverse_helper(node.middle, new_word, result)

        # Right subtree
        self._traverse_helper(node.right, current_word, result)


# ==================== SUFFIX TREE (ADVANCED) ====================

class SuffixTreeNode:
    """Suffix Tree Node"""
    def __init__(self):
        self.children = {}
        self.start = -1
        self.end = -1
        self.suffix_link = None


class SuffixTree:
    """
    Suffix Tree - Advanced data structure for string processing

    Strengths:
      - Fast substring search O(m)
      - Supports multiple pattern matching
      - Good for bioinformatics applications
      - Linear time construction (Ukkonen's algorithm)

    Weaknesses:
      - Very complex implementation
      - High memory usage
      - Difficult to construct and maintain
    """

    def __init__(self, text):
        self.text = text + "$"  # Add sentinel character
        self.root = SuffixTreeNode()
        self.active_node = self.root
        self.active_edge = -1
        self.active_length = 0
        self.remaining = 0
        self.leaf_end = -1
        self.root.end = -1
        self.size = len(self.text)

        self.build_suffix_tree()

    def build_suffix_tree(self):
        """Build suffix tree using Ukkonen's algorithm"""
        # Implementation of Ukkonen's algorithm is complex
        # This is a simplified version for demonstration
        for i in range(len(self.text)):
            self.extend_suffix_tree(i)

    def extend_suffix_tree(self, pos):
        """Extend suffix tree by adding character at position pos"""
        self.leaf_end = pos
        self.remaining += 1
        last_new_node = None

        while self.remaining > 0:
            if self.active_length == 0:
                self.active_edge = pos

            if self.text[self.active_edge] not in self.active_node.children:
                # Create new leaf node
                self.active_node.children[self.text[self.active_edge]] = SuffixTreeNode()
                new_node = self.active_node.children[self.text[self.active_edge]]
                new_node.start = pos
                new_node.end = self.leaf_end

                if last_new_node is not None:
                    last_new_node.suffix_link = self.active_node
                    last_new_node = new_node
            else:
                # Walk down the tree
                next_node = self.active_node.children[self.text[self.active_edge]]
                if self.walk_down(next_node):
                    continue

                if self.text[next_node.start + self.active_length] == self.text[pos]:
                    if last_new_node is not None and self.active_node != self.root:
                        last_new_node.suffix_link = self.active_node
                        last_new_node = None
                    self.active_length += 1
                    break

                # Split the edge
                split_end = next_node.start + self.active_length - 1
                split_node = SuffixTreeNode()
                split_node.start = next_node.start
                split_node.end = split_end
                self.active_node.children[self.text[self.active_edge]] = split_node

                new_leaf = SuffixTreeNode()
                new_leaf.start = pos
                new_leaf.end = self.leaf_end
                split_node.children[self.text[pos]] = new_leaf

                next_node.start += self.active_length
                split_node.children[self.text[next_node.start]] = next_node

                if last_new_node is not None:
                    last_new_node.suffix_link = split_node

                last_new_node = split_node

            self.remaining -= 1

            if self.active_node == self.root and self.active_length > 0:
                self.active_length -= 1
                self.active_edge = pos - self.remaining + 1
            elif self.active_node != self.root:
                self.active_node = self.active_node.suffix_link

    def walk_down(self, node):
        """Walk down the tree"""
        if self.active_length >= node.end - node.start + 1:
            self.active_edge += node.end - node.start + 1
            self.active_length -= node.end - node.start + 1
            self.active_node = node
            return True
        return False

    def search_pattern(self, pattern):
        """
        Search for pattern in the text
        Time Complexity: O(m)
        """
        node = self.root
        for char in pattern:
            if char not in node.children:
                return False
            node = node.children[char]
        return True


# ==================== APPLICATIONS ====================

def word_break_problem(word_dict, word):
    """
    Word Break Problem using Trie
    Time Complexity: O(n^2) where n is word length
    """
    if not word:
        return True

    trie = Trie()
    for w in word_dict:
        trie.insert(w)

    n = len(word)
    dp = [False] * (n + 1)
    dp[0] = True

    for i in range(1, n + 1):
        for j in range(i):
            if dp[j] and trie.search(word[j:i]):
                dp[i] = True
                break

    return dp[n]


def find_unique_prefixes(words):
    """
    Find shortest unique prefixes for each word
    Time Complexity: O(n*m) where n is number of words, m is average word length
    """
    trie = Trie()
    for word in words:
        trie.insert(word)

    result = {}

    def find_prefix(node, current_prefix, word):
        if node.is_end_of_word and len(node.children) == 0:
            result[word] = current_prefix
            return

        if node.is_end_of_word:
            result[word] = current_prefix

        for char in sorted(node.children.keys()):
            find_prefix(node.children[char], current_prefix + char, word)

    for word in words:
        node = trie.root
        prefix = ""
        for char in word:
            prefix += char
            node = node.children[char]
            if node.count == 1:
                result[word] = prefix
                break

    return result


# ==================== MAIN / DEMO ====================

def main():
    print("=== Trie Implementation Demo ===\n")

    # Basic Trie Demo
    print("--- Basic Trie ---")
    trie = Trie()

    words = ["apple", "app", "application", "bat", "ball", "cat"]
    print(f"Inserting words: {words}")
    for word in words:
        trie.insert(word)

    print(f"Search 'app': {trie.search('app')}")  # True
    print(f"Search 'apple': {trie.search('apple')}")  # True
    print(f"Search 'appl': {trie.search('appl')}")  # False
    print(f"Starts with 'app': {trie.starts_with('app')}")  # True
    print(f"Starts with 'ba': {trie.starts_with('ba')}")  # True
    print(f"Words with prefix 'app': {trie.count_words_with_prefix('app')}")  # 3

    print(f"All words: {trie.get_all_words()}")
    print(f"Autocomplete 'app': {trie.autocomplete('app')}")
    print(f"Longest common prefix: '{trie.longest_common_prefix()}'")

    # Delete operation
    trie.delete("app")
    print(f"After deleting 'app', search 'app': {trie.search('app')}")  # False
    print(f"Words with prefix 'app': {trie.count_words_with_prefix('app')}")  # 2

    # Compressed Trie Demo
    print("\n--- Compressed Trie ---")
    ct = CompressedTrie()

    compressed_words = ["apple", "app", "application", "ape"]
    print(f"Inserting words: {compressed_words}")
    for word in compressed_words:
        ct.insert(word)

    print(f"Search 'apple': {ct.search('apple')}")  # True
    print(f"Search 'app': {ct.search('app')}")  # True
    print(f"Starts with 'ap': {ct.starts_with('ap')}")  # True

    # Ternary Search Tree Demo
    print("\n--- Ternary Search Tree ---")
    tst = TernarySearchTree()

    tst_words = ["car", "cat", "can", "dog", "dot"]
    print(f"Inserting words: {tst_words}")
    for word in tst_words:
        tst.insert(word)

    print(f"Search 'cat': {tst.search('cat')}")  # True
    print(f"Search 'cap': {tst.search('cap')}")  # False
    print(f"Starts with 'ca': {tst.starts_with('ca')}")  # True
    print(f"Sorted traversal: {tst.traverse()}")

    # Applications Demo
    print("\n--- Applications ---")

    # Word break problem
    word_dict = ["leet", "code"]
    test_word = "leetcode"
    can_break = word_break_problem(word_dict, test_word)
    print(f"Can break '{test_word}' using {word_dict}: {can_break}")

    # Unique prefixes
    prefix_words = ["zebra", "dog", "duck", "dove"]
    prefixes = find_unique_prefixes(prefix_words)
    print(f"Unique prefixes for {prefix_words}:")
    for word, prefix in prefixes.items():
        print(f"  {word}: '{prefix}'")

    # Suffix Tree Demo (simplified)
    print("\n--- Suffix Tree (Basic) ---")
    text = "banana"
    st = SuffixTree(text)
    print(f"Text: '{text}'")
    print(f"Search pattern 'ana': {st.search_pattern('ana')}")  # True
    print(f"Search pattern 'xyz': {st.search_pattern('xyz')}")  # False


if __name__ == "__main__":
    main()
