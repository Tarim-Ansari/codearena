/**
 * Map of question IDs to entry function names across supported languages.
 */
export const QUESTION_ENTRY_POINTS = {
  'two-sum': {
    javascript: 'twoSum',
    python: 'two_sum',
  },
  'reverse-string': {
    javascript: 'reverseString',
    python: 'reverse_string',
  },
  'valid-parentheses': {
    javascript: 'isValid',
    python: 'is_valid',
  },
  'longest-substring-without-repeating-characters': {
    javascript: 'lengthOfLongestSubstring',
    python: 'length_of_longest_substring',
  },
  'binary-search': {
    javascript: 'search',
    python: 'search',
  },
};

/**
 * Wraps user source code into a standalone executable script for Judge0.
 * Reads testcase stdin, parses arguments, executes the entry function, and writes JSON to stdout.
 *
 * @param {string} questionId
 * @param {string} language
 * @param {string} sourceCode
 * @returns {string} Executable source code
 */
export function wrapSourceCodeWithHarness(questionId, language, sourceCode) {
  const entryFn = QUESTION_ENTRY_POINTS[questionId]?.[language];

  if (!entryFn) {
    return sourceCode;
  }

  if (language === 'javascript') {
    // If the user already implemented custom stdin reading, don't double wrap
    if (sourceCode.includes('readFileSync(0') || sourceCode.includes('process.stdin')) {
      return sourceCode;
    }

    return `
${sourceCode}

// CodeArena Driver Harness
(function() {
  const fs = require('fs');
  try {
    const rawInput = fs.readFileSync(0, 'utf-8');
    const lines = rawInput.trim().split('\\n').map(l => l.trim()).filter(Boolean);
    const parsedArgs = lines.map(line => {
      try { return JSON.parse(line); } catch (e) { return line; }
    });

    const fn = typeof ${entryFn} === 'function' ? ${entryFn} : null;
    if (!fn) {
      console.error("CodeArena Error: Entry function '${entryFn}' was not declared.");
      process.exit(1);
    }

    const result = fn(...parsedArgs);
    console.log(JSON.stringify(result));
  } catch (err) {
    console.error("Execution Error:", err.message);
    process.exit(1);
  }
})();
`.trim();
  }

  if (language === 'python') {
    if (sourceCode.includes('sys.stdin.read') || sourceCode.includes('input()')) {
      return sourceCode;
    }

    return `
${sourceCode}

# CodeArena Driver Harness
if __name__ == '__main__':
    import sys, json
    try:
        raw_input_data = sys.stdin.read().strip()
        lines = [l.strip() for l in raw_input_data.split('\\n') if l.strip()]
        parsed_args = []
        for line in lines:
            try:
                parsed_args.append(json.loads(line))
            except Exception:
                parsed_args.append(line)

        fn = locals().get('${entryFn}') or globals().get('${entryFn}')
        if not fn:
            sys.stderr.write("CodeArena Error: Entry function '${entryFn}' was not declared.\\n")
            sys.exit(1)

        result = fn(*parsed_args)
        # Output boolean or None as lowercase json
        print(json.dumps(result))
    except Exception as e:
        sys.stderr.write(f"Execution Error: {str(e)}\\n")
        sys.exit(1)
`.trim();
  }

  return sourceCode;
}

