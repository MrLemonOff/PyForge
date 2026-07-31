(function (global) {
  'use strict';
  global.__PF_WORLDS__ = global.__PF_WORLDS__ || [];

  global.__PF_WORLDS__.push({
    id: 'w4', order: 4, title: 'Strings', subtitle: 'Text, sliced and diced',
    icon: 'quote', color: '#6c5ce7',
    description: 'Work with text like a pro: indexing, slicing, f-strings, and the string methods you\'ll use every single day.',
    lessons: [
      {
        id: 'w4-l1', worldId: 'w4', title: 'Creating Strings', subtitle: 'Quotes, escapes, and length',
        xpReward: 20, difficulty: 1, estMinutes: 4,
        stages: [
          {
            type: 'concept', title: 'Text lives in strings',
            body: [
              'A <code>str</code> (string) is any text wrapped in quotes — single <code>\'like this\'</code> or double <code>"like this"</code> both work identically.',
              'Use the opposite quote type to include a quote character in your text: <code>"it\'s working"</code>, or escape it with a backslash: <code>\'it\\\'s working\'</code>.',
              'The built-in <code>len()</code> function counts how many characters are in a string, including spaces.'
            ],
            code: "message = \"it's a great day\"\nprint(message)\nprint(len(message))"
          },
          {
            type: 'example', title: 'Escape sequences',
            body: ['Backslash sequences insert special characters: <code>\\n</code> is a newline, <code>\\t</code> is a tab.'],
            code: 'print("Line one\\nLine two")',
            output: 'Line one\nLine two'
          },
          {
            type: 'mcq', title: 'Quick check',
            prompt: 'What does <code>len("Python")</code> return?',
            options: [{ id: 'a', text: '5' }, { id: 'b', text: '6' }, { id: 'c', text: '7' }, { id: 'd', text: 'Error' }],
            correctId: 'b',
            explainCorrect: '"Python" has 6 characters: P-y-t-h-o-n.'
          },
          {
            type: 'write_code', title: 'Measure it',
            prompt: 'Create <code>word = "forge"</code> and print its length using <code>len()</code>.',
            starterCode: '',
            expectedOutput: '5',
            solutionCode: 'word = "forge"\nprint(len(word))',
            hints: ['len(word) counts the characters in word.']
          }
        ]
      },
      {
        id: 'w4-l2', worldId: 'w4', title: 'Indexing & Slicing', subtitle: 'Grabbing pieces of a string',
        xpReward: 24, difficulty: 2, estMinutes: 5,
        stages: [
          {
            type: 'concept', title: 'Every character has a position',
            body: [
              'Strings are indexed starting at <strong>0</strong>. <code>word[0]</code> is the first character, <code>word[1]</code> the second, and so on.',
              'Negative indexes count from the end: <code>word[-1]</code> is the last character.',
              '<strong>Slicing</strong> grabs a range: <code>word[start:stop]</code> returns characters from <code>start</code> up to (but not including) <code>stop</code>.'
            ],
            code: 'word = "python"\nprint(word[0])\nprint(word[-1])\nprint(word[0:3])'
          },
          {
            type: 'example', title: 'Slicing shortcuts',
            body: ['Leaving out the start means "from the beginning"; leaving out the stop means "to the end".'],
            code: 'word = "forgemaster"\nprint(word[:5])\nprint(word[5:])',
            output: 'forge\nmaster'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'name = "Astra"\nprint(name[1:4])',
            options: [{ id: 'a', text: 'Ast' }, { id: 'b', text: 'str' }, { id: 'c', text: 'stra' }, { id: 'd', text: 'Astr' }],
            correctId: 'b',
            explainCorrect: 'Index 1 is "s", 2 is "t", 3 is "r" — slice stops before index 4, giving "str".'
          },
          {
            type: 'fill_blank', title: 'Complete the code',
            prompt: 'Fill in the index that gets the very last character of any string, no matter its length.',
            template: 'word = "champion"\nprint(word[{{b1}}])',
            blanks: [{ id: 'b1', answer: '-1', options: ['-1', '0', 'len(word)'] }]
          },
          {
            type: 'write_code', title: 'Slice practice',
            prompt: 'Given <code>text = "hello world"</code>, print just the word <code>"world"</code> using slicing.',
            starterCode: 'text = "hello world"\n',
            expectedOutput: 'world',
            solutionCode: 'text = "hello world"\nprint(text[6:])',
            hints: ['"hello world" — "world" starts at index 6.', 'Leaving off the stop index slices to the end.']
          }
        ]
      },
      {
        id: 'w4-l3', worldId: 'w4', title: 'Concatenation & f-strings', subtitle: 'Joining text the modern way',
        xpReward: 24, difficulty: 2, estMinutes: 5,
        stages: [
          {
            type: 'concept', title: 'Two ways to combine text',
            body: [
              'You can join strings with <code>+</code> (called <strong>concatenation</strong>), but every piece must already be a string — numbers need <code>str()</code> first.',
              'The modern, cleaner way is an <strong>f-string</strong>: put <code>f</code> before the opening quote, then drop variables directly inside <code>{curly braces}</code>. Python converts them automatically.',
              'f-strings can even contain expressions, not just variable names: <code>f"{2 + 2}"</code> becomes <code>"4"</code>.'
            ],
            code: 'name = "Astra"\nlevel = 12\nprint(f"{name} is level {level}")'
          },
          {
            type: 'example', title: 'Concatenation needs str()',
            body: ['Trying to + a string and a number directly raises a TypeError — f-strings sidestep this problem entirely.'],
            code: 'score = 42\nprint("Score: " + str(score))\nprint(f"Score: {score}")',
            output: 'Score: 42\nScore: 42'
          },
          {
            type: 'debug_mcq', title: 'Spot the problem',
            prompt: 'Why does this line crash?',
            code: 'level = 5\nprint("Level: " + level)',
            errorShown: 'TypeError: can only concatenate str (not "int") to str',
            options: [
              { id: 'a', text: 'level must be converted with str(level), or use an f-string instead' },
              { id: 'b', text: '"Level: " needs to be an f-string with no braces' },
              { id: 'c', text: 'print() cannot take a + inside it' },
              { id: 'd', text: 'level should be named differently' }
            ],
            correctId: 'a',
            explain: '+ concatenation requires both sides to be strings. Either wrap level in str(), or switch to an f-string: f"Level: {level}".'
          },
          {
            type: 'write_code', title: 'f-string practice',
            prompt: 'Given <code>item = "sword"</code> and <code>price = 150</code>, use an f-string to print exactly: <code>sword costs 150 coins</code>.',
            starterCode: 'item = "sword"\nprice = 150\n',
            expectedOutput: 'sword costs 150 coins',
            solutionCode: 'item = "sword"\nprice = 150\nprint(f"{item} costs {price} coins")',
            hints: ['f"{item} costs {price} coins" inserts both variables automatically.']
          }
        ]
      },
      {
        id: 'w4-l4', worldId: 'w4', title: 'Essential String Methods', subtitle: 'upper, lower, strip, replace, split',
        xpReward: 26, difficulty: 2, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'Strings come with built-in tools',
            body: [
              '<code>.upper()</code> / <code>.lower()</code> change case. <code>.strip()</code> removes leading/trailing whitespace — perfect for cleaning up user input.',
              '<code>.replace(old, new)</code> swaps every occurrence of one substring for another. <code>.split(separator)</code> breaks a string into a list of pieces.',
              'These are called with a dot after the string: <code>text.upper()</code>. None of them modify the original string — strings are immutable, so each returns a brand-new string.'
            ],
            code: 'raw = "  Hello World  "\nprint(raw.strip())\nprint(raw.strip().upper())\nprint(raw.strip().replace("World", "Python"))'
          },
          {
            type: 'example', title: 'Splitting text',
            body: ['.split() with no arguments splits on any whitespace and returns a list.'],
            code: 'sentence = "the quick brown fox"\nwords = sentence.split()\nprint(words)\nprint(len(words))',
            output: "['the', 'quick', 'brown', 'fox']\n4"
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'text = "Python"\nprint(text.lower())',
            options: [{ id: 'a', text: 'PYTHON' }, { id: 'b', text: 'python' }, { id: 'c', text: 'Python' }, { id: 'd', text: 'Error' }],
            correctId: 'b',
            explainCorrect: '.lower() returns a new string with every letter lowercase.'
          },
          {
            type: 'match', title: 'Match method to job',
            prompt: 'Match each string method to what it does.',
            pairs: [
              { left: '.upper()', right: 'Converts all letters to uppercase' },
              { left: '.strip()', right: 'Removes whitespace from both ends' },
              { left: '.replace(a, b)', right: 'Swaps all occurrences of a with b' },
              { left: '.split()', right: 'Breaks text into a list of words' }
            ]
          },
          {
            type: 'write_code', title: 'Clean it up',
            prompt: 'Given <code>raw = "  PyForge  "</code>, print it stripped of whitespace and converted to lowercase (expected: <code>pyforge</code>).',
            starterCode: 'raw = "  PyForge  "\n',
            expectedOutput: 'pyforge',
            solutionCode: 'raw = "  PyForge  "\nprint(raw.strip().lower())',
            hints: ['You can chain methods: raw.strip().lower()']
          }
        ]
      },
      {
        id: 'w4-l5', worldId: 'w4', title: 'Formatting Practice', subtitle: 'Putting it all together',
        xpReward: 26, difficulty: 2, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'Building real messages',
            body: [
              'Real programs combine slicing, methods, and f-strings to build clean, human-readable output from raw data.',
              'f-strings also support format specifiers after a colon, like <code>f"{value:.2f}"</code> to show exactly 2 decimal places — handy for prices.'
            ],
            code: 'price = 19.9\nprint(f"${price:.2f}")'
          },
          {
            type: 'example', title: 'A formatted receipt line',
            body: ['Combining an f-string with a format specifier keeps money values looking consistent.'],
            code: 'item = "Potion"\nqty = 3\nunit_price = 4.5\nprint(f"{qty}x {item}: ${qty * unit_price:.2f}")',
            output: '3x Potion: $13.50'
          },
          {
            type: 'reorder', title: 'Order the pipeline',
            prompt: 'Put these steps in the order you\'d normally clean and use raw text input.',
            lines: ['raw = input("Name: ")', 'cleaned = raw.strip()', 'formatted = cleaned.title()', 'print(f"Hello, {formatted}!")']
          },
          {
            type: 'write_code', title: 'Final formatting challenge',
            prompt: 'Given <code>name = "astra"</code> and <code>coins = 1234.5</code>, print exactly: <code>ASTRA has 1234.50 coins</code> (name uppercase, coins with 2 decimals).',
            starterCode: 'name = "astra"\ncoins = 1234.5\n',
            expectedOutput: 'ASTRA has 1234.50 coins',
            solutionCode: 'name = "astra"\ncoins = 1234.5\nprint(f"{name.upper()} has {coins:.2f} coins")',
            hints: ['Use name.upper() inside the f-string.', 'Use {coins:.2f} to force two decimal places.']
          }
        ]
      }
    ],
    boss: {
      worldId: 'w4', title: 'The Silent Scribe', intro: 'The Scribe speaks only in scrambled text. Slice, format, and clean your way past it.',
      xpReward: 75,
      questions: [
        { type: 'predict_output', prompt: 'What prints?', code: 'word = "dragon"\nprint(word[1:4])', options: [{ id: 'a', text: 'rag' }, { id: 'b', text: 'dra' }, { id: 'c', text: 'ago' }, { id: 'd', text: 'agon' }], correctId: 'a' },
        { type: 'mcq', prompt: 'Which method removes whitespace from both ends of a string?', options: [{ id: 'a', text: '.trim()' }, { id: 'b', text: '.strip()' }, { id: 'c', text: '.clean()' }, { id: 'd', text: '.remove()' }], correctId: 'b' },
        { type: 'predict_output', prompt: 'What prints?', code: 'x = "hi"\ny = 5\nprint(f"{x}-{y}")', options: [{ id: 'a', text: 'hi-5' }, { id: 'b', text: 'Error' }, { id: 'c', text: 'x-y' }, { id: 'd', text: '{x}-{y}' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Print "coder" in all uppercase using .upper()', starterCode: 'word = "coder"\n', expectedOutput: 'CODER', solutionCode: 'word = "coder"\nprint(word.upper())' }
      ]
    },
    exam: {
      worldId: 'w4', title: 'World 4 Final Exam: Strings', intro: 'Prove you can index, slice, format, and clean text with confidence.',
      passingPct: 70, xpReward: 115,
      questions: [
        { type: 'mcq', prompt: 'What is the index of the first character in a string?', options: [{ id: 'a', text: '1' }, { id: 'b', text: '0' }, { id: 'c', text: '-1' }, { id: 'd', text: 'It depends' }], correctId: 'b' },
        { type: 'predict_output', prompt: 'What prints?', code: 'print("python"[-3:])', options: [{ id: 'a', text: 'pyt' }, { id: 'b', text: 'hon' }, { id: 'c', text: 'tho' }, { id: 'd', text: 'python' }], correctId: 'b' },
        { type: 'mcq', prompt: 'Which is the correct way to insert a variable into text?', options: [{ id: 'a', text: '"Hi " + name' }, { id: 'b', text: 'f"Hi {name}"' }, { id: 'c', text: 'Both a and b work (with the right types)' }, { id: 'd', text: 'Neither works' }], correctId: 'c' },
        { type: 'debug_mcq', prompt: 'Why does "Age: " + 10 fail?', code: 'print("Age: " + 10)', options: [{ id: 'a', text: 'Cannot concatenate str and int with +' }, { id: 'b', text: '10 must be negative' }, { id: 'c', text: 'Age is a reserved word' }, { id: 'd', text: 'Nothing is wrong' }], correctId: 'a' },
        { type: 'match', prompt: 'Match method to result on "  Hi  ":', pairs: [{ left: '.strip()', right: '"Hi"' }, { left: '.lower()', right: '"  hi  "' }, { left: 'len(...)', right: '6' }] },
        { type: 'write_code', prompt: 'Given word = "Galaxy", print it reversed using slicing word[::-1]', starterCode: 'word = "Galaxy"\n', expectedOutput: 'yxalaG', solutionCode: 'word = "Galaxy"\nprint(word[::-1])' }
      ]
    }
  });
})(window);
