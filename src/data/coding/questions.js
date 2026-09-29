/**
 * CodeArena Questions Catalog
 * Conforms to the Question contract:
 * { id: string, title: string, description: string, difficulty: "EASY" | "MEDIUM" | "HARD", topic: string, xp: number }
 */

export const QUESTIONS = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'EASY',
    topic: 'Arrays & Hashing',
    xp: 100,
    timeLimitMs: 2000,
    description:
      'Given an array of integers `nums` and an integer `target`, return the indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.',
    examples: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].',
      },
      {
        input: 'nums = [3,2,4], target = 6',
        output: '[1,2]',
        explanation: 'Because nums[1] + nums[2] == 6, we return [1, 2].',
      },
      {
        input: 'nums = [3,3], target = 6',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 6, we return [0, 1].',
      },
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.',
    ],
    starterCode: {
      javascript: `function twoSum(nums, target) {
  // Write your solution here
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`,
      python: `def two_sum(nums: list[int], target: int) -> list[int]:
    # Write your solution here
    seen = {}
    for i, num in enumerate(nums):
        diff = target - num
        if diff in seen:
            return [seen[diff], i]
        seen[num] = i
    return []`,
      cpp: `#include <vector>
#include <unordered_map>

class Solution {
public:
    std::vector<int> twoSum(std::vector<int>& nums, int target) {
        // Write your solution here
        std::unordered_map<int, int> map;
        for (int i = 0; i < nums.size(); i++) {
            int complement = target - nums[i];
            if (map.find(complement) != map.end()) {
                return {map[complement], i};
            }
            map[nums[i]] = i;
        }
        return {};
    }
};`,
      java: `import java.util.HashMap;
import java.util.Map;

public class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your solution here
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            map.put(nums[i], i);
        }
        return new int[0];
    }
}`,
    },
    sampleTestCases: [
      {
        id: 1,
        input: '[2,7,11,15]\n9',
        expectedOutput: '[0,1]',
        explanation: 'nums[0] + nums[1] = 2 + 7 = 9',
      },
      {
        id: 2,
        input: '[3,2,4]\n6',
        expectedOutput: '[1,2]',
        explanation: 'nums[1] + nums[2] = 2 + 4 = 6',
      },
    ],
    hiddenTestCases: [
      {
        id: 3,
        input: '[3,3]\n6',
        expectedOutput: '[0,1]',
      },
      {
        id: 4,
        input: '[1,5,8,3,9]\n14',
        expectedOutput: '[1,4]',
      },
      {
        id: 5,
        input: '[-3,4,3,90]\n0',
        expectedOutput: '[0,2]',
      },
    ],
  },
  {
    id: 'reverse-string',
    title: 'Reverse String',
    difficulty: 'EASY',
    topic: 'Two Pointers & Strings',
    xp: 75,
    timeLimitMs: 2000,
    description:
      'Write a function that reverses a string. The input string is given as an array of characters `s`.\n\nYou must do this by modifying the input array in-place with `O(1)` extra memory.',
    examples: [
      {
        input: 's = ["h","e","l","l","o"]',
        output: '["o","l","l","e","h"]',
      },
      {
        input: 's = ["H","a","n","n","a","h"]',
        output: '["h","a","n","n","a","H"]',
      },
    ],
    constraints: [
      '1 <= s.length <= 10^5',
      's[i] is a printable ascii character.',
    ],
    starterCode: {
      javascript: `function reverseString(s) {
  // Write your solution here
  let left = 0;
  let right = s.length - 1;
  while (left < right) {
    const temp = s[left];
    s[left] = s[right];
    s[right] = temp;
    left++;
    right--;
  }
  return s;
}`,
      python: `def reverse_string(s: list[str]) -> list[str]:
    # Write your solution here
    left, right = 0, len(s) - 1
    while left < right:
        s[left], s[right] = s[right], s[left]
        left += 1
        right -= 1
    return s`,
      cpp: `#include <vector>

class Solution {
public:
    void reverseString(std::vector<char>& s) {
        // Write your solution here
        int left = 0, right = s.size() - 1;
        while (left < right) {
            std::swap(s[left++], s[right--]);
        }
    }
};`,
      java: `public class Solution {
    public void reverseString(char[] s) {
        // Write your solution here
        int left = 0, right = s.length - 1;
        while (left < right) {
            char temp = s[left];
            s[left] = s[right];
            s[right] = temp;
            left++;
            right--;
        }
    }
}`,
    },
    sampleTestCases: [
      {
        id: 1,
        input: '["h","e","l","l","o"]',
        expectedOutput: '["o","l","l","e","h"]',
      },
      {
        id: 2,
        input: '["H","a","n","n","a","h"]',
        expectedOutput: '["h","a","n","n","a","H"]',
      },
    ],
    hiddenTestCases: [
      {
        id: 3,
        input: '["a"]',
        expectedOutput: '["a"]',
      },
      {
        id: 4,
        input: '["A","r","e","n","a"]',
        expectedOutput: '["a","n","e","r","A"]',
      },
    ],
  },
  {
    id: 'valid-parentheses',
    title: 'Valid Parentheses',
    difficulty: 'EASY',
    topic: 'Stacks',
    xp: 100,
    timeLimitMs: 2000,
    description:
      'Given a string `s` containing just the characters `(`, `)`, `{`, `}`, `[` and `]`, determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.',
    examples: [
      {
        input: 's = "()"',
        output: 'true',
      },
      {
        input: 's = "()[]{}"',
        output: 'true',
      },
      {
        input: 's = "(]"',
        output: 'false',
      },
    ],
    constraints: [
      '1 <= s.length <= 10^4',
      's consists of parentheses only `()[]{}`.',
    ],
    starterCode: {
      javascript: `function isValid(s) {
  // Write your solution here
  const stack = [];
  const map = {
    ')': '(',
    '}': '{',
    ']': '['
  };
  for (const char of s) {
    if (char === '(' || char === '{' || char === '[') {
      stack.push(char);
    } else {
      if (stack.pop() !== map[char]) {
        return false;
      }
    }
  }
  return stack.length === 0;
}`,
      python: `def is_valid(s: str) -> bool:
    # Write your solution here
    stack = []
    mapping = {")": "(", "}": "{", "]": "["}
    for char in s:
        if char in mapping.values():
            stack.append(char)
        elif char in mapping:
            if not stack or stack.pop() != mapping[char]:
                return False
    return len(stack) == 0`,
      cpp: `#include <string>
#include <stack>
#include <unordered_map>

class Solution {
public:
    bool isValid(std::string s) {
        // Write your solution here
        std::stack<char> st;
        for (char c : s) {
            if (c == '(' || c == '{' || c == '[') {
                st.push(c);
            } else {
                if (st.empty()) return false;
                if (c == ')' && st.top() != '(') return false;
                if (c == '}' && st.top() != '{') return false;
                if (c == ']' && st.top() != '[') return false;
                st.pop();
            }
        }
        return st.empty();
    }
};`,
      java: `import java.util.Stack;

public class Solution {
    public boolean isValid(String s) {
        // Write your solution here
        Stack<Character> stack = new Stack<>();
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '{' || c == '[') {
                stack.push(c);
            } else {
                if (stack.isEmpty()) return false;
                char top = stack.pop();
                if (c == ')' && top != '(') return false;
                if (c == '}' && top != '{') return false;
                if (c == ']' && top != '[') return false;
            }
        }
        return stack.isEmpty();
    }
}`,
    },
    sampleTestCases: [
      {
        id: 1,
        input: '"()"',
        expectedOutput: 'true',
      },
      {
        id: 2,
        input: '"()[]{}"',
        expectedOutput: 'true',
      },
      {
        id: 3,
        input: '"(]"',
        expectedOutput: 'false',
      },
    ],
    hiddenTestCases: [
      {
        id: 4,
        input: '"([)]"',
        expectedOutput: 'false',
      },
      {
        id: 5,
        input: '"{[]}"',
        expectedOutput: 'true',
      },
      {
        id: 6,
        input: '"]"',
        expectedOutput: 'false',
      },
    ],
  },
  {
    id: 'longest-substring-without-repeating-characters',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'MEDIUM',
    topic: 'Sliding Window',
    xp: 150,
    timeLimitMs: 2000,
    description:
      'Given a string `s`, find the length of the longest substring without duplicate characters.',
    examples: [
      {
        input: 's = "abcabcbb"',
        output: '3',
        explanation: 'The answer is "abc", with the length of 3.',
      },
      {
        input: 's = "bbbbb"',
        output: '1',
        explanation: 'The answer is "b", with the length of 1.',
      },
      {
        input: 's = "pwwkew"',
        output: '3',
        explanation: 'The answer is "wke", with the length of 3.',
      },
    ],
    constraints: [
      '0 <= s.length <= 5 * 10^4',
      's consists of English letters, digits, symbols and spaces.',
    ],
    starterCode: {
      javascript: `function lengthOfLongestSubstring(s) {
  // Write your solution here
  let maxLength = 0;
  const set = new Set();
  let left = 0;
  for (let right = 0; right < s.length; right++) {
    while (set.has(s[right])) {
      set.delete(s[left]);
      left++;
    }
    set.add(s[right]);
    maxLength = Math.max(maxLength, right - left + 1);
  }
  return maxLength;
}`,
      python: `def length_of_longest_substring(s: str) -> int:
    # Write your solution here
    char_set = set()
    left = 0
    max_len = 0
    for right in range(len(s)):
        while s[right] in char_set:
            char_set.remove(s[left])
            left += 1
        char_set.add(s[right])
        max_len = max(max_len, right - left + 1)
    return max_len`,
      cpp: `#include <string>
#include <unordered_set>
#include <algorithm>

class Solution {
public:
    int lengthOfLongestSubstring(std::string s) {
        // Write your solution here
        std::unordered_set<char> set;
        int left = 0, maxLen = 0;
        for (int right = 0; right < s.length(); right++) {
            while (set.find(s[right]) != set.end()) {
                set.erase(s[left++]);
            }
            set.insert(s[right]);
            maxLen = std::max(maxLen, right - left + 1);
        }
        return maxLen;
    }
};`,
      java: `import java.util.HashSet;
import java.util.Set;

public class Solution {
    public int lengthOfLongestSubstring(String s) {
        // Write your solution here
        Set<Character> set = new HashSet<>();
        int left = 0, maxLen = 0;
        for (int right = 0; right < s.length(); right++) {
            while (set.contains(s.charAt(right))) {
                set.remove(s.charAt(left++));
            }
            set.add(s.charAt(right));
            maxLen = Math.max(maxLen, right - left + 1);
        }
        return maxLen;
    }
}`,
    },
    sampleTestCases: [
      {
        id: 1,
        input: '"abcabcbb"',
        expectedOutput: '3',
      },
      {
        id: 2,
        input: '"bbbbb"',
        expectedOutput: '1',
      },
      {
        id: 3,
        input: '"pwwkew"',
        expectedOutput: '3',
      },
    ],
    hiddenTestCases: [
      {
        id: 4,
        input: '""',
        expectedOutput: '0',
      },
      {
        id: 5,
        input: '"au"',
        expectedOutput: '2',
      },
    ],
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    difficulty: 'EASY',
    topic: 'Binary Search',
    xp: 80,
    timeLimitMs: 2000,
    description:
      'Given an array of integers `nums` which is sorted in ascending order, and an integer `target`, write a function to search `target` in `nums`. If `target` exists, then return its index. Otherwise, return `-1`.\n\nYou must write an algorithm with `O(log n)` runtime complexity.',
    examples: [
      {
        input: 'nums = [-1,0,3,5,9,12], target = 9',
        output: '4',
        explanation: '9 exists in nums and its index is 4',
      },
      {
        input: 'nums = [-1,0,3,5,9,12], target = 2',
        output: '-1',
        explanation: '2 does not exist in nums so return -1',
      },
    ],
    constraints: [
      '1 <= nums.length <= 10^4',
      '-10^4 < nums[i], target < 10^4',
      'All the integers in nums are unique.',
      'nums is sorted in ascending order.',
    ],
    starterCode: {
      javascript: `function search(nums, target) {
  // Write your solution here
  let low = 0;
  let high = nums.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`,
      python: `def search(nums: list[int], target: int) -> int:
    # Write your solution here
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`,
      cpp: `#include <vector>

class Solution {
public:
    int search(std::vector<int>& nums, int target) {
        // Write your solution here
        int low = 0, high = nums.size() - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }
};`,
      java: `public class Solution {
    public int search(int[] nums, int target) {
        // Write your solution here
        int low = 0, high = nums.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }
}`,
    },
    sampleTestCases: [
      {
        id: 1,
        input: '[-1,0,3,5,9,12]\n9',
        expectedOutput: '4',
      },
      {
        id: 2,
        input: '[-1,0,3,5,9,12]\n2',
        expectedOutput: '-1',
      },
    ],
    hiddenTestCases: [
      {
        id: 3,
        input: '[5]\n5',
        expectedOutput: '0',
      },
      {
        id: 4,
        input: '[2,5]\n0',
        expectedOutput: '-1',
      },
    ],
  },
];

export const getQuestionById = (id) =>
  QUESTIONS.find((q) => q.id === id) || QUESTIONS[0];
