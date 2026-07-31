(function (global) {
  'use strict';
  global.__PF_WORLDS__ = global.__PF_WORLDS__ || [];

  global.__PF_WORLDS__.push({
    id: 'w3', order: 3, title: 'Numbers', subtitle: 'Arithmetic, precision, and precedence',
    icon: 'hash', color: '#35d0ff',
    description: 'Master Python\'s number types and every arithmetic operator, then level up with the math module.',
    lessons: [
      {
        id: 'w3-l1', worldId: 'w3', title: 'Int vs Float', subtitle: 'Whole numbers and decimals',
        xpReward: 20, difficulty: 1, estMinutes: 4,
        stages: [
          {
            type: 'concept', title: 'Two flavors of number',
            body: [
              '<code>int</code> values are whole numbers with no decimal point: <code>7</code>, <code>-3</code>, <code>1000</code>.',
              '<code>float</code> values have a decimal point, even if it\'s <code>.0</code>: <code>3.14</code>, <code>-0.5</code>, <code>7.0</code>.',
              'Mixing an int and a float in an operation always produces a float — Python upgrades automatically so no precision is lost.'
            ],
            code: 'quantity = 3          # int\nprice = 2.50           # float\ntotal = quantity * price\nprint(total)'
          },
          {
            type: 'example', title: 'Division always floats',
            body: ['The <code>/</code> operator always returns a float in Python 3, even when the numbers divide evenly.'],
            code: 'print(10 / 2)\nprint(type(10 / 2))',
            output: "5.0\n<class 'float'>"
          },
          {
            type: 'mcq', title: 'Quick check',
            prompt: 'What is the type of the result of <code>7 / 1</code>?',
            options: [{ id: 'a', text: 'int' }, { id: 'b', text: 'float' }, { id: 'c', text: 'str' }, { id: 'd', text: 'It depends on the OS' }],
            correctId: 'b',
            explainCorrect: 'The single-slash division operator / always returns a float in Python 3, regardless of the inputs.'
          },
          {
            type: 'write_code', title: 'Mix it up',
            prompt: 'Create <code>apples = 4</code> and <code>price = 1.5</code>, then print <code>apples * price</code>.',
            starterCode: '',
            expectedOutput: '6.0',
            solutionCode: 'apples = 4\nprice = 1.5\nprint(apples * price)',
            hints: ['Multiplying an int by a float gives a float result.']
          }
        ]
      },
      {
        id: 'w3-l2', worldId: 'w3', title: 'Arithmetic Operators', subtitle: '+ - * / // % **',
        xpReward: 22, difficulty: 1, estMinutes: 5,
        stages: [
          {
            type: 'concept', title: 'The full toolkit',
            body: [
              '<code>+</code> add, <code>-</code> subtract, <code>*</code> multiply, <code>/</code> divide (always float).',
              '<code>//</code> is <strong>floor division</strong> — divides then rounds down to the nearest whole number: <code>7 // 2</code> is <code>3</code>.',
              '<code>%</code> is the <strong>modulo</strong> operator — it gives the remainder: <code>7 % 2</code> is <code>1</code>.',
              '<code>**</code> raises to a power: <code>2 ** 3</code> is <code>8</code>.'
            ],
            code: 'print(7 // 2)\nprint(7 % 2)\nprint(2 ** 3)'
          },
          {
            type: 'example', title: 'Modulo in action',
            body: ['Modulo is the classic way to check if a number is even or odd — an even number always has remainder 0 when divided by 2.'],
            code: 'print(10 % 2)\nprint(11 % 2)',
            output: '0\n1'
          },
          {
            type: 'fill_blank', title: 'Complete the code',
            prompt: 'Fill in the operator that computes the remainder of 17 divided by 5 (which is 2).',
            template: 'print(17 {{b1}} 5)',
            blanks: [{ id: 'b1', answer: '%', options: ['%', '//', '/'] }]
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'print(2 ** 4)',
            options: [{ id: 'a', text: '8' }, { id: 'b', text: '16' }, { id: 'c', text: '6' }, { id: 'd', text: '4' }],
            correctId: 'b',
            explainCorrect: '2 ** 4 means 2 to the power of 4: 2×2×2×2 = 16.'
          },
          {
            type: 'write_code', title: 'Floor division practice',
            prompt: 'Print the result of <code>29 // 4</code> (floor division).',
            starterCode: '',
            expectedOutput: '7',
            solutionCode: 'print(29 // 4)',
            hints: ['29 divided by 4 is 7.25 — floor division drops everything after the decimal point.']
          }
        ]
      },
      {
        id: 'w3-l3', worldId: 'w3', title: 'Precedence & Augmented Assignment', subtitle: 'Order of operations, and shortcuts',
        xpReward: 24, difficulty: 2, estMinutes: 5,
        stages: [
          {
            type: 'concept', title: 'PEMDAS still applies',
            body: [
              'Python follows standard math order of operations: parentheses first, then exponents, then multiplication/division, then addition/subtraction.',
              'When in doubt, add parentheses — they make your intent unmistakable, even when they\'re not strictly required.',
              '<strong>Augmented assignment</strong> operators combine an operation with assignment: <code>x += 1</code> means <code>x = x + 1</code>. The same shortcut exists for <code>-=</code>, <code>*=</code>, <code>/=</code>, and more.'
            ],
            code: 'result = 2 + 3 * 4      # 14, not 20\nscore = 10\nscore += 5              # same as score = score + 5\nprint(result, score)'
          },
          {
            type: 'example', title: 'Parentheses change everything',
            body: ['Without parentheses, multiplication happens before addition. With parentheses, you force addition first.'],
            code: 'print(2 + 3 * 4)\nprint((2 + 3) * 4)',
            output: '14\n20'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'coins = 100\ncoins -= 30\ncoins *= 2\nprint(coins)',
            options: [{ id: 'a', text: '140' }, { id: 'b', text: '70' }, { id: 'c', text: '130' }, { id: 'd', text: '35' }],
            correctId: 'a',
            explainCorrect: '100 - 30 = 70, then 70 * 2 = 140.'
          },
          {
            type: 'code_puzzle', title: 'Build the line',
            prompt: 'Arrange the pieces to double the variable <code>xp</code> using augmented assignment.',
            tokens: ['xp ', '*= ', '2'],
            distractors: ['xp = xp ', '** ']
          },
          {
            type: 'write_code', title: 'Shortcut practice',
            prompt: 'Start with <code>health = 50</code>. Use augmented assignment to subtract 12, then print <code>health</code>.',
            starterCode: 'health = 50\n',
            expectedOutput: '38',
            solutionCode: 'health = 50\nhealth -= 12\nprint(health)',
            hints: ['health -= 12 is shorthand for health = health - 12.']
          }
        ]
      },
      {
        id: 'w3-l4', worldId: 'w3', title: 'Type Conversion', subtitle: 'int(), float(), str()',
        xpReward: 22, difficulty: 2, estMinutes: 5,
        stages: [
          {
            type: 'concept', title: 'Converting between types',
            body: [
              'You can convert values between types using <code>int()</code>, <code>float()</code>, and <code>str()</code>.',
              'This matters most with <code>input()</code>, which always returns text (<code>str</code>) — even if the user types a number, you must convert it before doing math with it.',
              'Converting text that isn\'t a valid number (like <code>int("hello")</code>) raises a <code>ValueError</code>.'
            ],
            code: 'age_text = "16"\nage_number = int(age_text)\nprint(age_number + 4)'
          },
          {
            type: 'example', title: 'Why conversion matters',
            body: ['Without converting, + on two strings joins them together as text instead of adding numbers — that\'s almost never what you want for user input.'],
            code: 'a = "5"\nb = "3"\nprint(a + b)        # string joining\nprint(int(a) + int(b))  # actual addition',
            output: '53\n8'
          },
          {
            type: 'debug_mcq', title: 'Spot the problem',
            prompt: 'This code should add 10 to a user\'s typed number but crashes. Why?',
            code: 'user_input = "7"\nresult = user_input + 10',
            errorShown: 'TypeError: can only concatenate str (not "int") to str',
            options: [
              { id: 'a', text: 'user_input is a string; it must be converted with int() before adding a number' },
              { id: 'b', text: '10 needs quotes around it' },
              { id: 'c', text: 'Python can\'t add numbers larger than 9' },
              { id: 'd', text: 'result is a reserved word' }
            ],
            correctId: 'a',
            explain: 'You can\'t mix a str and an int with +. Wrap user_input in int(...) first.'
          },
          {
            type: 'write_code', title: 'Convert and add',
            prompt: 'Given <code>a = "12"</code> and <code>b = "8"</code> (both strings), print their sum as a number (should print <code>20</code>, not <code>"128"</code>).',
            starterCode: 'a = "12"\nb = "8"\n',
            expectedOutput: '20',
            solutionCode: 'a = "12"\nb = "8"\nprint(int(a) + int(b))',
            hints: ['Wrap each variable in int(...) before adding.']
          }
        ]
      },
      {
        id: 'w3-l5', worldId: 'w3', title: 'The math Module', subtitle: 'Rounding, square roots, and constants',
        xpReward: 24, difficulty: 2, estMinutes: 5,
        stages: [
          {
            type: 'concept', title: 'Beyond basic arithmetic',
            body: [
              'The built-in <code>round()</code> function rounds a number to the nearest whole number (or a given number of decimal places with a second argument).',
              'Python\'s standard library ships a <code>math</code> module with more advanced tools: <code>math.sqrt()</code> for square roots, <code>math.floor()</code>/<code>math.ceil()</code> to round down/up, and constants like <code>math.pi</code>.',
              'To use it, you first write <code>import math</code> at the top of your file — we\'ll cover imports properly in World 9.'
            ],
            code: 'import math\nprint(round(3.7))\nprint(math.sqrt(16))\nprint(math.pi)'
          },
          {
            type: 'example', title: 'Rounding to decimal places',
            body: ['round() accepts an optional second argument: how many decimal places to keep.'],
            code: 'price = 19.9876\nprint(round(price))\nprint(round(price, 2))',
            output: '20\n19.99'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'import math\nprint(math.floor(4.9))\nprint(math.ceil(4.1))',
            options: [{ id: 'a', text: '4\\n4' }, { id: 'b', text: '4\\n5' }, { id: 'c', text: '5\\n4' }, { id: 'd', text: '5\\n5' }],
            correctId: 'b',
            explainCorrect: 'floor() always rounds down (4.9 → 4) and ceil() always rounds up (4.1 → 5).'
          },
          {
            type: 'write_code', title: 'Square root challenge',
            prompt: 'Import <code>math</code>, then print the square root of <code>81</code> using <code>math.sqrt()</code>.',
            starterCode: '',
            expectedOutput: '9.0',
            solutionCode: 'import math\nprint(math.sqrt(81))',
            hints: ['math.sqrt(81) returns a float: 9.0.']
          }
        ]
      }
    ],
    boss: {
      worldId: 'w3', title: 'The Precision Golem', intro: 'This golem is made of miscounted digits. Only exact arithmetic will crack its shell.',
      xpReward: 70,
      questions: [
        { type: 'predict_output', prompt: 'What prints?', code: 'print(9 // 2)', options: [{ id: 'a', text: '4' }, { id: 'b', text: '4.5' }, { id: 'c', text: '5' }, { id: 'd', text: '4.0' }], correctId: 'a' },
        { type: 'predict_output', prompt: 'What prints?', code: 'print(10 % 3)', options: [{ id: 'a', text: '3' }, { id: 'b', text: '1' }, { id: 'c', text: '0' }, { id: 'd', text: '3.33' }], correctId: 'b' },
        { type: 'mcq', prompt: 'Which converts the string "9" into the number 9?', options: [{ id: 'a', text: 'str("9")' }, { id: 'b', text: 'int("9")' }, { id: 'c', text: 'num("9")' }, { id: 'd', text: 'float(9)' }], correctId: 'b' },
        { type: 'write_code', prompt: 'Print 3 to the power of 3', starterCode: '', expectedOutput: '27', solutionCode: 'print(3 ** 3)' }
      ]
    },
    exam: {
      worldId: 'w3', title: 'World 3 Final Exam: Numbers', intro: 'Prove your command of arithmetic, precedence, and conversion.',
      passingPct: 70, xpReward: 110,
      questions: [
        { type: 'mcq', prompt: 'What does 10 / 4 return in Python 3?', options: [{ id: 'a', text: '2' }, { id: 'b', text: '2.5' }, { id: 'c', text: '2.0' }, { id: 'd', text: 'Error' }], correctId: 'b' },
        { type: 'predict_output', prompt: 'What prints?', code: 'print(2 + 3 * 2)', options: [{ id: 'a', text: '10' }, { id: 'b', text: '8' }, { id: 'c', text: '25' }, { id: 'd', text: '7' }], correctId: 'b' },
        { type: 'predict_output', prompt: 'What prints?', code: 'x = 5\nx += 3\nx *= 2\nprint(x)', options: [{ id: 'a', text: '16' }, { id: 'b', text: '13' }, { id: 'c', text: '10' }, { id: 'd', text: '11' }], correctId: 'a' },
        { type: 'debug_mcq', prompt: 'Why does "5" + 5 fail?', code: 'print("5" + 5)', options: [{ id: 'a', text: 'Cannot add a str and an int directly' }, { id: 'b', text: '5 needs to be in quotes too' }, { id: 'c', text: 'print cannot take two arguments' }, { id: 'd', text: 'Nothing is wrong' }], correctId: 'a' },
        { type: 'mcq', prompt: 'Which function rounds a number down to the nearest whole number?', options: [{ id: 'a', text: 'math.ceil()' }, { id: 'b', text: 'math.floor()' }, { id: 'c', text: 'round()' }, { id: 'd', text: 'int() only' }], correctId: 'b' },
        { type: 'write_code', prompt: 'Print round(7.456, 2)', starterCode: '', expectedOutput: '7.46', solutionCode: 'print(round(7.456, 2))' }
      ]
    }
  });
})(window);
