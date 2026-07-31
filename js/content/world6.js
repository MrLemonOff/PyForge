(function (global) {
  'use strict';
  global.__PF_WORLDS__ = global.__PF_WORLDS__ || [];

  global.__PF_WORLDS__.push({
    id: 'w6', order: 6, title: 'Loops', subtitle: 'Repeat without repeating yourself',
    icon: 'repeat', color: '#ff3d7f',
    description: 'Automate repetition with while and for loops, control flow with break/continue, and combine loops for real patterns.',
    lessons: [
      {
        id: 'w6-l1', worldId: 'w6', title: 'while Loops', subtitle: 'Repeat while a condition holds',
        xpReward: 24, difficulty: 2, estMinutes: 5,
        stages: [
          {
            type: 'concept', title: 'Repeating until something changes',
            body: [
              'A <code>while</code> loop keeps running its indented block as long as its condition stays <code>True</code>.',
              'You must change something inside the loop that eventually makes the condition False — otherwise you get an <strong>infinite loop</strong> that never stops.',
              'while loops are ideal when you don\'t know in advance exactly how many times you\'ll repeat.'
            ],
            code: 'count = 0\nwhile count < 3:\n    print(count)\n    count += 1'
          },
          {
            type: 'example', title: 'Tracing a while loop',
            body: ['count starts at 0. Each pass prints it, then increments it, until count reaches 3 and the condition becomes False.'],
            code: 'count = 0\nwhile count < 3:\n    print(count)\n    count += 1\nprint("done")',
            output: '0\n1\n2\ndone'
          },
          {
            type: 'debug_mcq', title: 'Spot the danger',
            prompt: 'This code would run forever if executed. What\'s missing?',
            code: 'count = 0\nwhile count < 5:\n    print(count)',
            errorShown: '(no error — but it never stops)',
            options: [
              { id: 'a', text: 'count is never updated inside the loop, so the condition never becomes False' },
              { id: 'b', text: 'while loops need an else clause' },
              { id: 'c', text: 'print() can\'t be used inside a while loop' },
              { id: 'd', text: 'count should start at 5' }
            ],
            correctId: 'a',
            explain: 'Without count += 1 inside the loop, count stays 0 forever and the condition count < 5 is always True.'
          },
          {
            type: 'write_code', title: 'Countdown',
            prompt: 'Print the numbers 3, 2, 1 (each on its own line) using a while loop, counting down from 3.',
            starterCode: 'n = 3\n',
            expectedOutput: '3\n2\n1',
            solutionCode: 'n = 3\nwhile n >= 1:\n    print(n)\n    n -= 1',
            hints: ['Loop while n >= 1, and decrease n by 1 each time.']
          }
        ]
      },
      {
        id: 'w6-l2', worldId: 'w6', title: 'for Loops & range()', subtitle: 'Repeat a known number of times',
        xpReward: 26, difficulty: 2, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'Looping over a sequence',
            body: [
              'A <code>for</code> loop repeats once for each item in a sequence: <code>for item in something:</code>.',
              '<code>range(n)</code> generates numbers from 0 up to (not including) n — perfect for "repeat exactly n times". <code>range(start, stop)</code> and <code>range(start, stop, step)</code> give you more control.',
              'for loops are the go-to choice when you know how many repetitions you need, or you\'re iterating over a collection.'
            ],
            code: 'for i in range(5):\n    print(i)'
          },
          {
            type: 'example', title: 'range with start, stop, step',
            body: ['range(2, 10, 2) starts at 2, stops before 10, and steps by 2 each time.'],
            code: 'for i in range(2, 10, 2):\n    print(i)',
            output: '2\n4\n6\n8'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'for i in range(1, 4):\n    print(i * 2)',
            options: [{ id: 'a', text: '2\\n4\\n6' }, { id: 'b', text: '1\\n2\\n3' }, { id: 'c', text: '2\\n4\\n6\\n8' }, { id: 'd', text: '0\\n2\\n4' }],
            correctId: 'a',
            explainCorrect: 'range(1, 4) gives 1, 2, 3. Doubled: 2, 4, 6.'
          },
          {
            type: 'fill_blank', title: 'Complete the code',
            prompt: 'Fill in range() so this loop prints 0 through 4 (five numbers).',
            template: 'for i in {{b1}}:\n    print(i)',
            blanks: [{ id: 'b1', answer: 'range(5)', options: ['range(5)', 'range(1, 5)', 'range(0, 4)'] }]
          },
          {
            type: 'write_code', title: 'Sum with a loop',
            prompt: 'Using a for loop and range(), add the numbers 1 through 5 into a variable <code>total</code> and print it (expected: <code>15</code>).',
            starterCode: 'total = 0\n',
            expectedOutput: '15',
            solutionCode: 'total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)',
            hints: ['range(1, 6) gives 1, 2, 3, 4, 5.', 'Add each i to total inside the loop, then print after the loop ends.']
          }
        ]
      },
      {
        id: 'w6-l3', worldId: 'w6', title: 'break & continue', subtitle: 'Taking control mid-loop',
        xpReward: 26, difficulty: 2, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'Escaping and skipping',
            body: [
              '<code>break</code> immediately exits the loop entirely — nothing after it in the loop runs again.',
              '<code>continue</code> skips the rest of the current pass and jumps straight to the next one — the loop keeps going.',
              'Both work inside while and for loops, and are usually paired with an if statement.'
            ],
            code: 'for i in range(10):\n    if i == 3:\n        break\n    print(i)'
          },
          {
            type: 'example', title: 'continue skips, break stops',
            body: ['continue skips printing odd numbers but keeps looping; the loop finishes all 5 numbers normally.'],
            code: 'for i in range(5):\n    if i % 2 != 0:\n        continue\n    print(i)',
            output: '0\n2\n4'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'for i in range(5):\n    if i == 2:\n        break\n    print(i)',
            options: [{ id: 'a', text: '0\\n1' }, { id: 'b', text: '0\\n1\\n2' }, { id: 'c', text: '0\\n1\\n2\\n3\\n4' }, { id: 'd', text: '2' }],
            correctId: 'a',
            explainCorrect: 'break stops the loop the moment i == 2, before that iteration\'s print() runs — so only 0 and 1 were printed.'
          },
          {
            type: 'match', title: 'Match keyword to behavior',
            pairs: [
              { left: 'break', right: 'Exits the loop completely' },
              { left: 'continue', right: 'Skips to the next iteration' },
              { left: 'range(5)', right: 'Produces 0, 1, 2, 3, 4' },
              { left: 'while True:', right: 'Loops forever unless stopped with break' }
            ]
          },
          {
            type: 'write_code', title: 'First match wins',
            prompt: 'Loop through <code>range(10)</code>. Print the first number that\'s divisible by 4, then stop the loop immediately with break (expected output: just <code>4</code>).',
            starterCode: '',
            expectedOutput: '4',
            solutionCode: 'for i in range(10):\n    if i != 0 and i % 4 == 0:\n        print(i)\n        break',
            hints: ['Check i % 4 == 0, but skip i == 0.', 'Use break right after printing to stop immediately.']
          }
        ]
      },
      {
        id: 'w6-l4', worldId: 'w6', title: 'Nested Loops', subtitle: 'Loops inside loops',
        xpReward: 28, difficulty: 3, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'A loop for every pass of another loop',
            body: [
              'Just like conditions, loops can nest. For every single pass of the outer loop, the <em>entire</em> inner loop runs from start to finish.',
              'Nested loops are the classic tool for grids, tables, and patterns — anything with rows and columns.',
              'Watch your indentation carefully: the inner loop\'s body must be indented one level deeper than the inner <code>for</code>/<code>while</code> line itself.'
            ],
            code: 'for row in range(3):\n    for col in range(2):\n        print(f"({row},{col})")'
          },
          {
            type: 'example', title: 'Building a simple grid',
            body: ['The outer loop runs 3 times; for each of those, the inner loop runs 3 times — 9 total prints.'],
            code: 'for row in range(3):\n    line = ""\n    for col in range(3):\n        line += "*"\n    print(line)',
            output: '***\n***\n***'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'How many times does "hit" print in total?',
            code: 'for i in range(2):\n    for j in range(3):\n        print("hit")',
            options: [{ id: 'a', text: '2' }, { id: 'b', text: '3' }, { id: 'c', text: '5' }, { id: 'd', text: '6' }],
            correctId: 'd',
            explainCorrect: 'The outer loop runs 2 times; each time, the inner loop runs 3 times: 2 × 3 = 6.'
          },
          {
            type: 'write_code', title: 'Multiplication row',
            prompt: 'Use a nested loop to print every product of two numbers from 1 to 2 (i and j both ranging 1 to 2 inclusive), formatted as <code>i*j=result</code>, one per line, in order i=1 then i=2. Expected output:<br><code>1*1=1</code><br><code>1*2=2</code><br><code>2*1=2</code><br><code>2*2=4</code>',
            starterCode: '',
            expectedOutput: '1*1=1\n1*2=2\n2*1=2\n2*2=4',
            solutionCode: 'for i in range(1, 3):\n    for j in range(1, 3):\n        print(f"{i}*{j}={i * j}")',
            hints: ['Outer loop: for i in range(1, 3). Inner loop: for j in range(1, 3).', 'Use an f-string to format each line.']
          }
        ]
      },
      {
        id: 'w6-l5', worldId: 'w6', title: 'Loop Patterns Practice', subtitle: 'Counting, searching, accumulating',
        xpReward: 28, difficulty: 3, estMinutes: 7,
        stages: [
          {
            type: 'concept', title: 'Loops solve recurring problems',
            body: [
              'Three patterns you\'ll reuse constantly: <strong>counting</strong> matches (increment a counter inside an if), <strong>accumulating</strong> a total (add to a running sum), and <strong>searching</strong> for the first match (break once found).',
              'Recognizing these shapes makes writing new loops much faster — you\'re usually combining a small number of familiar building blocks.'
            ],
            code: 'numbers = [3, 7, 2, 9, 4]\ncount = 0\nfor n in numbers:\n    if n > 4:\n        count += 1\nprint(count)'
          },
          {
            type: 'example', title: 'Accumulating a total',
            body: ['This pattern — start at 0, then add inside the loop — is how you\'ll compute sums, totals, and running scores.'],
            code: 'prices = [10, 25, 5]\ntotal = 0\nfor p in prices:\n    total += p\nprint(total)',
            output: '40'
          },
          {
            type: 'code_puzzle', title: 'Build the counting loop',
            prompt: 'Arrange the pieces to count how many numbers in range(10) are even.',
            tokens: ['for n in range(10):\n    if n % 2 == 0:\n        ', 'count += 1'],
            distractors: ['        count = 1', 'if n % 2 == 1:\n        ']
          },
          {
            type: 'write_code', title: 'Final loop challenge',
            prompt: 'Using a for loop over <code>range(1, 21)</code>, count how many numbers are divisible by 3, and print the count (expected: <code>6</code>).',
            starterCode: 'count = 0\n',
            expectedOutput: '6',
            solutionCode: 'count = 0\nfor i in range(1, 21):\n    if i % 3 == 0:\n        count += 1\nprint(count)',
            hints: ['range(1, 21) covers 1 through 20.', 'Use i % 3 == 0 to check divisibility.']
          }
        ]
      }
    ],
    boss: {
      worldId: 'w6', title: 'The Infinite Loop Beast', intro: 'This beast feeds on runaway loops. Show it clean, terminating logic.',
      xpReward: 85,
      questions: [
        { type: 'predict_output', prompt: 'What prints?', code: 'for i in range(3):\n    print(i)', options: [{ id: 'a', text: '1\\n2\\n3' }, { id: 'b', text: '0\\n1\\n2' }, { id: 'c', text: '0\\n1\\n2\\n3' }, { id: 'd', text: '3' }], correctId: 'b' },
        { type: 'mcq', prompt: 'Which keyword exits a loop completely?', options: [{ id: 'a', text: 'continue' }, { id: 'b', text: 'break' }, { id: 'c', text: 'stop' }, { id: 'd', text: 'exit' }], correctId: 'b' },
        { type: 'predict_output', prompt: 'How many times does the inner print run?', code: 'for i in range(2):\n    for j in range(2):\n        print("x")', options: [{ id: 'a', text: '2' }, { id: 'b', text: '4' }, { id: 'c', text: '8' }, { id: 'd', text: '0' }], correctId: 'b' },
        { type: 'write_code', prompt: 'Print numbers 0 to 4 using a for loop and range()', starterCode: '', expectedOutput: '0\n1\n2\n3\n4', solutionCode: 'for i in range(5):\n    print(i)' }
      ]
    },
    exam: {
      worldId: 'w6', title: 'World 6 Final Exam: Loops', intro: 'Show mastery of while, for, break/continue, and nesting.',
      passingPct: 70, xpReward: 125,
      questions: [
        { type: 'mcq', prompt: 'Which loop type is best when you know exactly how many repetitions you need?', options: [{ id: 'a', text: 'while' }, { id: 'b', text: 'for' }, { id: 'c', text: 'Both are identical' }, { id: 'd', text: 'Neither' }], correctId: 'b' },
        { type: 'predict_output', prompt: 'What prints?', code: 'i = 0\nwhile i < 3:\n    print(i)\n    i += 1', options: [{ id: 'a', text: '0\\n1\\n2' }, { id: 'b', text: '1\\n2\\n3' }, { id: 'c', text: '0\\n1\\n2\\n3' }, { id: 'd', text: 'Infinite loop' }], correctId: 'a' },
        { type: 'predict_output', prompt: 'What prints?', code: 'for i in range(5):\n    if i == 3:\n        continue\n    print(i)', options: [{ id: 'a', text: '0\\n1\\n2\\n3\\n4' }, { id: 'b', text: '0\\n1\\n2\\n4' }, { id: 'c', text: '0\\n1\\n2' }, { id: 'd', text: '3' }], correctId: 'b' },
        { type: 'debug_mcq', prompt: 'Why does this loop never end?', code: 'i = 0\nwhile i < 5:\n    print(i)', options: [{ id: 'a', text: 'i is never incremented inside the loop' }, { id: 'b', text: 'while loops always run forever' }, { id: 'c', text: 'print() breaks while loops' }, { id: 'd', text: 'i should start at 5' }], correctId: 'a' },
        { type: 'mcq', prompt: 'What does range(2, 8, 2) produce?', options: [{ id: 'a', text: '2, 4, 6' }, { id: 'b', text: '2, 3, 4, 5, 6, 7' }, { id: 'c', text: '2, 4, 6, 8' }, { id: 'd', text: '0, 2, 4, 6' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Print the squares of 1, 2, 3 (i.e. 1, 4, 9) using a for loop', starterCode: '', expectedOutput: '1\n4\n9', solutionCode: 'for i in range(1, 4):\n    print(i ** 2)' }
      ]
    }
  });
})(window);
