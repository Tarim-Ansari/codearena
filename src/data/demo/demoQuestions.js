/**
 * Isolated Demo Questions Catalog
 * Used exclusively by /demo routes so Live Mode (/arena, /coding) and backend DB seeds remain untouched.
 * Demo XP Policy: EASY = +10 XP, MEDIUM = +20 XP, HARD = +40 XP.
 */

export const DEMO_QUESTIONS = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'EASY',
    topic: 'Arrays',
    xp: 10,
    timeLimitMs: 2000,
    entryFunction: 'twoSum',
    description:
      'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.',
    inputFormat:
      'First parameter: `nums` (array of integers)\nSecond parameter: `target` (integer)',
    outputFormat:
      'Return an array `[i, j]` containing the 0-based indices of the two numbers adding up to `target`.',
    examples: [
      {
        input: 'nums = [2, 7, 11, 15], target = 9',
        output: '[0, 1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].',
      },
      {
        input: 'nums = [3, 2, 4], target = 6',
        output: '[1, 2]',
        explanation: 'Because nums[1] + nums[2] == 6, we return [1, 2].',
      },
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.',
    ],
    sampleTestCases: [
      {
        id: 1,
        input: 'nums = [2, 7, 11, 15], target = 9',
        expectedOutput: '[0, 1]',
        args: [[2, 7, 11, 15], 9],
        expectedValue: [0, 1],
        explanation: 'nums[0] + nums[1] = 2 + 7 = 9',
      },
      {
        id: 2,
        input: 'nums = [3, 2, 4], target = 6',
        expectedOutput: '[1, 2]',
        args: [[3, 2, 4], 6],
        expectedValue: [1, 2],
        explanation: 'nums[1] + nums[2] = 2 + 4 = 6',
      },
    ],
    hiddenCaseCount: 3,
    starterCode: {
      javascript: `function twoSum(nums, target) {
  // Write your solution here
  
  return [];
}`,
      python: `def two_sum(nums: list[int], target: int) -> list[int]:
    # Write your solution here
    pass`,
      cpp: `#include <vector>

class Solution {
public:
    std::vector<int> twoSum(std::vector<int>& nums, int target) {
        // Write your solution here
        return {};
    }
};`,
      java: `public class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your solution here
        return new int[0];
    }
}`,
    },
    demoSolutions: {
      javascript: `function twoSum(nums, target) {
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
        std::unordered_map<int, int> seen;
        for (int i = 0; i < (int)nums.size(); i++) {
            int diff = target - nums[i];
            if (seen.count(diff)) return {seen[diff], i};
            seen[nums[i]] = i;
        }
        return {};
    }
};`,
      java: `import java.util.HashMap;
import java.util.Map;

public class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int diff = target - nums[i];
            if (map.containsKey(diff)) return new int[] { map.get(diff), i };
            map.put(nums[i], i);
        }
        return new int[0];
    }
}`,
    },
  },
  {
    id: 'valid-parentheses',
    title: 'Valid Parentheses',
    difficulty: 'EASY',
    topic: 'Strings & Stacks',
    xp: 10,
    timeLimitMs: 2000,
    entryFunction: 'isValid',
    description:
      'Given a string `s` containing just the characters `(`, `)`, `{`, `}`, `[` and `]`, determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.',
    inputFormat: 'Single parameter: `s` (string of bracket characters)',
    outputFormat: 'Return boolean `true` if valid, otherwise `false`.',
    examples: [
      {
        input: 's = "()[]{}"',
        output: 'true',
        explanation: 'Every opening bracket is matched and closed in order.',
      },
      {
        input: 's = "(]"',
        output: 'false',
        explanation: 'Opening "(" cannot be closed by "]".',
      },
    ],
    constraints: [
      '1 <= s.length <= 10^4',
      's consists of parentheses only "()[]{}".',
    ],
    sampleTestCases: [
      {
        id: 1,
        input: 's = "()"',
        expectedOutput: 'true',
        args: ['()'],
        expectedValue: true,
        explanation: 'Single balanced pair',
      },
      {
        id: 2,
        input: 's = "()[]{}"',
        expectedOutput: 'true',
        args: ['()[]{}'],
        expectedValue: true,
        explanation: 'Three sequential balanced pairs',
      },
      {
        id: 3,
        input: 's = "(]"',
        expectedOutput: 'false',
        args: ['(]'],
        expectedValue: false,
        explanation: 'Mismatched bracket types',
      },
    ],
    hiddenCaseCount: 3,
    starterCode: {
      javascript: `function isValid(s) {
  // Write your solution here
  
  return false;
}`,
      python: `def is_valid(s: str) -> bool:
    # Write your solution here
    pass`,
      cpp: `#include <string>
#include <stack>

class Solution {
public:
    bool isValid(std::string s) {
        // Write your solution here
        return false;
    }
};`,
      java: `import java.util.Stack;

public class Solution {
    public boolean isValid(String s) {
        // Write your solution here
        return false;
    }
}`,
    },
    demoSolutions: {
      javascript: `function isValid(s) {
  const stack = [];
  const pairs = { ')': '(', '}': '{', ']': '[' };
  for (const ch of s) {
    if (ch === '(' || ch === '{' || ch === '[') {
      stack.push(ch);
    } else if (stack.pop() !== pairs[ch]) {
      return false;
    }
  }
  return stack.length === 0;
}`,
      python: `def is_valid(s: str) -> bool:
    stack = []
    mapping = {")": "(", "}": "{", "]": "["}
    for ch in s:
        if ch in mapping.values():
            stack.append(ch)
        elif not stack or stack.pop() != mapping[ch]:
            return False
    return len(stack) == 0`,
      cpp: `#include <string>
#include <stack>

class Solution {
public:
    bool isValid(std::string s) {
        std::stack<char> st;
        for (char c : s) {
            if (c == '(' || c == '{' || c == '[') st.push(c);
            else {
                if (st.empty()) return false;
                if ((c == ')' && st.top() != '(') || (c == '}' && st.top() != '{') || (c == ']' && st.top() != '[')) return false;
                st.pop();
            }
        }
        return st.empty();
    }
};`,
      java: `import java.util.Stack;

public class Solution {
    public boolean isValid(String s) {
        Stack<Character> st = new Stack<>();
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '{' || c == '[') st.push(c);
            else {
                if (st.isEmpty()) return false;
                char top = st.pop();
                if ((c == ')' && top != '(') || (c == '}' && top != '{') || (c == ']' && top != '[')) return false;
            }
        }
        return st.isEmpty();
    }
}`,
    },
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    difficulty: 'MEDIUM',
    topic: 'Searching',
    xp: 20,
    timeLimitMs: 2000,
    entryFunction: 'search',
    description:
      'Given an array of integers `nums` which is sorted in ascending order, and an integer `target`, write a function to search `target` in `nums`. If `target` exists, return its index. Otherwise, return `-1`.\n\nYou must write an algorithm with `O(log n)` runtime complexity.',
    inputFormat:
      'First parameter: `nums` (sorted integer array)\nSecond parameter: `target` (integer to find)',
    outputFormat: 'Return the 0-based index of `target` in `nums`, or `-1` if not found.',
    examples: [
      {
        input: 'nums = [-1, 0, 3, 5, 9, 12], target = 9',
        output: '4',
        explanation: '9 exists in nums and its index is 4.',
      },
      {
        input: 'nums = [-1, 0, 3, 5, 9, 12], target = 2',
        output: '-1',
        explanation: '2 does not exist in nums so return -1.',
      },
    ],
    constraints: [
      '1 <= nums.length <= 10^4',
      '-10^4 < nums[i], target < 10^4',
      'All integers in nums are unique.',
      'nums is sorted in ascending order.',
    ],
    sampleTestCases: [
      {
        id: 1,
        input: 'nums = [-1, 0, 3, 5, 9, 12], target = 9',
        expectedOutput: '4',
        args: [[-1, 0, 3, 5, 9, 12], 9],
        expectedValue: 4,
        explanation: 'Found 9 at index 4',
      },
      {
        id: 2,
        input: 'nums = [-1, 0, 3, 5, 9, 12], target = 2',
        expectedOutput: '-1',
        args: [[-1, 0, 3, 5, 9, 12], 2],
        expectedValue: -1,
        explanation: 'Target 2 is absent',
      },
    ],
    hiddenCaseCount: 2,
    starterCode: {
      javascript: `function search(nums, target) {
  // Write your O(log n) binary search here
  
  return -1;
}`,
      python: `def search(nums: list[int], target: int) -> int:
    # Write your O(log n) binary search here
    pass`,
      cpp: `#include <vector>

class Solution {
public:
    int search(std::vector<int>& nums, int target) {
        // Write your O(log n) binary search here
        return -1;
    }
};`,
      java: `public class Solution {
    public int search(int[] nums, int target) {
        // Write your O(log n) binary search here
        return -1;
    }
}`,
    },
    demoSolutions: {
      javascript: `function search(nums, target) {
  let low = 0, high = nums.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`,
      python: `def search(nums: list[int], target: int) -> int:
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
        int low = 0, high = (int)nums.size() - 1;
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
  },
  {
    id: 'find-missing-number',
    title: 'Find the Missing Number',
    difficulty: 'MEDIUM',
    topic: 'Arrays',
    xp: 20,
    timeLimitMs: 2000,
    entryFunction: 'missingNumber',
    description:
      'Given an array `nums` containing `n` distinct numbers in the range `[0, n]`, return the only number in the range that is missing from the array.\n\nCan you solve it using `O(1)` extra space and `O(n)` time complexity?',
    inputFormat: 'Single parameter: `nums` (array of n distinct integers in [0, n])',
    outputFormat: 'Return the single missing integer in [0, n].',
    examples: [
      {
        input: 'nums = [3, 0, 1]',
        output: '2',
        explanation: 'n = 3 so range is [0, 3]. 2 does not appear in nums.',
      },
      {
        input: 'nums = [0, 1]',
        output: '2',
        explanation: 'n = 2 so range is [0, 2]. 2 is missing.',
      },
    ],
    constraints: [
      'n == nums.length',
      '1 <= n <= 10^4',
      '0 <= nums[i] <= n',
      'All numbers of nums are unique.',
    ],
    sampleTestCases: [
      {
        id: 1,
        input: 'nums = [3, 0, 1]',
        expectedOutput: '2',
        args: [[3, 0, 1]],
        expectedValue: 2,
        explanation: 'Expected sum 6 - actual sum 4 = 2',
      },
      {
        id: 2,
        input: 'nums = [0, 1]',
        expectedOutput: '2',
        args: [[0, 1]],
        expectedValue: 2,
        explanation: 'Expected sum 3 - actual sum 1 = 2',
      },
    ],
    hiddenCaseCount: 2,
    starterCode: {
      javascript: `function missingNumber(nums) {
  // Write your solution here
  
  return 0;
}`,
      python: `def missing_number(nums: list[int]) -> int:
    # Write your solution here
    pass`,
      cpp: `#include <vector>

class Solution {
public:
    int missingNumber(std::vector<int>& nums) {
        // Write your solution here
        return 0;
    }
};`,
      java: `public class Solution {
    public int missingNumber(int[] nums) {
        // Write your solution here
        return 0;
    }
}`,
    },
    demoSolutions: {
      javascript: `function missingNumber(nums) {
  const n = nums.length;
  const expected = (n * (n + 1)) / 2;
  const actual = nums.reduce((sum, x) => sum + x, 0);
  return expected - actual;
}`,
      python: `def missing_number(nums: list[int]) -> int:
    n = len(nums)
    return (n * (n + 1)) // 2 - sum(nums)`,
      cpp: `#include <vector>
#include <numeric>

class Solution {
public:
    int missingNumber(std::vector<int>& nums) {
        int n = nums.size();
        int expected = n * (n + 1) / 2;
        int actual = std::accumulate(nums.begin(), nums.end(), 0);
        return expected - actual;
    }
};`,
      java: `public class Solution {
    public int missingNumber(int[] nums) {
        int n = nums.length;
        int sum = n * (n + 1) / 2;
        for (int num : nums) sum -= num;
        return sum;
    }
}`,
    },
  },
  {
    id: 'number-of-islands',
    title: 'Number of Islands',
    difficulty: 'HARD',
    topic: 'Graphs',
    xp: 40,
    timeLimitMs: 2500,
    entryFunction: 'numIslands',
    description:
      'Given an `m x n` 2D binary grid `grid` which represents a map of `"1"`s (land) and `"0"`s (water), return the number of islands.\n\nAn island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.',
    inputFormat: 'Single parameter: `grid` (2D array of "1" and "0" strings)',
    outputFormat: 'Return an integer representing the total number of distinct islands.',
    examples: [
      {
        input: 'grid = [["1","1","0"],["1","1","0"],["0","0","1"]]',
        output: '2',
        explanation: 'Top-left 2x2 land block and bottom-right cell form 2 islands.',
      },
      {
        input: 'grid = [["1","0","1"],["0","0","0"],["1","0","1"]]',
        output: '4',
        explanation: 'Four disconnected diagonal land cells form 4 islands.',
      },
    ],
    constraints: [
      'm == grid.length',
      'n == grid[i].length',
      '1 <= m, n <= 300',
      'grid[i][j] is "0" or "1".',
    ],
    sampleTestCases: [
      {
        id: 1,
        input: 'grid = [["1","1","0"],["1","1","0"],["0","0","1"]]',
        expectedOutput: '2',
        args: [[['1', '1', '0'], ['1', '1', '0'], ['0', '0', '1']]],
        expectedValue: 2,
        explanation: '2 connected land components',
      },
      {
        id: 2,
        input: 'grid = [["1","0","1"],["0","0","0"],["1","0","1"]]',
        expectedOutput: '4',
        args: [[['1', '0', '1'], ['0', '0', '0'], ['1', '0', '1']]],
        expectedValue: 4,
        explanation: '4 isolated land cells',
      },
    ],
    hiddenCaseCount: 2,
    starterCode: {
      javascript: `function numIslands(grid) {
  // Write your DFS / BFS graph traversal here
  
  return 0;
}`,
      python: `def num_islands(grid: list[list[str]]) -> int:
    # Write your DFS / BFS graph traversal here
    pass`,
      cpp: `#include <vector>
#include <string>

class Solution {
public:
    int numIslands(std::vector<std::vector<std::string>>& grid) {
        // Write your DFS / BFS graph traversal here
        return 0;
    }
};`,
      java: `public class Solution {
    public int numIslands(String[][] grid) {
        // Write your DFS / BFS graph traversal here
        return 0;
    }
}`,
    },
    demoSolutions: {
      javascript: `function numIslands(grid) {
  if (!grid || grid.length === 0) return 0;
  let count = 0;
  const rows = grid.length;
  const cols = grid[0].length;
  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== '1') return;
    grid[r][c] = '0';
    dfs(r + 1, c);
    dfs(r - 1, c);
    dfs(r, c + 1);
    dfs(r, c - 1);
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') {
        count++;
        dfs(r, c);
      }
    }
  }
  return count;
}`,
      python: `def num_islands(grid: list[list[str]]) -> int:
    if not grid:
        return 0
    rows, cols = len(grid), len(grid[0])
    count = 0
    def dfs(r, c):
        if r < 0 or c < 0 or r >= rows or c >= cols or grid[r][c] != '1':
            return
        grid[r][c] = '0'
        dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1)
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == '1':
                count += 1
                dfs(r, c)
    return count`,
      cpp: `#include <vector>
#include <string>

class Solution {
public:
    int numIslands(std::vector<std::vector<std::string>>& grid) {
        if (grid.empty()) return 0;
        int count = 0, rows = grid.size(), cols = grid[0].size();
        auto dfs = [&](auto& self, int r, int c) -> void {
            if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] != "1") return;
            grid[r][c] = "0";
            self(self, r + 1, c); self(self, r - 1, c);
            self(self, r, c + 1); self(self, r, c - 1);
        };
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] == "1") { count++; dfs(dfs, r, c); }
            }
        }
        return count;
    }
};`,
      java: `public class Solution {
    public int numIslands(String[][] grid) {
        if (grid == null || grid.length == 0) return 0;
        int count = 0, rows = grid.length, cols = grid[0].length;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (grid[r][c].equals("1")) {
                    count++;
                    dfs(grid, r, c, rows, cols);
                }
            }
        }
        return count;
    }
    private void dfs(String[][] grid, int r, int c, int rows, int cols) {
        if (r < 0 || c < 0 || r >= rows || c >= cols || !grid[r][c].equals("1")) return;
        grid[r][c] = "0";
        dfs(grid, r + 1, c, rows, cols); dfs(grid, r - 1, c, rows, cols);
        dfs(grid, r, c + 1, rows, cols); dfs(grid, r, c - 1, rows, cols);
    }
}`,
    },
  },
];

