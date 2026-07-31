(function (global) {
  'use strict';
  global.__PF_WORLDS__ = global.__PF_WORLDS__ || [];

  global.__PF_WORLDS__.push({
    id: 'w15', order: 15, title: 'Final Challenges', subtitle: 'Everything, all at once',
    icon: 'crown', color: '#ff2e93',
    description: 'The capstone: puzzles that combine every world you\'ve completed into one final test of your Python skills.',
    lessons: [
      {
        id: 'w15-l1', worldId: 'w15', title: 'Capstone Set I', subtitle: 'Collections, functions & strings collide',
        xpReward: 40, difficulty: 3, estMinutes: 9,
        stages: [
          {
            type: 'concept', title: 'No new syntax — just combining everything',
            body: [
              'From here on, nothing is new. Every stage combines tools from earlier worlds: loops, conditions, strings, functions, collections, classes, and error handling — exactly like a real program would.',
              'Real-world code rarely uses just one concept at a time. Getting comfortable combining them fluidly is what separates "knows Python syntax" from "can actually build things".'
            ],
            code: 'def word_frequency(text):\n    counts = {}\n    for word in text.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts\n\nprint(word_frequency("the cat sat on the mat"))'
          },
          {
            type: 'example', title: 'Reading the combo carefully',
            body: ['This one line uses a dictionary, .get() with a default, string splitting, and a for loop, all together — take a moment to trace exactly what it does.'],
            code: 'text = "a b a c b a"\ncounts = {}\nfor word in text.split():\n    counts[word] = counts.get(word, 0) + 1\nprint(counts)',
            output: "{'a': 3, 'b': 2, 'c': 1}"
          },
          {
            type: 'write_code', title: 'Challenge: Word Frequency',
            prompt: 'Write <code>word_frequency(text)</code> that returns a dict counting how many times each word appears (case-insensitive). Call it on <code>"go go go python go"</code> and print the result for the key <code>"go"</code> (expected: <code>4</code>).',
            starterCode: 'def word_frequency(text):\n    # your code here\n    pass\n',
            expectedOutput: '4',
            solutionCode: 'def word_frequency(text):\n    counts = {}\n    for word in text.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts\n\nresult = word_frequency("go go go python go")\nprint(result["go"])',
            hints: ['Use .split() to break the text into words, and a dict with .get(word, 0) + 1 to count them.']
          },
          {
            type: 'write_code', title: 'Challenge: Palindrome Class',
            prompt: 'Define a class <code>TextChecker</code> with method <code>is_palindrome(self, text)</code> that returns True if the lowercase, space-free version of text reads the same backward (ignore case and spaces). Create an instance and print <code>checker.is_palindrome("Never Odd Or Even")</code>.',
            starterCode: 'class TextChecker:\n    def is_palindrome(self, text):\n        # your code here\n        pass\n',
            expectedOutput: 'True',
            solutionCode: 'class TextChecker:\n    def is_palindrome(self, text):\n        cleaned = text.lower().replace(" ", "")\n        return cleaned == cleaned[::-1]\n\nchecker = TextChecker()\nprint(checker.is_palindrome("Never Odd Or Even"))',
            hints: ['Clean the text first: .lower().replace(" ", "")', 'Compare cleaned == cleaned[::-1]']
          }
        ]
      },
      {
        id: 'w15-l2', worldId: 'w15', title: 'Capstone Set II', subtitle: 'Errors, recursion & files collide',
        xpReward: 42, difficulty: 3, estMinutes: 9,
        stages: [
          {
            type: 'concept', title: 'Handling the messy, real-world cases',
            body: [
              'Real programs must survive bad input. This final set focuses on combining error handling with the logic you already know, plus a recursive/generator challenge to close things out.'
            ],
            code: 'def safe_parse(text):\n    try:\n        return int(text)\n    except ValueError:\n        return None\n\nprint(safe_parse("42"))\nprint(safe_parse("oops"))'
          },
          {
            type: 'example', title: 'Combining try/except with a loop',
            body: ['This pattern — process everything you can, skip what fails — appears constantly in real data processing code.'],
            code: 'values = ["10", "20", "oops", "30"]\ntotal = 0\nfor v in values:\n    try:\n        total += int(v)\n    except ValueError:\n        print(f"skipping invalid value: {v}")\nprint(total)',
            output: 'skipping invalid value: oops\n60'
          },
          {
            type: 'write_code', title: 'Challenge: Safe Sum',
            prompt: 'Write <code>safe_sum(values)</code> that adds up only the items in <code>values</code> that can successfully convert to int (skip the rest silently using try/except). Call it on <code>["4", "x", "10", "y", "6"]</code> and print the result (expected: <code>20</code>).',
            starterCode: 'def safe_sum(values):\n    # your code here\n    pass\n',
            expectedOutput: '20',
            solutionCode: 'def safe_sum(values):\n    total = 0\n    for v in values:\n        try:\n            total += int(v)\n        except ValueError:\n            continue\n    return total\n\nprint(safe_sum(["4", "x", "10", "y", "6"]))',
            hints: ['Loop through values, try int(v), and on failure just continue to the next item.']
          },
          {
            type: 'write_code', title: 'Challenge: Fibonacci Generator',
            prompt: 'Write a generator function <code>fibonacci(n)</code> that yields the first n Fibonacci numbers (starting 0, 1, 1, 2, 3, 5, ...). Print <code>list(fibonacci(8))</code>.',
            starterCode: 'def fibonacci(n):\n    # your code here\n    pass\n',
            expectedOutput: '[0, 1, 1, 2, 3, 5, 8, 13]',
            solutionCode: 'def fibonacci(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a\n        a, b = b, a + b\n\nprint(list(fibonacci(8)))',
            hints: ['Keep two running variables a, b starting at 0, 1, yield a each step, then update both.']
          }
        ]
      }
    ],
    boss: {
      worldId: 'w15', title: 'The Forgemaster', intro: 'The final guardian of the Forge Path. It has absorbed every concept you\'ve learned — face it with everything you\'ve got.',
      xpReward: 200,
      questions: [
        { type: 'predict_output', prompt: 'What prints?', code: 'def safe(v):\n    try:\n        return int(v)\n    except ValueError:\n        return -1\nprint(safe("7"), safe("x"))', options: [{ id: 'a', text: '7 -1' }, { id: 'b', text: '7 x' }, { id: 'c', text: 'Error' }, { id: 'd', text: '-1 7' }], correctId: 'a' },
        { type: 'mcq', prompt: 'Which combination best fits "count occurrences of each item"?', options: [{ id: 'a', text: 'A dict with .get(key, 0) + 1 inside a loop' }, { id: 'b', text: 'A single print statement' }, { id: 'c', text: 'A lambda with no arguments' }, { id: 'd', text: 'A tuple of booleans' }], correctId: 'a' },
        { type: 'predict_output', prompt: 'What prints?', code: 'class C:\n    def check(self, x):\n        return x == x[::-1]\nc = C()\nprint(c.check("noon"))', options: [{ id: 'a', text: 'True' }, { id: 'b', text: 'False' }, { id: 'c', text: 'Error' }, { id: 'd', text: 'noon' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Write generator squares_gen(n) yielding squares of 1..n, print list(squares_gen(4))', starterCode: '', expectedOutput: '[1, 4, 9, 16]', solutionCode: 'def squares_gen(n):\n    for i in range(1, n + 1):\n        yield i * i\n\nprint(list(squares_gen(4)))' }
      ]
    },
    exam: {
      worldId: 'w15', title: 'The Grand Final Exam', intro: 'The ultimate test, covering every world from Basics to Advanced Python. Pass this and you\'ve earned your PyForge mastery certificate.',
      passingPct: 75, xpReward: 300,
      questions: [
        { type: 'mcq', prompt: 'What does len("hello") return?', options: [{ id: 'a', text: '4' }, { id: 'b', text: '5' }, { id: 'c', text: '6' }, { id: 'd', text: 'Error' }], correctId: 'b' },
        { type: 'predict_output', prompt: 'What prints?', code: 'x = 5\nx += 3\nprint(x * 2)', options: [{ id: 'a', text: '16' }, { id: 'b', text: '13' }, { id: 'c', text: '10' }, { id: 'd', text: '8' }], correctId: 'a' },
        { type: 'mcq', prompt: 'Which loop keyword skips to the next iteration?', options: [{ id: 'a', text: 'break' }, { id: 'b', text: 'continue' }, { id: 'c', text: 'skip' }, { id: 'd', text: 'next' }], correctId: 'b' },
        { type: 'predict_output', prompt: 'What prints?', code: 'def add(a, b=10):\n    return a + b\nprint(add(5))', options: [{ id: 'a', text: '15' }, { id: 'b', text: '5' }, { id: 'c', text: 'Error' }, { id: 'd', text: '10' }], correctId: 'a' },
        { type: 'mcq', prompt: 'Which collection type cannot contain duplicate values?', options: [{ id: 'a', text: 'list' }, { id: 'b', text: 'tuple' }, { id: 'c', text: 'set' }, { id: 'd', text: 'str' }], correctId: 'c' },
        { type: 'debug_mcq', prompt: 'Why does this fail?', code: 'coords = (1, 2)\ncoords[0] = 5', options: [{ id: 'a', text: 'Tuples are immutable' }, { id: 'b', text: 'Lists cannot have 2 items' }, { id: 'c', text: 'coords needs quotes' }, { id: 'd', text: 'Nothing is wrong' }], correctId: 'a' },
        { type: 'predict_output', prompt: 'What prints?', code: 'class A:\n    def __init__(self, n):\n        self.n = n\na = A(9)\nprint(a.n)', options: [{ id: 'a', text: '9' }, { id: 'b', text: 'Error' }, { id: 'c', text: 'None' }, { id: 'd', text: 'A' }], correctId: 'a' },
        { type: 'mcq', prompt: 'What does json.dumps() produce?', options: [{ id: 'a', text: 'A JSON-formatted string' }, { id: 'b', text: 'A Python dict' }, { id: 'c', text: 'A file object' }, { id: 'd', text: 'None' }], correctId: 'a' },
        { type: 'predict_output', prompt: 'What prints?', code: 'try:\n    1 / 0\nexcept ZeroDivisionError:\n    print("safe")', options: [{ id: 'a', text: 'safe' }, { id: 'b', text: 'Error' }, { id: 'c', text: 'Nothing' }, { id: 'd', text: '0' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Write is_prime(n) that returns False if n < 2 or divisible by any number from 2 to n-1, else True. Print is_prime(13)', starterCode: '', expectedOutput: 'True', solutionCode: 'def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, n):\n        if n % i == 0:\n            return False\n    return True\n\nprint(is_prime(13))' }
      ]
    }
  });
})(window);
