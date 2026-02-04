"""
String Manipulation Algorithms in Python

This file contains implementations of various string manipulation
functions including reverse, palindrome check, anagram operations, etc.
"""

# ==================== STRING REVERSE ====================

"""
Reverse a String
Time Complexity: O(n)
Space Complexity: O(n) - strings are immutable in Python

Strengths:
  - Simple and intuitive
  - Works for any string

Weaknesses:
  - Creates new string (immutable strings)
  - Not in-place

PSEUDOCODE:
REVERSE_STRING(str):
  chars ← convert str to list
  left ← 0
  right ← length(chars) - 1
  
  while left < right do
    swap chars[left] and chars[right]
    left ← left + 1
    right ← right - 1
  end while
  
  return join chars to string
"""
def reverse_string(s):
    chars = list(s)
    left, right = 0, len(chars) - 1
    
    while left < right:
        chars[left], chars[right] = chars[right], chars[left]
        left += 1
        right -= 1
    
    return ''.join(chars)


def reverse_string_simple(s):
    """Pythonic way using slicing"""
    return s[::-1]


"""
Reverse Words in a String
Time Complexity: O(n)
Space Complexity: O(n)

PSEUDOCODE:
REVERSE_WORDS(str):
  words ← split str by spaces
  reverse words list
  return join words with space
"""
def reverse_words(s):
    return ' '.join(s.strip().split()[::-1])


# ==================== PALINDROME ====================

"""
Check if String is Palindrome
Time Complexity: O(n)
Space Complexity: O(1) with two pointers

Strengths:
  - Linear time complexity
  - Early termination on mismatch
  - Can ignore case and non-alphanumeric

Weaknesses:
  - Simple version doesn't handle special chars

PSEUDOCODE:
IS_PALINDROME(str):
  left ← 0
  right ← length(str) - 1
  
  while left < right do
    if str[left] ≠ str[right] then
      return false
    end if
    left ← left + 1
    right ← right - 1
  end while
  
  return true
"""
def is_palindrome(s):
    left, right = 0, len(s) - 1
    
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    
    return True


"""
Check if String is Palindrome (ignoring non-alphanumeric)
Time Complexity: O(n)
Space Complexity: O(1)

PSEUDOCODE:
IS_PALINDROME_ALPHANUM(str):
  left ← 0
  right ← length(str) - 1
  
  while left < right do
    while left < right AND NOT is_alphanumeric(str[left]) do
      left ← left + 1
    end while
    while left < right AND NOT is_alphanumeric(str[right]) do
      right ← right - 1
    end while
    
    if to_lower(str[left]) ≠ to_lower(str[right]) then
      return false
    end if
    left ← left + 1
    right ← right - 1
  end while
  
  return true
"""
def is_palindrome_alphanumeric(s):
    left, right = 0, len(s) - 1
    
    while left < right:
        while left < right and not s[left].isalnum():
            left += 1
        while left < right and not s[right].isalnum():
            right -= 1
        
        if s[left].lower() != s[right].lower():
            return False
        left += 1
        right -= 1
    
    return True


# ==================== ANAGRAM ====================

"""
Check if Two Strings are Anagrams
Time Complexity: O(n)
Space Complexity: O(k) where k is character set size

Strengths:
  - Linear time using hash map
  - Works with any character set

Weaknesses:
  - Extra space for frequency map

PSEUDOCODE:
ARE_ANAGRAMS(str1, str2):
  if length(str1) ≠ length(str2) then
    return false
  end if
  
  freq ← empty map
  
  for each char in str1 do
    freq[char] ← freq[char] + 1
  end for
  
  for each char in str2 do
    freq[char] ← freq[char] - 1
    if freq[char] < 0 then
      return false
    end if
  end for
  
  return true
"""
def are_anagrams(str1, str2):
    if len(str1) != len(str2):
        return False
    
    freq = {}
    
    for char in str1:
        freq[char] = freq.get(char, 0) + 1
    
    for char in str2:
        count = freq.get(char, 0)
        if count == 0:
            return False
        freq[char] = count - 1
    
    return True


"""
Group Anagrams
Time Complexity: O(n * k log k) where n is number of strings, k is max string length
Space Complexity: O(n * k)

PSEUDOCODE:
GROUP_ANAGRAMS(strs):
  groups ← empty map
  
  for each str in strs do
    key ← sort(str)
    groups[key].append(str)
  end for
  
  return values of groups
"""
def group_anagrams(strs):
    groups = {}
    
    for s in strs:
        key = ''.join(sorted(s))
        if key not in groups:
            groups[key] = []
        groups[key].append(s)
    
    return list(groups.values())


