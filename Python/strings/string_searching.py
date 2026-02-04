"""
String Searching Algorithms in Python

This file contains implementations of various string searching algorithms
including naive search, KMP, Rabin-Karp, Boyer-Moore, and Z-Algorithm.
"""

# ==================== NAIVE STRING SEARCH ====================

"""
Naive String Search
Time Complexity: O(n * m) where n is text length, m is pattern length
Space Complexity: O(1)

Strengths:
  - Simple to implement
  - No preprocessing required
  - Good for short patterns
  - Works with any character set

Weaknesses:
  - Slow for large texts O(n * m)
  - Doesn't learn from mismatches
  - Inefficient for repetitive patterns

PSEUDOCODE:
NAIVE_SEARCH(text, pattern):
  n ← length(text)
  m ← length(pattern)
  positions ← empty list
  
  for i ← 0 to n - m do
    j ← 0
    while j < m AND text[i + j] = pattern[j] do
      j ← j + 1
    end while
    if j = m then
      positions.append(i)
    end if
  end for
  
  return positions
"""
def naive_search(text, pattern):
    n = len(text)
    m = len(pattern)
    positions = []
    
    if m == 0 or m > n:
        return positions
    
    for i in range(n - m + 1):
        j = 0
        
        while j < m and text[i + j] == pattern[j]:
            j += 1
        
        if j == m:
            positions.append(i)
    
    return positions


# ==================== KMP (KNUTH-MORRIS-PRATT) ====================

"""
KMP Algorithm
Time Complexity: O(n + m)
Space Complexity: O(m) for failure function

Strengths:
  - Linear time complexity
  - Never backtracks in text
  - Efficient for patterns with repeated prefixes
  - Guaranteed worst-case performance

Weaknesses:
  - Requires preprocessing (failure function)
  - Extra space for failure table
  - Complex to understand
  - Not cache-friendly

PSEUDOCODE:
COMPUTE_LPS(pattern):
  lps ← array of size m, all zeros
  length ← 0
  i ← 1
  
  while i < m do
    if pattern[i] = pattern[length] then
      length ← length + 1
      lps[i] ← length
      i ← i + 1
    else
      if length ≠ 0 then
        length ← lps[length - 1]
      else
        lps[i] ← 0
        i ← i + 1
      end if
    end if
  end while
  
  return lps

KMP_SEARCH(text, pattern):
  lps ← COMPUTE_LPS(pattern)
  positions ← empty list
  i ← 0 // text index
  j ← 0 // pattern index
  
  while i < n do
    if pattern[j] = text[i] then
      i ← i + 1
      j ← j + 1
    end if
    
    if j = m then
      positions.append(i - j)
      j ← lps[j - 1]
    else if i < n AND pattern[j] ≠ text[i] then
      if j ≠ 0 then
        j ← lps[j - 1]
      else
        i ← i + 1
      end if
    end if
  end while
  
  return positions
"""
def compute_lps(pattern):
    m = len(pattern)
    lps = [0] * m
    length = 0
    i = 1
    
    while i < m:
        if pattern[i] == pattern[length]:
            length += 1
            lps[i] = length
            i += 1
        else:
            if length != 0:
                length = lps[length - 1]
            else:
                lps[i] = 0
                i += 1
    
    return lps


def kmp_search(text, pattern):
    n = len(text)
    m = len(pattern)
    positions = []
    
    if m == 0 or m > n:
        return positions
    
    lps = compute_lps(pattern)
    i = 0  # text index
    j = 0  # pattern index
    
    while i < n:
        if pattern[j] == text[i]:
            i += 1
            j += 1
        
        if j == m:
            positions.append(i - j)
            j = lps[j - 1]
        elif i < n and pattern[j] != text[i]:
            if j != 0:
                j = lps[j - 1]
            else:
                i += 1
    
    return positions


# ==================== RABIN-KARP ====================

"""
Rabin-Karp Algorithm
Time Complexity: O(n + m) average, O(n * m) worst case
Space Complexity: O(1)

Strengths:
  - Good average case performance
  - Can search for multiple patterns
  - Simple hash-based approach
  - Works well for plagiarism detection

Weaknesses:
  - O(n * m) worst case with hash collisions
  - Hash function choice matters
  - Spurious hits need verification
  - Not as fast as KMP for single pattern

PSEUDOCODE:
RABIN_KARP(text, pattern):
  d ← 256 // number of characters
  q ← prime number
  h ← d^(m-1) mod q
  p ← hash(pattern)
  t ← hash(text[0..m-1])
  
  for i ← 0 to n - m do
    if p = t then
      if text[i..i+m-1] = pattern then
        positions.append(i)
      end if
    end if
    
    if i < n - m then
      // Rolling hash
      t ← (d * (t - text[i] * h) + text[i + m]) mod q
    end if
  end for
  
  return positions
"""
def rabin_karp(text, pattern):
    n = len(text)
    m = len(pattern)
    positions = []
    
    if m == 0 or m > n:
        return positions
    
    d = 256  # Number of characters in alphabet
    q = 101  # A prime number
    
    h = 1
    p = 0  # Hash value for pattern
    t = 0  # Hash value for text
    
    # Calculate h = d^(m-1) mod q
    for i in range(m - 1):
        h = (h * d) % q
    
    # Calculate initial hash values
    for i in range(m):
        p = (d * p + ord(pattern[i])) % q
        t = (d * t + ord(text[i])) % q
    
    # Slide pattern over text
    for i in range(n - m + 1):
        # Check if hash values match
        if p == t:
            # Verify character by character
            match = True
            for j in range(m):
                if text[i + j] != pattern[j]:
                    match = False
                    break
            if match:
                positions.append(i)
        
        # Calculate hash for next window
        if i < n - m:
            t = (d * (t - ord(text[i]) * h) + ord(text[i + m])) % q
            
            # Handle negative hash
            if t < 0:
                t += q
    
    return positions