export const getDemoQuestionById = (id) =>
  DEMO_QUESTIONS.find((q) => q.id === id) || null;

export const DEMO_ACHIEVEMENTS_CATALOG = [
  {
    id: 'first-solve',
    code: 'first-solve',
    title: 'First Solve',
    description: 'Solve your first demo challenge',
  },
  {
    id: 'streak-spark',
    code: 'streak',
    title: 'Streak Ignited',
    description: 'Start an active coding streak',
  },
  {
    id: 'array-apprentice',
    code: 'array-apprentice',
    title: 'Multi-Solver',
    description: 'Solve 2 or more demo problems',
  },
  {
    id: 'hard-boss',
    code: 'problem-solver',
    title: 'Graph Conqueror',
    description: 'Solve a HARD difficulty problem',
  },
];

export const BASE_DEMO_LEADERBOARD = [
  { id: 'peer-1', handle: 'CodeMaster_09', department: 'Computer Science', level: 5, problemsSolved: 5, xp: 120, avatar: 'wizard' },
  { id: 'peer-2', handle: 'syntax_samurai', department: 'Information Technology', level: 4, problemsSolved: 4, xp: 85, avatar: 'samurai' },
  { id: 'peer-3', handle: 'bug_hunter', department: 'Computer Science', level: 3, problemsSolved: 3, xp: 55, avatar: 'hunter' },
  { id: 'peer-4', handle: 'loop_wizard', department: 'Electronics', level: 2, problemsSolved: 2, xp: 35, avatar: 'purple' },
  { id: 'peer-5', handle: 'array_ace', department: 'Computer Science', level: 2, problemsSolved: 1, xp: 15, avatar: 'red' },
  { id: 'peer-6', handle: 'bit_runner', department: 'Information Technology', level: 1, problemsSolved: 1, xp: 5, avatar: 'samurai' },
];
