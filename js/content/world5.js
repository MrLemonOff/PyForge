(function (global) {
  'use strict';
  global.__PF_WORLDS__ = global.__PF_WORLDS__ || [];

  global.__PF_WORLDS__.push({
    id: 'w5', order: 5, title: 'Conditions', subtitle: 'Teach your code to make decisions',
    icon: 'split', color: '#2ecc8f',
    description: 'Branch your program\'s logic with if/elif/else, comparisons, and boolean operators.',
    lessons: [
      {
        id: 'w5-l1', worldId: 'w5', title: 'The if Statement', subtitle: 'Running code only sometimes',
        xpReward: 22, difficulty: 1, estMinutes: 5,
        stages: [
          {
            type: 'concept', title: 'Doing things conditionally',
            body: [
              'An <code>if</code> statement runs a block of code only when a condition is <code>True</code>.',
              'Python uses <strong>indentation</strong> (4 spaces, by convention) to mark which lines belong inside the if-block — this is not optional style, it\'s required syntax.',
              'The condition is followed by a colon <code>:</code>, and every line you want inside the block must be indented one level further than the <code>if</code>.'
            ],
            code: 'age = 20\nif age >= 18:\n    print("You can vote")'
          },
          {
            type: 'example', title: 'When the condition is false',
            body: ['If the condition evaluates to False, the indented block is simply skipped — execution jumps to whatever comes after it.'],
            code: 'age = 15\nif age >= 18:\n    print("You can vote")\nprint("Program finished")',
            output: 'Program finished'
          },
          {
            type: 'mcq', title: 'Quick check',
            prompt: 'What marks the start of the code that belongs inside an if-block?',
            options: [{ id: 'a', text: 'A semicolon ;' }, { id: 'b', text: 'A colon : followed by indentation' }, { id: 'c', text: 'Curly braces { }' }, { id: 'd', text: 'The word "then"' }],
            correctId: 'b',
            explainCorrect: 'Python uses a colon plus consistent indentation to define blocks — no braces needed.'
          },
          {
            type: 'write_code', title: 'Your first if',
            prompt: 'Create <code>temperature = 35</code>. If it\'s greater than 30, print <code>"It\'s hot"</code>.',
            starterCode: 'temperature = 35\n',
            expectedOutput: "It's hot",
            solutionCode: 'temperature = 35\nif temperature > 30:\n    print("It\'s hot")',
            hints: ['if temperature > 30: then an indented print() on the next line.']
          }
        ]
      },
      {
        id: 'w5-l2', worldId: 'w5', title: 'if / elif / else', subtitle: 'Handling every case',
        xpReward: 24, difficulty: 1, estMinutes: 5,
        stages: [
          {
            type: 'concept', title: 'More than two paths',
            body: [
              '<code>elif</code> (short for "else if") lets you check additional conditions if the first one was False. You can chain as many as you need.',
              '<code>else</code> catches everything that didn\'t match any condition above it — it has no condition of its own.',
              'Python checks conditions top to bottom and runs the <em>first</em> one that\'s True, then skips the rest entirely.'
            ],
            code: 'score = 72\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelif score >= 70:\n    print("C")\nelse:\n    print("F")'
          },
          {
            type: 'example', title: 'Only one branch runs',
            body: ['Even though 72 is also >= 0, only the first matching branch (C) executes — the rest are skipped.'],
            code: 'temp = 15\nif temp > 30:\n    print("Hot")\nelif temp > 10:\n    print("Mild")\nelse:\n    print("Cold")',
            output: 'Mild'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'x = 5\nif x > 10:\n    print("big")\nelif x > 3:\n    print("medium")\nelse:\n    print("small")',
            options: [{ id: 'a', text: 'big' }, { id: 'b', text: 'medium' }, { id: 'c', text: 'small' }, { id: 'd', text: 'nothing prints' }],
            correctId: 'b',
            explainCorrect: 'x is 5: not > 10, but it is > 3, so the elif branch runs.'
          },
          {
            type: 'reorder', title: 'Order the structure',
            prompt: 'Arrange these lines into a valid if/elif/else chain (indentation is already correct on each line).',
            lines: ['if grade == "A":', '    print("Excellent")', 'elif grade == "B":', '    print("Good")', 'else:', '    print("Keep trying")']
          },
          {
            type: 'write_code', title: 'Grade checker',
            prompt: 'Given <code>score = 85</code>: print <code>"A"</code> if score >= 90, else print <code>"B"</code> if score >= 80, else print <code>"C"</code>.',
            starterCode: 'score = 85\n',
            expectedOutput: 'B',
            solutionCode: 'score = 85\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("C")',
            hints: ['Use if / elif / else in that order.']
          }
        ]
      },
      {
        id: 'w5-l3', worldId: 'w5', title: 'Comparison & Logical Operators', subtitle: '==, !=, and, or, not',
        xpReward: 26, difficulty: 2, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'Asking true/false questions',
            body: [
              'Comparison operators: <code>==</code> equal to, <code>!=</code> not equal to, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>. Each returns <code>True</code> or <code>False</code>.',
              'Careful: <code>=</code> assigns a value, <code>==</code> compares two values. Mixing them up is one of the most common beginner bugs.',
              'Logical operators combine conditions: <code>and</code> (both must be True), <code>or</code> (at least one must be True), <code>not</code> (flips True/False).'
            ],
            code: 'age = 25\nhas_ticket = True\nif age >= 18 and has_ticket:\n    print("Entry allowed")'
          },
          {
            type: 'example', title: 'or and not',
            body: ['or only needs one side to be True. not simply flips the boolean.'],
            code: 'is_weekend = False\nis_holiday = True\nprint(is_weekend or is_holiday)\nprint(not is_weekend)',
            output: 'True\nTrue'
          },
          {
            type: 'debug_mcq', title: 'Spot the problem',
            prompt: 'Why does this if statement behave incorrectly (it always runs)?',
            code: 'password = "wrong"\nif password = "secret":\n    print("Access granted")',
            errorShown: 'SyntaxError: invalid syntax',
            options: [
              { id: 'a', text: 'It should use == to compare, not = which assigns' },
              { id: 'b', text: 'password needs to be a number' },
              { id: 'c', text: 'if statements can\'t use strings' },
              { id: 'd', text: 'The colon is in the wrong place' }
            ],
            correctId: 'a',
            explain: 'A single = is assignment. Comparing values requires the double equals ==.'
          },
          {
            type: 'fill_blank', title: 'Complete the code',
            prompt: 'Fill in the operator so this only grants access when age is 18 or older AND the user has an ID.',
            template: 'if age >= 18 {{b1}} has_id:\n    print("Access granted")',
            blanks: [{ id: 'b1', answer: 'and', options: ['and', 'or', 'not'] }]
          },
          {
            type: 'write_code', title: 'Login check',
            prompt: 'Given <code>username = "astra"</code> and <code>password = "forge123"</code>, print <code>"Welcome"</code> only if <strong>both</strong> username equals <code>"astra"</code> and password equals <code>"forge123"</code>.',
            starterCode: 'username = "astra"\npassword = "forge123"\n',
            expectedOutput: 'Welcome',
            solutionCode: 'username = "astra"\npassword = "forge123"\nif username == "astra" and password == "forge123":\n    print("Welcome")',
            hints: ['Use == to compare, and "and" to require both conditions.']
          }
        ]
      },
      {
        id: 'w5-l4', worldId: 'w5', title: 'Nested Conditions', subtitle: 'if statements inside if statements',
        xpReward: 26, difficulty: 2, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'Conditions within conditions',
            body: [
              'You can put an <code>if</code> statement inside another <code>if</code> block. The inner block only runs when the outer condition was already True.',
              'Each level of nesting adds one more indentation level (4 more spaces). Deep nesting can get hard to read — often combining conditions with <code>and</code> is cleaner, but nesting is essential when the inner check only makes sense after the outer one passes.'
            ],
            code: 'logged_in = True\nis_admin = True\nif logged_in:\n    if is_admin:\n        print("Welcome, admin")\n    else:\n        print("Welcome, user")\nelse:\n    print("Please log in")'
          },
          {
            type: 'example', title: 'Tracing nested logic',
            body: ['The outer check passes (logged_in is True), then the inner check fails (is_admin is False), landing on the inner else.'],
            code: 'logged_in = True\nis_admin = False\nif logged_in:\n    if is_admin:\n        print("Welcome, admin")\n    else:\n        print("Welcome, user")',
            output: 'Welcome, user'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'has_key = False\nif has_key:\n    if True:\n        print("Door opens")\nelse:\n    print("Locked out")',
            options: [{ id: 'a', text: 'Door opens' }, { id: 'b', text: 'Locked out' }, { id: 'c', text: 'Nothing prints' }, { id: 'd', text: 'Error' }],
            correctId: 'b',
            explainCorrect: 'has_key is False, so the outer if fails immediately and Python jumps straight to else — the inner if never runs.'
          },
          {
            type: 'write_code', title: 'Nested access check',
            prompt: 'Given <code>is_member = True</code> and <code>credits = 5</code>: if is_member, then check if credits > 0 — print <code>"Access granted"</code> if so, otherwise print <code>"No credits left"</code>. If not a member at all, print <code>"Members only"</code>.',
            starterCode: 'is_member = True\ncredits = 5\n',
            expectedOutput: 'Access granted',
            solutionCode: 'is_member = True\ncredits = 5\nif is_member:\n    if credits > 0:\n        print("Access granted")\n    else:\n        print("No credits left")\nelse:\n    print("Members only")',
            hints: ['Nest the credits check inside the is_member check.']
          }
        ]
      },
      {
        id: 'w5-l5', worldId: 'w5', title: 'Ternary Expressions', subtitle: 'if/else in a single line',
        xpReward: 24, difficulty: 2, estMinutes: 5,
        stages: [
          {
            type: 'concept', title: 'A compact shortcut',
            body: [
              'When you just need to pick one of two values, Python offers a one-line form: <code>value_if_true if condition else value_if_false</code>. This is called a <strong>ternary expression</strong> (or conditional expression).',
              'It\'s best for simple, short decisions — for anything more complex, a regular if/else block is more readable.'
            ],
            code: 'age = 20\nstatus = "adult" if age >= 18 else "minor"\nprint(status)'
          },
          {
            type: 'example', title: 'Ternary inside print',
            body: ['You can even use a ternary directly as an argument, without storing it in a variable first.'],
            code: 'score = 45\nprint("Pass" if score >= 50 else "Fail")',
            output: 'Fail'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'n = 7\nresult = "even" if n % 2 == 0 else "odd"\nprint(result)',
            options: [{ id: 'a', text: 'even' }, { id: 'b', text: 'odd' }, { id: 'c', text: '7' }, { id: 'd', text: 'True' }],
            correctId: 'b',
            explainCorrect: '7 % 2 is 1, not 0, so the condition is False and the else-value "odd" is used.'
          },
          {
            type: 'code_puzzle', title: 'Build the ternary',
            prompt: 'Arrange the pieces to build a ternary that stores "yes" if is_open is True, otherwise "no".',
            tokens: ['answer = ', '"yes" if is_open else "no"'],
            distractors: ['if is_open: answer = ', 'answer == ']
          },
          {
            type: 'write_code', title: 'One-line decision',
            prompt: 'Given <code>stock = 0</code>, use a ternary expression to set <code>label</code> to <code>"Out of stock"</code> if stock is 0, otherwise <code>"In stock"</code>. Print <code>label</code>.',
            starterCode: 'stock = 0\n',
            expectedOutput: 'Out of stock',
            solutionCode: 'stock = 0\nlabel = "Out of stock" if stock == 0 else "In stock"\nprint(label)',
            hints: ['label = "Out of stock" if stock == 0 else "In stock"']
          }
        ]
      }
    ],
    boss: {
      worldId: 'w5', title: 'The Branching Hydra', intro: 'Every wrong answer grows another head. Only clean, correct logic will end the fight.',
      xpReward: 80,
      questions: [
        { type: 'predict_output', prompt: 'What prints?', code: 'x = 4\nif x > 5:\n    print("big")\nelse:\n    print("small")', options: [{ id: 'a', text: 'big' }, { id: 'b', text: 'small' }, { id: 'c', text: 'Error' }, { id: 'd', text: 'nothing' }], correctId: 'b' },
        { type: 'mcq', prompt: 'Which operator checks equality without assigning?', options: [{ id: 'a', text: '=' }, { id: 'b', text: '==' }, { id: 'c', text: '===' }, { id: 'd', text: '!=' }], correctId: 'b' },
        { type: 'predict_output', prompt: 'What prints?', code: 'print(True and False)', options: [{ id: 'a', text: 'True' }, { id: 'b', text: 'False' }, { id: 'c', text: 'Error' }, { id: 'd', text: 'None' }], correctId: 'b' },
        { type: 'write_code', prompt: 'Given n = 10, print "even" if n % 2 == 0 else "odd" using a ternary', starterCode: 'n = 10\n', expectedOutput: 'even', solutionCode: 'n = 10\nprint("even" if n % 2 == 0 else "odd")' }
      ]
    },
    exam: {
      worldId: 'w5', title: 'World 5 Final Exam: Conditions', intro: 'Prove your logic is airtight across every branch.',
      passingPct: 70, xpReward: 120,
      questions: [
        { type: 'mcq', prompt: 'What keyword checks an additional condition after an if fails?', options: [{ id: 'a', text: 'elseif' }, { id: 'b', text: 'elif' }, { id: 'c', text: 'or if' }, { id: 'd', text: 'next' }], correctId: 'b' },
        { type: 'predict_output', prompt: 'What prints?', code: 'x = 12\nif x > 10 and x < 20:\n    print("in range")\nelse:\n    print("out of range")', options: [{ id: 'a', text: 'in range' }, { id: 'b', text: 'out of range' }, { id: 'c', text: 'Error' }, { id: 'd', text: 'nothing' }], correctId: 'a' },
        { type: 'debug_mcq', prompt: 'What is wrong here?', code: 'if x = 5:\n    print("five")', options: [{ id: 'a', text: 'Should use == instead of =' }, { id: 'b', text: 'x needs quotes' }, { id: 'c', text: 'Missing an elif' }, { id: 'd', text: 'Nothing is wrong' }], correctId: 'a' },
        { type: 'predict_output', prompt: 'What prints?', code: 'a = False\nb = True\nprint(a or b)', options: [{ id: 'a', text: 'True' }, { id: 'b', text: 'False' }, { id: 'c', text: 'None' }, { id: 'd', text: 'Error' }], correctId: 'a' },
        { type: 'mcq', prompt: 'What does a ternary expression let you do?', options: [{ id: 'a', text: 'Loop three times' }, { id: 'b', text: 'Write if/else in one line' }, { id: 'c', text: 'Define three functions' }, { id: 'd', text: 'Compare three values' }], correctId: 'b' },
        { type: 'write_code', prompt: 'Given temp = 40, print "extreme" if temp > 35 or temp < 0, else print "normal"', starterCode: 'temp = 40\n', expectedOutput: 'extreme', solutionCode: 'temp = 40\nif temp > 35 or temp < 0:\n    print("extreme")\nelse:\n    print("normal")' }
      ]
    }
  });
})(window);