# ==================== BOYER-MOORE ====================

"""
Boyer-Moore Algorithm (Bad Character Rule)
Time Complexity: O(n/m) best case, O(n * m) worst case
Space Complexity: O(k) where k is alphabet size

Strengths:
  - Often sublinear in practice
  - Skips portions of text
  - Best for large alphabets
  - Very fast for natural language

Weaknesses:
  - Complex preprocessing
  - Worst case O(n * m)
  - More space for skip tables
  - Less effective for small alphabets

PSEUDOCODE:
BOYER_MOORE(text, pattern):
  badChar ← BUILD_BAD_CHAR_TABLE(pattern)
  positions ← empty list
  s ← 0 // shift of pattern with respect to text
  
  while s ≤ n - m do
    j ← m - 1
    while j ≥ 0 AND pattern[j] = text[s + j] do
      j ← j - 1
    end while
    
    if j < 0 then
      positions.append(s)
      s ← s + (s + m < n ? m - badChar[text[s + m]] : 1)
    else
      s ← s + max(1, j - badChar[text[s + j]])
    end if
  end while
  
  return positions
"""
def build_bad_char_table(pattern):
    table = {}
    m = len(pattern)
    
    # Initialize all characters to -1 (not in pattern)
    for i in range(m - 1):
        table[pattern[i]] = i
    
    return table


def boyer_moore(text, pattern):
    n = len(text)
    m = len(pattern)
    positions = []
    
    if m == 0 or m > n:
        return positions
    
    bad_char = build_bad_char_table(pattern)
    s = 0  # Shift
    
    while s <= n - m:
        j = m - 1
        
        # Match from right to left
        while j >= 0 and pattern[j] == text[s + j]:
            j -= 1
        
        if j < 0:
            # Pattern found
            positions.append(s)
            
            # Shift to align next character in text with last occurrence in pattern
            if s + m < n:
                next_char = text[s + m]
                s += m - bad_char.get(next_char, -1)
            else:
                s += 1
        else:
            # Shift based on bad character rule
            bad_char_shift = bad_char.get(text[s + j], -1)
            s += max(1, j - bad_char_shift)
    
    return positions


# ==================== Z-ALGORITHM ====================

"""
Z-Algorithm
Time Complexity: O(n + m)
Space Complexity: O(n + m)

Strengths:
  - Linear time complexity
  - Simple to implement
  - Useful for many string problems
  - Can find all occurrences efficiently

Weaknesses:
  - Requires extra space for Z array
  - Needs concatenation with special character

PSEUDOCODE:
Z_ALGORITHM(s):
  z ← array of size n
  l ← 0, r ← 0
  
  for i ← 1 to n-1 do
    if i < r then
      z[i] ← min(r - i, z[i - l])
    end if
    while i + z[i] < n AND s[z[i]] = s[i + z[i]] do
      z[i]++
    end while
    if i + z[i] > r then
      l ← i
      r ← i + z[i]
    end if
  end for
  
  return z
"""
def z_algorithm(s):
    n = len(s)
    z = [0] * n
    l, r = 0, 0
    
    for i in range(1, n):
        if i < r:
            z[i] = min(r - i, z[i - l])
        
        while i + z[i] < n and s[z[i]] == s[i + z[i]]:
            z[i] += 1
        
        if i + z[i] > r:
            l = i
            r = i + z[i]
    
    return z


def z_search(text, pattern):
    concat = pattern + "$" + text
    z = z_algorithm(concat)
    positions = []
    m = len(pattern)
    
    for i in range(m + 1, len(concat)):
        if z[i] == m:
            positions.append(i - m - 1)
    
    return positions


# ==================== MAIN / DEMO ====================

def main():
    print("=== String Searching Algorithms Demo ===\n")
    
    text = "AABAACAADAABAABA"
    pattern = "AABA"
    
    print(f'Text: "{text}"')
    print(f'Pattern: "{pattern}"\n')
    
    # Naive Search
    print("--- Naive Search ---")
    naive_result = naive_search(text, pattern)
    print(f"Found at positions: {naive_result}")
    
    # KMP Search
    print("\n--- KMP Search ---")
    lps = compute_lps(pattern)
    print(f"LPS array: {lps}")
    kmp_result = kmp_search(text, pattern)
    print(f"Found at positions: {kmp_result}")
    
    # Rabin-Karp Search
    print("\n--- Rabin-Karp Search ---")
    rk_result = rabin_karp(text, pattern)
    print(f"Found at positions: {rk_result}")
    
    # Boyer-Moore Search
    print("\n--- Boyer-Moore Search ---")
    bm_result = boyer_moore(text, pattern)
    print(f"Found at positions: {bm_result}")
    
    # Z-Algorithm Search
    print("\n--- Z-Algorithm Search ---")
    z_result = z_search(text, pattern)
    print(f"Found at positions: {z_result}")
    
    # Additional examples
    print("\n--- Additional Examples ---")
    
    text2 = "abcxabcdabxabcdabcdabcy"
    pattern2 = "abcdabcy"
    
    print(f'\nText: "{text2}"')
    print(f'Pattern: "{pattern2}"')
    print(f"KMP: {kmp_search(text2, pattern2)}")
    print(f"Boyer-Moore: {boyer_moore(text2, pattern2)}")
    
    # Pattern not found
    text3 = "Hello World"
    pattern3 = "xyz"
    
    print(f'\nText: "{text3}"')
    print(f'Pattern: "{pattern3}"')
    result = naive_search(text3, pattern3)
    print(f"Result: {result if result else 'Not found'}")


if __name__ == "__main__":
    main()
