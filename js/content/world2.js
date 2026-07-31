(function (global) {
  'use strict';
  global.__PF_WORLDS__ = global.__PF_WORLDS__ || [];

  global.__PF_WORLDS__.push({
    id: 'w2', order: 2, title: 'Variables', subtitle: 'Give your data a name',
    icon: 'box', color: '#ffb020',
    description: 'Learn to store values in variables, understand Python\'s dynamic typing, and pick names that don\'t break your code.',
    lessons: [
      {
        id: 'w2-l1', worldId: 'w2', title: 'Creating Variables', subtitle: 'The = sign stores, it doesn\'t compare',
        xpReward: 20, difficulty: 1, estMinutes: 4,
        stages: [
          {
            type: 'concept', title: 'What is a variable?',
            body: [
              'A <strong>variable</strong> is a name that points to a value stored in memory. Create one with a single equals sign: <code>name = value</code>.',
              'Variable names can contain letters, numbers, and underscores, but can\'t start with a number and can\'t contain spaces. Python convention is <code>snake_case</code>: lowercase words separated by underscores, like <code>player_score</code>.',
              'Once assigned, you can use the variable name anywhere you\'d use the value itself.'
            ],
            code: 'player_name = "Astra"\nprint(player_name)'
          },
          {
            type: 'example', title: 'Reusing a variable',
            body: ['Because <code>score</code> holds 10, printing it prints 10 — and we can reassign it at any time to a brand-new value.'],
            code: 'score = 10\nprint(score)\nscore = 25\nprint(score)',
            output: '10\n25'
          },
          {
            type: 'mcq', title: 'Quick check',
            prompt: 'Which of these is a <strong>valid</strong> Python variable name?',
            options: [
              { id: 'a', text: '2nd_place' },
              { id: 'b', text: 'player score' },
              { id: 'c', text: 'player_score' },
              { id: 'd', text: 'player-score' }
            ],
            correctId: 'c',
            explainCorrect: 'Names can use letters, numbers, and underscores, but must not start with a digit, contain spaces, or use hyphens (hyphens look like subtraction to Python).'
          },
          {
            type: 'write_code', title: 'Store and show',
            prompt: 'Create a variable named <code>city</code> set to <code>"Cairo"</code>, then print it.',
            starterCode: '',
            expectedOutput: 'Cairo',
            solutionCode: 'city = "Cairo"\nprint(city)',
            hints: ['Assignment syntax: name = value', 'Then print(name) on the next line.']
          }
        ]
      },
      {
        id: 'w2-l2', worldId: 'w2', title: 'Dynamic Typing', subtitle: 'Python figures out the type for you',
        xpReward: 20, difficulty: 1, estMinutes: 4,
        stages: [
          {
            type: 'concept', title: 'Types happen automatically',
            body: [
              'Every value in Python has a <strong>type</strong>: whole numbers are <code>int</code>, decimals are <code>float</code>, text is <code>str</code>, and True/False values are <code>bool</code>.',
              'Unlike some languages, you never declare the type yourself — Python looks at the value and figures it out. This is called <strong>dynamic typing</strong>.',
              'You can check any value\'s type with the built-in <code>type()</code> function.'
            ],
            code: 'age = 16\nprint(type(age))'
          },
          {
            type: 'example', title: 'A variable can change type',
            body: ['Because Python re-checks the type on every assignment, the same variable name can hold an int and later hold a string.'],
            code: 'x = 5\nprint(type(x))\nx = "five"\nprint(type(x))',
            output: "<class 'int'>\n<class 'str'>"
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'is_ready = True\nprint(type(is_ready))',
            options: [
              { id: 'a', text: "<class 'bool'>" },
              { id: 'b', text: "<class 'str'>" },
              { id: 'c', text: 'True' },
              { id: 'd', text: "<class 'int'>" }
            ],
            correctId: 'a',
            explainCorrect: 'True and False are boolean values — their type is bool.'
          },
          {
            type: 'fill_blank', title: 'Complete the code',
            prompt: 'Fill in the blanks so this correctly prints the type of <code>price</code>.',
            template: 'price = 4.99\n{{b1}}(type({{b2}}))',
            blanks: [
              { id: 'b1', answer: 'print', options: ['print', 'type', 'show'] },
              { id: 'b2', answer: 'price', options: ['price', '"price"', 'Price'] }
            ]
          },
          {
            type: 'write_code', title: 'Type detective',
            prompt: 'Create a variable <code>pi</code> set to <code>3.14</code>, then print its type using <code>type()</code>.',
            starterCode: '',
            expectedOutput: "<class 'float'>",
            solutionCode: 'pi = 3.14\nprint(type(pi))',
            hints: ['A number written with a decimal point is a float.']
          }
        ]
      },
      {
        id: 'w2-l3', worldId: 'w2', title: 'Multiple Assignment', subtitle: 'Assign several variables at once',
        xpReward: 22, difficulty: 2, estMinutes: 5,
        stages: [
          {
            type: 'concept', title: 'One line, many variables',
            body: [
              'Python lets you assign multiple variables in a single line: <code>a, b, c = 1, 2, 3</code>. Each name on the left matches the value in the same position on the right.',
              'This also unlocks a classic trick: swapping two variables\' values without a temporary variable, using <code>a, b = b, a</code>.'
            ],
            code: 'x, y, z = 1, 2, 3\nprint(x, y, z)'
          },
          {
            type: 'example', title: 'The famous swap',
            body: ['Python evaluates the entire right-hand side first, then assigns — so this swap works perfectly in one line.'],
            code: 'a = "left"\nb = "right"\na, b = b, a\nprint(a, b)',
            output: 'right left'
          },
          {
            type: 'code_puzzle', title: 'Build the line',
            prompt: 'Arrange the pieces to assign 100 to <code>health</code> and 50 to <code>mana</code> on one line.',
            tokens: ['health, mana ', '= ', '100, 50'],
            distractors: ['health = mana ', '+ ']
          },
          {
            type: 'write_code', title: 'Assign three at once',
            prompt: 'In a single line, assign <code>10</code> to <code>a</code>, <code>20</code> to <code>b</code>, and <code>30</code> to <code>c</code>. Then print all three separated by spaces using <code>print(a, b, c)</code>.',
            starterCode: '',
            expectedOutput: '10 20 30',
            solutionCode: 'a, b, c = 10, 20, 30\nprint(a, b, c)',
            hints: ['a, b, c = 10, 20, 30 assigns all three in order.', 'print(a, b, c) automatically separates values with a space.']
          }
        ]
      },
      {
        id: 'w2-l4', worldId: 'w2', title: 'Constants & Naming', subtitle: 'Conventions that keep code readable',
        xpReward: 22, difficulty: 1, estMinutes: 4,
        stages: [
          {
            type: 'concept', title: 'Constants are a convention',
            body: [
              'Python has no true "unchangeable" variable, but by convention, values that should never change are written in <code>ALL_CAPS</code>, like <code>MAX_PLAYERS = 4</code>.',
              'This tells other programmers (and future you) "don\'t reassign this" — Python won\'t stop you, but good teams treat it as a hard rule.',
              'Good variable names describe <em>what</em> the value represents: prefer <code>seconds_remaining</code> over vague names like <code>x</code> or <code>temp</code>.'
            ],
            code: 'MAX_PLAYERS = 4\ngravity = 9.8'
          },
          {
            type: 'example', title: 'Readable vs. cryptic',
            body: ['Both lines do the same thing, but one is instantly understandable.'],
            code: 'seconds_in_minute = 60\ns = 60  # what does "s" mean here?',
            output: '(no output — this is about readability, not printed results)'
          },
          {
            type: 'match', title: 'Match the concept',
            prompt: 'Match each naming style to its description.',
            pairs: [
              { left: 'snake_case', right: 'Standard style for normal Python variable names' },
              { left: 'ALL_CAPS', right: 'Convention for values meant to stay constant' },
              { left: 'player-score', right: 'Invalid — hyphens are read as subtraction' },
              { left: '2cool', right: 'Invalid — names can\'t start with a digit' }
            ]
          },
          {
            type: 'debug_mcq', title: 'What breaks this?',
            prompt: 'This line crashes with a SyntaxError. Why?',
            code: 'max-speed = 120',
            errorShown: 'SyntaxError: cannot assign to expression',
            options: [
              { id: 'a', text: 'Python reads "max-speed" as "max minus speed", not a name' },
              { id: 'b', text: '120 is too large a number' },
              { id: 'c', text: 'Variables can\'t be assigned numbers' },
              { id: 'd', text: 'max is a reserved keyword' }
            ],
            correctId: 'a',
            explain: 'Hyphens are the subtraction operator. Use an underscore instead: max_speed.'
          },
          {
            type: 'write_code', title: 'Name it well',
            prompt: 'Create a constant named <code>MAX_HEALTH</code> equal to <code>100</code>, and a variable <code>current_health</code> equal to <code>73</code>. Print them both separated by a space.',
            starterCode: '',
            expectedOutput: '100 73',
            solutionCode: 'MAX_HEALTH = 100\ncurrent_health = 73\nprint(MAX_HEALTH, current_health)',
            hints: ['Constants are written in ALL_CAPS by convention.', 'print(a, b) separates values with a space automatically.']
          }
        ]
      }
    ],
    boss: {
      worldId: 'w2', title: 'The Nameless Wraith', intro: 'This wraith has no name — until you assign it one. Defeat it with clean variable logic.',
      xpReward: 65,
      questions: [
        { type: 'mcq', prompt: 'Which symbol assigns a value to a variable?', options: [{ id: 'a', text: '==' }, { id: 'b', text: '=' }, { id: 'c', text: '=>' }, { id: 'd', text: '::' }], correctId: 'b' },
        { type: 'predict_output', prompt: 'What prints?', code: 'x = 5\nx = x + 1\nprint(x)', options: [{ id: 'a', text: '5' }, { id: 'b', text: '6' }, { id: 'c', text: 'Error' }, { id: 'd', text: 'x + 1' }], correctId: 'b' },
        { type: 'debug_mcq', prompt: 'Why does 1st_place = "gold" fail?', code: '1st_place = "gold"', options: [{ id: 'a', text: 'Names cannot start with a digit' }, { id: 'b', text: 'Missing quotes' }, { id: 'c', text: 'Too many letters' }, { id: 'd', text: 'gold is a keyword' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Assign 5 to a and 10 to b in one line, then print a, b', starterCode: '', expectedOutput: '5 10', solutionCode: 'a, b = 5, 10\nprint(a, b)' }
      ]
    },
    exam: {
      worldId: 'w2', title: 'World 2 Final Exam: Variables', intro: 'Show you understand assignment, dynamic typing, and naming rules.',
      passingPct: 70, xpReward: 105,
      questions: [
        { type: 'mcq', prompt: 'What type is the value 3.5?', options: [{ id: 'a', text: 'int' }, { id: 'b', text: 'float' }, { id: 'c', text: 'str' }, { id: 'd', text: 'bool' }], correctId: 'b' },
        { type: 'mcq', prompt: 'Which naming convention is used for constants?', options: [{ id: 'a', text: 'camelCase' }, { id: 'b', text: 'snake_case' }, { id: 'c', text: 'ALL_CAPS' }, { id: 'd', text: 'PascalCase' }], correctId: 'c' },
        { type: 'predict_output', prompt: 'What prints?', code: 'a, b = 1, 2\na, b = b, a\nprint(a, b)', options: [{ id: 'a', text: '1 2' }, { id: 'b', text: '2 1' }, { id: 'c', text: 'Error' }, { id: 'd', text: 'a b' }], correctId: 'b' },
        { type: 'debug_mcq', prompt: 'What\'s wrong with player-name = "Zed"?', code: 'player-name = "Zed"', options: [{ id: 'a', text: 'Hyphens are read as subtraction' }, { id: 'b', text: 'Names cannot use capital letters' }, { id: 'c', text: 'Quotes are not allowed' }, { id: 'd', text: 'Nothing is wrong' }], correctId: 'a' },
        { type: 'match', prompt: 'Match value to type:', pairs: [{ left: '42', right: 'int' }, { left: '4.2', right: 'float' }, { left: '"42"', right: 'str' }, { left: 'True', right: 'bool' }] },
        { type: 'write_code', prompt: 'Create x = 8, then print type(x)', starterCode: '', expectedOutput: "<class 'int'>", solutionCode: 'x = 8\nprint(type(x))' }
      ]
    }
  });
})(window);
