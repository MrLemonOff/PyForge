(function (global) {
  'use strict';
  global.__PF_WORLDS__ = global.__PF_WORLDS__ || [];

  global.__PF_WORLDS__.push({
    id: 'w1', order: 1, title: 'Basics', subtitle: 'Your first lines of Python',
    icon: 'terminal-square', color: '#ff6b35',
    description: 'Fire up the forge. Learn what Python is, print your first output, and understand how the interpreter reads your code.',
    lessons: [
      {
        id: 'w1-l1', worldId: 'w1', title: 'Say Hello to Python', subtitle: 'The print() function',
        xpReward: 20, difficulty: 1, estMinutes: 4,
        stages: [
          {
            type: 'concept', title: 'What is Python?',
            body: [
              'Python is a programming language designed to read almost like plain English. Companies like Google, Netflix, and NASA use it for everything from websites to data science to robotics.',
              'You "talk" to Python by writing instructions called <strong>code</strong>. Python reads your code from top to bottom and carries out each instruction, one at a time.',
              'The single most common instruction you\'ll use to see what your program is doing is <code>print()</code> — it displays text on the screen.'
            ],
            code: 'print("Hello, World!")'
          },
          {
            type: 'example', title: 'Your first output',
            body: ['Everything inside the parentheses of <code>print()</code> gets displayed. Text must be wrapped in quotes — either single <code>\'</code> or double <code>"</code> — so Python knows it\'s literal text, not code.'],
            code: 'print("Hello, World!")\nprint(\'Python is fun!\')',
            output: 'Hello, World!\nPython is fun!'
          },
          {
            type: 'mcq', title: 'Quick check',
            prompt: 'Which line of code correctly prints the text <code>Forge online</code> to the screen?',
            options: [
              { id: 'a', text: 'print(Forge online)' },
              { id: 'b', text: 'print("Forge online")' },
              { id: 'c', text: 'echo "Forge online"' },
              { id: 'd', text: 'print["Forge online"]' }
            ],
            correctId: 'b',
            explainCorrect: 'Text must be wrapped in quotes, and print() always uses round parentheses.',
            explainWrong: {
              a: 'Without quotes, Python thinks "Forge" is a variable name, not text — this raises a NameError.',
              c: '"echo" is a command from other languages/shells, not Python.',
              d: 'print() needs round parentheses ( ), not square brackets [ ].'
            }
          },
          {
            type: 'write_code', title: 'Your turn',
            prompt: 'Write one line of code that prints exactly: <code>I am learning Python!</code>',
            starterCode: '# Write your code below\n',
            expectedOutput: 'I am learning Python!',
            solutionCode: 'print("I am learning Python!")',
            hints: [
              'Use the print() function.',
              'Put your text inside quotes, exactly as shown, then close the parentheses.'
            ]
          }
        ]
      },
      {
        id: 'w1-l2', worldId: 'w1', title: 'Comments & Code Structure', subtitle: 'Leaving notes for humans',
        xpReward: 20, difficulty: 1, estMinutes: 4,
        stages: [
          {
            type: 'concept', title: 'Comments: notes Python ignores',
            body: [
              'A <strong>comment</strong> starts with a hash symbol <code>#</code>. Python completely ignores everything after the <code>#</code> on that line — comments exist purely for humans reading the code.',
              'Good programmers use comments to explain <em>why</em> code does something, especially when it isn\'t obvious just from reading it.'
            ],
            code: '# This program greets the user\nprint("Welcome to PyForge")  # this runs, the comment does not'
          },
          {
            type: 'example', title: 'Comments do not affect output',
            body: ['Notice the comment lines produce no output at all — only the print() calls do.'],
            code: '# Step 1: greet the user\nprint("Hello!")\n# Step 2: ask how they are\nprint("How are you?")',
            output: 'Hello!\nHow are you?'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What will this code print?',
            code: '# print("this is skipped")\nprint("this runs")\n# print("skipped again")',
            options: [
              { id: 'a', text: 'this is skipped\\nthis runs\\nskipped again' },
              { id: 'b', text: 'this runs' },
              { id: 'c', text: '(nothing — everything is commented)' },
              { id: 'd', text: 'An error, because of the # symbols' }
            ],
            correctId: 'b',
            explainCorrect: 'Only the middle print() line isn\'t commented out, so it\'s the only line that actually executes.'
          },
          {
            type: 'write_code', title: 'Add a comment',
            prompt: 'Write a one-line comment that says <code># prints my favorite number</code>, then on the next line print the number <code>7</code>.',
            starterCode: '\n',
            expectedOutput: '7',
            solutionCode: '# prints my favorite number\nprint(7)',
            hints: ['A comment line must start with #.', 'Numbers don\'t need quotes when you print them.']
          }
        ]
      },
      {
        id: 'w1-l3', worldId: 'w1', title: 'How Python Runs Your Code', subtitle: 'Top to bottom, one line at a time',
        xpReward: 25, difficulty: 1, estMinutes: 5,
        stages: [
          {
            type: 'concept', title: 'Sequential execution',
            body: [
              'Python is an <strong>interpreted</strong> language: it reads your file from the very first line to the very last, executing each instruction in order.',
              'This means the <em>order</em> of your lines matters enormously — code further down can\'t run before code above it.',
              'Python is also case-sensitive: <code>Print</code> and <code>print</code> are treated as completely different words.'
            ],
            code: 'print("First")\nprint("Second")\nprint("Third")'
          },
          {
            type: 'example', title: 'Order changes the result',
            body: ['Swapping two lines changes the order things appear on screen — the code itself doesn\'t change, only its position does.'],
            code: 'print("Mixing the")\nprint("cyan spark")\nprint("with molten ember")',
            output: 'Mixing the\ncyan spark\nwith molten ember'
          },
          {
            type: 'reorder', title: 'Put it in order',
            prompt: 'Drag these lines into the order that would print the numbers 1, 2, 3 from top to bottom.',
            lines: ['print(1)', 'print(2)', 'print(3)']
          },
          {
            type: 'debug_mcq', title: 'Spot the problem',
            prompt: 'A student wrote this and got an error. What went wrong?',
            code: 'Print("Ready to launch")',
            errorShown: 'NameError: name \'Print\' is not defined',
            options: [
              { id: 'a', text: 'Python needs a lowercase print — Print with a capital P doesn\'t exist.' },
              { id: 'b', text: 'The text is missing quotes.' },
              { id: 'c', text: 'There should be a semicolon at the end.' },
              { id: 'd', text: 'print() cannot be used with the word "Ready".' }
            ],
            correctId: 'a',
            explain: 'Python is case-sensitive. The built-in function is exactly print, all lowercase.'
          },
          {
            type: 'write_code', title: 'Three in a row',
            prompt: 'Print exactly these three lines, in this order: <code>Forge</code>, then <code>Path</code>, then <code>Ready</code>.',
            starterCode: '',
            expectedOutput: 'Forge\nPath\nReady',
            solutionCode: 'print("Forge")\nprint("Path")\nprint("Ready")',
            hints: ['You need three separate print() calls.', 'Order matters — write them top to bottom exactly as requested.']
          }
        ]
      },
      {
        id: 'w1-l4', worldId: 'w1', title: 'Reading Your First Errors', subtitle: 'Tracebacks are clues, not punishment',
        xpReward: 25, difficulty: 2, estMinutes: 5,
        stages: [
          {
            type: 'concept', title: 'Errors are feedback',
            body: [
              'When Python can\'t run a line, it stops and shows a <strong>traceback</strong> — a message telling you what went wrong and on which line.',
              'The most common early errors: <code>SyntaxError</code> (the code is grammatically broken, e.g. a missing quote or bracket) and <code>NameError</code> (you used a name Python doesn\'t recognize).',
              'Reading the <em>last line</em> of a traceback first is the fastest way to understand what happened.'
            ],
            code: 'print("Missing a quote)'
          },
          {
            type: 'example', title: 'A real traceback',
            body: ['This code is missing a closing quote. Pyodide (the real Python running in your browser) shows you the actual error, exactly like it would on your own computer.'],
            code: 'print("Almost there)',
            output: 'SyntaxError: unterminated string literal (detected at line 1)'
          },
          {
            type: 'fix_code', title: 'Fix the bug',
            prompt: 'This code should print <code>Systems online</code> but has a typo. Fix it and run it.',
            buggyCode: 'print("Systems online"',
            expectedOutput: 'Systems online',
            solutionCode: 'print("Systems online")',
            explanation: 'The closing parenthesis for print( was missing, so Python couldn\'t tell where the function call ended.',
            hints: ['Count the opening and closing parentheses.', 'Every print( needs a matching ).']
          },
          {
            type: 'fix_code', title: 'One more bug',
            prompt: 'Fix this so it prints <code>Level 1 complete</code> without errors.',
            buggyCode: 'primt("Level 1 complete")',
            expectedOutput: 'Level 1 complete',
            solutionCode: 'print("Level 1 complete")',
            explanation: 'It\'s a simple typo: "primt" isn\'t a real Python function — it should be "print".',
            hints: ['Check the spelling of the function name carefully.']
          },
          {
            type: 'write_code', title: 'World 1 finale',
            prompt: 'Write a tiny 3-line "About Me" program: print your favorite hobby, then a comment explaining the next line, then print your dream job. Exact wording is up to you — the only requirement is at least 2 print() calls that each output non-empty text.',
            starterCode: '# About Me\n',
            minOutputLines: 2,
            solutionCode: '# About Me\nprint("I love building small games")\n# next line: my dream job\nprint("Someday I want to be a game developer")',
            freeform: true,
            hints: ['Use two or more print() statements.', 'A comment line starting with # is optional but encouraged.']
          }
        ]
      }
    ],
    boss: {
      worldId: 'w1', title: 'The Syntax Sentinel', intro: 'A guardian built from broken code blocks blocks your path. Answer fast — it only takes a few hits to bring it down.',
      xpReward: 60,
      questions: [
        { type: 'mcq', prompt: 'What symbol starts a comment in Python?', options: [{ id: 'a', text: '//' }, { id: 'b', text: '#' }, { id: 'c', text: '<!--' }, { id: 'd', text: '**' }], correctId: 'b' },
        { type: 'predict_output', prompt: 'What does this print?', code: 'print("A")\nprint("B")', options: [{ id: 'a', text: 'A B' }, { id: 'b', text: 'AB' }, { id: 'c', text: 'A\\nB (two lines)' }, { id: 'd', text: 'Nothing' }], correctId: 'c' },
        { type: 'debug_mcq', prompt: 'Why does print("Hi) fail?', code: 'print("Hi)', options: [{ id: 'a', text: 'Missing closing quote' }, { id: 'b', text: 'Missing print keyword' }, { id: 'c', text: 'Too many parentheses' }, { id: 'd', text: 'Hi is not a real word' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Print exactly: Boss defeated', starterCode: '', expectedOutput: 'Boss defeated', solutionCode: 'print("Boss defeated")' }
      ]
    },
    exam: {
      worldId: 'w1', title: 'World 1 Final Exam: Basics', intro: 'Prove you\'ve mastered the fundamentals of running Python code and reading output.',
      passingPct: 70, xpReward: 100,
      questions: [
        { type: 'mcq', prompt: 'Which function displays text on the screen?', options: [{ id: 'a', text: 'display()' }, { id: 'b', text: 'print()' }, { id: 'c', text: 'output()' }, { id: 'd', text: 'show()' }], correctId: 'b' },
        { type: 'mcq', prompt: 'Which of these is a valid comment?', options: [{ id: 'a', text: '// note' }, { id: 'b', text: '<!-- note -->' }, { id: 'c', text: '# note' }, { id: 'd', text: '** note **' }], correctId: 'c' },
        { type: 'predict_output', prompt: 'What prints?', code: 'print("X")\n# print("Y")\nprint("Z")', options: [{ id: 'a', text: 'X\\nY\\nZ' }, { id: 'b', text: 'X\\nZ' }, { id: 'c', text: 'XZ' }, { id: 'd', text: 'Y' }], correctId: 'b' },
        { type: 'debug_mcq', prompt: 'What is wrong with PRINT("hi")?', code: 'PRINT("hi")', options: [{ id: 'a', text: 'Python is case-sensitive; it must be print' }, { id: 'b', text: 'Nothing, it works fine' }, { id: 'c', text: 'Missing a semicolon' }, { id: 'd', text: 'Text needs single quotes only' }], correctId: 'a' },
        { type: 'reorder', prompt: 'Order these to print "1" then "2" then "3":', lines: ['print(1)', 'print(2)', 'print(3)'] },
        { type: 'write_code', prompt: 'Print exactly: Exam passed', starterCode: '', expectedOutput: 'Exam passed', solutionCode: 'print("Exam passed")' }
      ]
    }
  });
})(window);
