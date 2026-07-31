(function (global) {
  'use strict';
  global.__PF_WORLDS__ = global.__PF_WORLDS__ || [];

  global.__PF_WORLDS__.push({
    id: 'w8', order: 8, title: 'Collections', subtitle: 'Lists, tuples, sets & dictionaries',
    icon: 'layers', color: '#ffa64d',
    description: 'Store and organize groups of data with Python\'s four core collection types, then compress loops into comprehensions.',
    lessons: [
      {
        id: 'w8-l1', worldId: 'w8', title: 'Lists', subtitle: 'Ordered, changeable collections',
        xpReward: 24, difficulty: 2, estMinutes: 5,
        stages: [
          {
            type: 'concept', title: 'Storing many values in one variable',
            body: [
              'A <strong>list</strong> holds an ordered collection of values in square brackets: <code>[1, 2, 3]</code>. Items can be any type, even mixed.',
              'Access items by index, exactly like strings: <code>my_list[0]</code> is the first item.',
              'Lists are <strong>mutable</strong> — you can change, add, or remove items after creating them, unlike strings.'
            ],
            code: 'fruits = ["apple", "banana", "cherry"]\nprint(fruits[0])\nprint(len(fruits))'
          },
          {
            type: 'example', title: 'Changing a list',
            body: ['Unlike strings, you can reassign an individual item directly by index.'],
            code: 'scores = [10, 20, 30]\nscores[1] = 99\nprint(scores)',
            output: '[10, 99, 30]'
          },
          {
            type: 'mcq', title: 'Quick check',
            prompt: 'What does <code>["a", "b", "c"][1]</code> return?',
            options: [{ id: 'a', text: '"a"' }, { id: 'b', text: '"b"' }, { id: 'c', text: '"c"' }, { id: 'd', text: '1' }],
            correctId: 'b',
            explainCorrect: 'Indexing starts at 0, so index 1 is the second item, "b".'
          },
          {
            type: 'write_code', title: 'Build a list',
            prompt: 'Create a list <code>colors</code> with <code>"red"</code>, <code>"green"</code>, <code>"blue"</code>, then print the whole list.',
            starterCode: '',
            expectedOutput: "['red', 'green', 'blue']",
            solutionCode: 'colors = ["red", "green", "blue"]\nprint(colors)',
            hints: ['Wrap the items in square brackets, separated by commas.']
          }
        ]
      },
      {
        id: 'w8-l2', worldId: 'w8', title: 'List Methods & Slicing', subtitle: 'append, remove, sort, and more',
        xpReward: 26, difficulty: 2, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'The everyday list toolkit',
            body: [
              '<code>.append(x)</code> adds an item to the end. <code>.remove(x)</code> deletes the first matching item. <code>.pop()</code> removes and returns the last item (or one at a given index).',
              '<code>.sort()</code> sorts the list in place; <code>sorted(my_list)</code> returns a new sorted list without changing the original.',
              'Lists support slicing just like strings: <code>my_list[1:3]</code> grabs items from index 1 up to (not including) 3.'
            ],
            code: 'tasks = ["wash", "cook"]\ntasks.append("clean")\nprint(tasks)\ntasks.remove("wash")\nprint(tasks)'
          },
          {
            type: 'example', title: 'Sorting a list',
            body: ['sort() rearranges the list itself and returns None — don\'t try to print its return value directly.'],
            code: 'nums = [4, 1, 3, 2]\nnums.sort()\nprint(nums)',
            output: '[1, 2, 3, 4]'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'items = [10, 20, 30, 40]\nprint(items[1:3])',
            options: [{ id: 'a', text: '[10, 20]' }, { id: 'b', text: '[20, 30]' }, { id: 'c', text: '[20, 30, 40]' }, { id: 'd', text: '[30]' }],
            correctId: 'b',
            explainCorrect: 'Slicing [1:3] grabs indexes 1 and 2 (20 and 30), stopping before index 3.'
          },
          {
            type: 'fill_blank', title: 'Complete the code',
            prompt: 'Fill in the method that adds "sword" to the end of the inventory list.',
            template: 'inventory = ["shield"]\ninventory.{{b1}}("sword")\nprint(inventory)',
            blanks: [{ id: 'b1', answer: 'append', options: ['append', 'add', 'insert'] }]
          },
          {
            type: 'write_code', title: 'Modify a list',
            prompt: 'Start with <code>nums = [3, 1, 2]</code>. Sort it, then print it.',
            starterCode: 'nums = [3, 1, 2]\n',
            expectedOutput: '[1, 2, 3]',
            solutionCode: 'nums = [3, 1, 2]\nnums.sort()\nprint(nums)',
            hints: ['nums.sort() sorts the list in place.']
          }
        ]
      },
      {
        id: 'w8-l3', worldId: 'w8', title: 'Tuples', subtitle: 'Ordered, but locked',
        xpReward: 22, difficulty: 2, estMinutes: 4,
        stages: [
          {
            type: 'concept', title: 'When you don\'t want data to change',
            body: [
              'A <strong>tuple</strong> looks like a list but uses parentheses: <code>(1, 2, 3)</code>. Once created, its contents can\'t be changed — tuples are <strong>immutable</strong>.',
              'Tuples are perfect for fixed groupings, like coordinates <code>(x, y)</code> or RGB colors <code>(255, 0, 0)</code>, where accidental modification would be a bug.',
              'You can still index and slice tuples exactly like lists — you just can\'t reassign an item.'
            ],
            code: 'point = (3, 7)\nprint(point[0])\nprint(point[1])'
          },
          {
            type: 'example', title: 'Tuples reject changes',
            body: ['Trying to change an item raises a TypeError, which is the whole point — it protects the data from accidental edits.'],
            code: 'coords = (1, 2)\ncoords[0] = 99',
            output: "TypeError: 'tuple' object does not support item assignment"
          },
          {
            type: 'debug_mcq', title: 'Spot the problem',
            prompt: 'Why does this line fail?',
            code: 'rgb = (255, 0, 0)\nrgb[1] = 128',
            errorShown: "TypeError: 'tuple' object does not support item assignment",
            options: [
              { id: 'a', text: 'Tuples are immutable — items can\'t be reassigned after creation' },
              { id: 'b', text: '128 is out of range for colors' },
              { id: 'c', text: 'rgb needs to be a list of strings' },
              { id: 'd', text: 'Tuples can only hold 2 items' }
            ],
            correctId: 'a',
            explain: 'If you need to change values later, use a list [ ] instead of a tuple ( ).'
          },
          {
            type: 'write_code', title: 'Unpack a tuple',
            prompt: 'Given <code>point = (5, 9)</code>, unpack it into <code>x</code> and <code>y</code> in one line, then print them separated by a space.',
            starterCode: 'point = (5, 9)\n',
            expectedOutput: '5 9',
            solutionCode: 'point = (5, 9)\nx, y = point\nprint(x, y)',
            hints: ['x, y = point unpacks both values at once.']
          }
        ]
      },
      {
        id: 'w8-l4', worldId: 'w8', title: 'Sets', subtitle: 'Unique values, no duplicates',
        xpReward: 24, difficulty: 2, estMinutes: 5,
        stages: [
          {
            type: 'concept', title: 'Automatic de-duplication',
            body: [
              'A <strong>set</strong> is an unordered collection of unique values, written with curly braces: <code>{1, 2, 3}</code>. Adding a duplicate value has no effect — it simply won\'t appear twice.',
              'Sets support mathematical operations: <code>|</code> union, <code>&</code> intersection, <code>-</code> difference — useful for comparing groups of data.',
              'Because sets are unordered, you can\'t rely on index access like <code>my_set[0]</code> — there is no fixed position.'
            ],
            code: 'unique_visitors = {"alice", "bob", "alice"}\nprint(unique_visitors)\nprint(len(unique_visitors))'
          },
          {
            type: 'example', title: 'Set operations',
            body: ['& returns only the values present in both sets — handy for finding overlap.'],
            code: 'a = {1, 2, 3}\nb = {2, 3, 4}\nprint(a & b)\nprint(a | b)',
            output: '{2, 3}\n{1, 2, 3, 4}'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'tags = {"python", "code", "python"}\nprint(len(tags))',
            options: [{ id: 'a', text: '3' }, { id: 'b', text: '2' }, { id: 'c', text: '1' }, { id: 'd', text: 'Error' }],
            correctId: 'b',
            explainCorrect: 'Sets automatically drop duplicates — "python" only counts once, leaving 2 unique values.'
          },
          {
            type: 'write_code', title: 'Count unique values',
            prompt: 'Create a set from the list <code>[1, 2, 2, 3, 3, 3]</code> using <code>set(...)</code>, then print its length with <code>len()</code>.',
            starterCode: '',
            expectedOutput: '3',
            solutionCode: 'numbers = [1, 2, 2, 3, 3, 3]\nunique = set(numbers)\nprint(len(unique))',
            hints: ['set([1, 2, 2, 3, 3, 3]) collapses duplicates automatically.']
          }
        ]
      },
      {
        id: 'w8-l5', worldId: 'w8', title: 'Dictionaries', subtitle: 'Key-value pairs',
        xpReward: 28, difficulty: 2, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'Looking things up by name, not position',
            body: [
              'A <strong>dictionary</strong> stores <code>key: value</code> pairs in curly braces: <code>{"name": "Astra", "level": 12}</code>. You look up a value using its key, not a numeric index.',
              'Add or update an entry with <code>my_dict[key] = value</code>. Check if a key exists with <code>key in my_dict</code>.',
              '<code>.keys()</code>, <code>.values()</code>, and <code>.items()</code> let you loop over a dictionary\'s keys, values, or key-value pairs together.'
            ],
            code: 'player = {"name": "Astra", "level": 12}\nprint(player["name"])\nplayer["level"] = 13\nprint(player)'
          },
          {
            type: 'example', title: 'Looping with .items()',
            body: ['.items() gives you both the key and value together on each iteration — the most common way to loop over a dictionary.'],
            code: 'prices = {"sword": 100, "shield": 75}\nfor item, price in prices.items():\n    print(f"{item}: {price}")',
            output: 'sword: 100\nshield: 75'
          },
          {
            type: 'debug_mcq', title: 'Spot the problem',
            prompt: 'Why does this line raise a KeyError?',
            code: 'player = {"name": "Astra"}\nprint(player["level"])',
            errorShown: "KeyError: 'level'",
            options: [
              { id: 'a', text: '"level" is not a key in the dictionary' },
              { id: 'b', text: 'Dictionaries can only hold one key' },
              { id: 'c', text: 'print() cannot show dictionary values' },
              { id: 'd', text: 'The key must be a number' }
            ],
            correctId: 'a',
            explain: 'Looking up a key that doesn\'t exist raises KeyError. Use .get("level") instead to safely return None if it\'s missing.'
          },
          {
            type: 'write_code', title: 'Build a dictionary',
            prompt: 'Create a dictionary <code>car</code> with keys <code>"brand"</code> set to <code>"Toyota"</code> and <code>"year"</code> set to <code>2024</code>. Print <code>car["brand"]</code>.',
            starterCode: '',
            expectedOutput: 'Toyota',
            solutionCode: 'car = {"brand": "Toyota", "year": 2024}\nprint(car["brand"])',
            hints: ['{"brand": "Toyota", "year": 2024} creates the dictionary.']
          }
        ]
      },
      {
        id: 'w8-l6', worldId: 'w8', title: 'Comprehensions', subtitle: 'Building collections in one line',
        xpReward: 30, difficulty: 3, estMinutes: 7,
        stages: [
          {
            type: 'concept', title: 'A loop, compressed',
            body: [
              'A <strong>list comprehension</strong> builds a new list in a single line: <code>[expression for item in iterable]</code>. It\'s equivalent to a for loop that appends to a new list, just far more compact.',
              'Add a condition to filter items: <code>[x for x in nums if x > 0]</code> only keeps positive numbers.',
              'Dictionaries and sets have their own comprehension syntax too: <code>{k: v for ...}</code> and <code>{x for x in ...}</code>.'
            ],
            code: 'squares = [n * n for n in range(5)]\nprint(squares)'
          },
          {
            type: 'example', title: 'Filtering with a comprehension',
            body: ['This is equivalent to a 4-line for loop with an if check and .append() — but far more concise.'],
            code: 'nums = [1, -2, 3, -4, 5]\npositives = [n for n in nums if n > 0]\nprint(positives)',
            output: '[1, 3, 5]'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'words = ["hi", "python", "ok"]\nlengths = [len(w) for w in words]\nprint(lengths)',
            options: [{ id: 'a', text: '[2, 6, 2]' }, { id: 'b', text: '["hi", "python", "ok"]' }, { id: 'c', text: '2' }, { id: 'd', text: 'Error' }],
            correctId: 'a',
            explainCorrect: 'The comprehension computes len() for each word: 2, 6, 2.'
          },
          {
            type: 'code_puzzle', title: 'Build the comprehension',
            prompt: 'Arrange the pieces to build a list of even numbers from range(10).',
            tokens: ['[n for n in range(10) ', 'if n % 2 == 0]'],
            distractors: ['[n for n in range(10) if n % 2 == 1]', 'for n in range(10): if n % 2 == 0]']
          },
          {
            type: 'write_code', title: 'Final comprehension challenge',
            prompt: 'Using a single list comprehension, build a list of the cubes (n ** 3) of numbers 1 through 4, and print it (expected: <code>[1, 8, 27, 64]</code>).',
            starterCode: '',
            expectedOutput: '[1, 8, 27, 64]',
            solutionCode: 'cubes = [n ** 3 for n in range(1, 5)]\nprint(cubes)',
            hints: ['[n ** 3 for n in range(1, 5)] gives you cubes of 1, 2, 3, 4.']
          }
        ]
      }
    ],
    boss: {
      worldId: 'w8', title: 'The Collection Colossus', intro: 'A towering mass of lists, tuples, sets, and dicts — sort it out to bring it down.',
      xpReward: 95,
      questions: [
        { type: 'predict_output', prompt: 'What prints?', code: 'nums = [1, 2, 3]\nnums.append(4)\nprint(nums)', options: [{ id: 'a', text: '[1, 2, 3]' }, { id: 'b', text: '[1, 2, 3, 4]' }, { id: 'c', text: '[4, 1, 2, 3]' }, { id: 'd', text: 'Error' }], correctId: 'b' },
        { type: 'mcq', prompt: 'Which collection type is immutable?', options: [{ id: 'a', text: 'list' }, { id: 'b', text: 'dict' }, { id: 'c', text: 'tuple' }, { id: 'd', text: 'set' }], correctId: 'c' },
        { type: 'predict_output', prompt: 'What prints?', code: 'd = {"a": 1}\nprint(d["a"])', options: [{ id: 'a', text: '1' }, { id: 'b', text: '"a"' }, { id: 'c', text: 'Error' }, { id: 'd', text: 'None' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Print [n * 2 for n in range(3)]', starterCode: '', expectedOutput: '[0, 2, 4]', solutionCode: 'print([n * 2 for n in range(3)])' }
      ]
    },
    exam: {
      worldId: 'w8', title: 'World 8 Final Exam: Collections', intro: 'The big one — lists, tuples, sets, dicts, and comprehensions all in play.',
      passingPct: 70, xpReward: 140,
      questions: [
        { type: 'mcq', prompt: 'Which brackets create a list?', options: [{ id: 'a', text: '{ }' }, { id: 'b', text: '( )' }, { id: 'c', text: '[ ]' }, { id: 'd', text: '< >' }], correctId: 'c' },
        { type: 'predict_output', prompt: 'What prints?', code: 'nums = [5, 10, 15]\nprint(nums[-1])', options: [{ id: 'a', text: '5' }, { id: 'b', text: '15' }, { id: 'c', text: '10' }, { id: 'd', text: 'Error' }], correctId: 'b' },
        { type: 'mcq', prompt: 'Which type guarantees unique values?', options: [{ id: 'a', text: 'list' }, { id: 'b', text: 'tuple' }, { id: 'c', text: 'set' }, { id: 'd', text: 'str' }], correctId: 'c' },
        { type: 'debug_mcq', prompt: 'Why does this fail?', code: 'point = (1, 2)\npoint[0] = 5', options: [{ id: 'a', text: 'Tuples are immutable' }, { id: 'b', text: 'Lists cannot use indexes' }, { id: 'c', text: '5 is the wrong type' }, { id: 'd', text: 'Nothing is wrong' }], correctId: 'a' },
        { type: 'match', prompt: 'Match syntax to collection type:', pairs: [{ left: '[1, 2]', right: 'list' }, { left: '(1, 2)', right: 'tuple' }, { left: '{1, 2}', right: 'set' }, { left: '{"a": 1}', right: 'dict' }] },
        { type: 'write_code', prompt: 'Print a dict {"x": 1, "y": 2} value for key "y"', starterCode: 'data = {"x": 1, "y": 2}\n', expectedOutput: '2', solutionCode: 'data = {"x": 1, "y": 2}\nprint(data["y"])' }
      ]
    }
  });
})(window);