# ==================== LONGEST COMMON PREFIX ====================

"""
Find Longest Common Prefix
Time Complexity: O(S) where S is sum of all characters
Space Complexity: O(1)

Strengths:
  - Simple vertical scanning
  - Early termination

Weaknesses:
  - Not optimal for very long strings with short prefix

PSEUDOCODE:
LONGEST_COMMON_PREFIX(strs):
  if strs is empty then
    return ""
  end if
  
  prefix ← strs[0]
  
  for i ← 1 to length(strs) - 1 do
    while strs[i] does not start with prefix do
      prefix ← prefix[0..length(prefix)-2]
      if prefix is empty then
        return ""
      end if
    end while
  end for
  
  return prefix
"""
def longest_common_prefix(strs):
    if not strs:
        return ""
    
    prefix = strs[0]
    
    for i in range(1, len(strs)):
        while not strs[i].startswith(prefix):
            prefix = prefix[:-1]
            if not prefix:
                return ""
    
    return prefix


# ==================== LONGEST SUBSTRING WITHOUT REPEATING ====================

"""
Longest Substring Without Repeating Characters
Time Complexity: O(n)
Space Complexity: O(min(m, n)) where m is charset size

PSEUDOCODE:
LONGEST_SUBSTRING_NO_REPEAT(s):
  char_index ← empty map
  max_length ← 0
  start ← 0
  
  for end ← 0 to length(s) - 1 do
    if s[end] in char_index AND char_index[s[end]] >= start then
      start ← char_index[s[end]] + 1
    end if
    char_index[s[end]] ← end
    max_length ← max(max_length, end - start + 1)
  end for
  
  return max_length
"""
def longest_substring_no_repeat(s):
    char_index = {}
    max_length = 0
    start = 0
    
    for end in range(len(s)):
        if s[end] in char_index and char_index[s[end]] >= start:
            start = char_index[s[end]] + 1
        char_index[s[end]] = end
        max_length = max(max_length, end - start + 1)
    
    return max_length


# ==================== STRING COMPRESSION ====================

"""
String Compression (Run-Length Encoding)
Time Complexity: O(n)
Space Complexity: O(n)

PSEUDOCODE:
COMPRESS(s):
  if s is empty then return ""
  result ← empty string
  count ← 1
  
  for i ← 1 to length(s) do
    if s[i] = s[i-1] then
      count ← count + 1
    else
      result ← result + s[i-1] + str(count)
      count ← 1
    end if
  end for
  result ← result + s[last] + str(count)
  
  return result if length(result) < length(s) else s
"""
def compress_string(s):
    if not s:
        return ""
    
    result = []
    count = 1
    
    for i in range(1, len(s)):
        if s[i] == s[i - 1]:
            count += 1
        else:
            result.append(s[i - 1] + str(count))
            count = 1
    
    result.append(s[-1] + str(count))
    compressed = ''.join(result)
    
    return compressed if len(compressed) < len(s) else s


# ==================== STRING ROTATION ====================

"""
Check if String is Rotation of Another
Time Complexity: O(n)
Space Complexity: O(n)

PSEUDOCODE:
IS_ROTATION(s1, s2):
  if length(s1) ≠ length(s2) then return false
  return s2 in (s1 + s1)
"""
def is_rotation(s1, s2):
    if len(s1) != len(s2):
        return False
    return s2 in (s1 + s1)


# ==================== LONGEST PALINDROMIC SUBSTRING ====================

"""
Longest Palindromic Substring
Time Complexity: O(n^2)
Space Complexity: O(1)

PSEUDOCODE:
LONGEST_PALINDROME(s):
  start ← 0, max_len ← 1
  
  for i ← 0 to length(s) - 1 do
    // Odd length palindrome
    len1 ← EXPAND_CENTER(s, i, i)
    // Even length palindrome
    len2 ← EXPAND_CENTER(s, i, i + 1)
    len ← max(len1, len2)
    
    if len > max_len then
      start ← i - (len - 1) / 2
      max_len ← len
    end if
  end for
  
  return s[start..start+max_len]
"""
def expand_around_center(s, left, right):
    while left >= 0 and right < len(s) and s[left] == s[right]:
        left -= 1
        right += 1
    return right - left - 1


def longest_palindromic_substring(s):
    if not s or len(s) < 1:
        return ""
    
    start, max_len = 0, 1
    
    for i in range(len(s)):
        # Odd length palindrome
        len1 = expand_around_center(s, i, i)
        # Even length palindrome
        len2 = expand_around_center(s, i, i + 1)
        length = max(len1, len2)
        
        if length > max_len:
            start = i - (length - 1) // 2
            max_len = length
    
    return s[start:start + max_len]


# ==================== VALID PARENTHESES ====================

"""
Check if Parentheses are Valid
Time Complexity: O(n)
Space Complexity: O(n)

PSEUDOCODE:
IS_VALID_PARENTHESES(s):
  stack ← empty stack
  mapping ← {')': '(', ']': '[', '}': '{'}
  
  for each char in s do
    if char in mapping then
      if stack is empty OR stack.pop() ≠ mapping[char] then
        return false
      end if
    else
      stack.push(char)
    end if
  end for
  
  return stack is empty
"""
def is_valid_parentheses(s):
    stack = []
    mapping = {')': '(', ']': '[', '}': '{'}
    
    for char in s:
        if char in mapping:
            if not stack or stack.pop() != mapping[char]:
                return False
        else:
            stack.append(char)
    
    return len(stack) == 0


# ==================== COUNT AND SAY ====================

"""
Count and Say Sequence
Time Complexity: O(n * m) where m is length of string at step n
Space Complexity: O(m)
"""
def count_and_say(n):
    if n == 1:
        return "1"
    
    prev = count_and_say(n - 1)
    result = []
    count = 1
    
    for i in range(1, len(prev)):
        if prev[i] == prev[i - 1]:
            count += 1
        else:
            result.append(str(count) + prev[i - 1])
            count = 1
    
    result.append(str(count) + prev[-1])
    return ''.join(result)


# ==================== MAIN / DEMO ====================

def main():
    print("=== String Manipulation Algorithms Demo ===\n")
    
    # Reverse String
    print("--- Reverse String ---")
    test_str = "Hello World"
    print(f'Original: "{test_str}"')
    print(f'Reversed: "{reverse_string(test_str)}"')
    print(f'Reversed (simple): "{reverse_string_simple(test_str)}"')
    
    # Reverse Words
    print("\n--- Reverse Words ---")
    sentence = "  the sky   is blue  "
    print(f'Original: "{sentence}"')
    print(f'Reversed: "{reverse_words(sentence)}"')
    
    # Palindrome
    print("\n--- Palindrome Check ---")
    palindromes = ["racecar", "hello", "A man, a plan, a canal: Panama"]
    for p in palindromes:
        print(f'"{p}": simple={is_palindrome(p.lower())}, alphanumeric={is_palindrome_alphanumeric(p)}')
    
    # Anagram
    print("\n--- Anagram Check ---")
    print(f'"listen" and "silent": {are_anagrams("listen", "silent")}')
    print(f'"hello" and "world": {are_anagrams("hello", "world")}')
    
    # Group Anagrams
    print("\n--- Group Anagrams ---")
    words = ["eat", "tea", "tan", "ate", "nat", "bat"]
    print(f"Words: {words}")
    print(f"Groups: {group_anagrams(words)}")
    
    # Longest Common Prefix
    print("\n--- Longest Common Prefix ---")
    strs = ["flower", "flow", "flight"]
    print(f"Strings: {strs}")
    print(f"LCP: \"{longest_common_prefix(strs)}\"")
    
    # Longest Substring Without Repeating
    print("\n--- Longest Substring Without Repeating ---")
    s = "abcabcbb"
    print(f'String: "{s}"')
    print(f"Length: {longest_substring_no_repeat(s)}")
    
    # String Compression
    print("\n--- String Compression ---")
    s = "aabcccccaaa"
    print(f'Original: "{s}"')
    print(f'Compressed: "{compress_string(s)}"')
    
    # String Rotation
    print("\n--- String Rotation ---")
    s1, s2 = "waterbottle", "erbottlewat"
    print(f'"{s1}" and "{s2}": {is_rotation(s1, s2)}')
    
    # Longest Palindromic Substring
    print("\n--- Longest Palindromic Substring ---")
    s = "babad"
    print(f'String: "{s}"')
    print(f'Longest palindrome: "{longest_palindromic_substring(s)}"')
    
    # Valid Parentheses
    print("\n--- Valid Parentheses ---")
    tests = ["()", "()[]{}", "(]", "([)]", "{[]}"]
    for t in tests:
        print(f'"{t}": {is_valid_parentheses(t)}')
    
    # Count and Say
    print("\n--- Count and Say ---")
    for i in range(1, 6):
        print(f"n={i}: {count_and_say(i)}")


if __name__ == "__main__":
    main()
