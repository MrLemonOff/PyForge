(function (global) {
  'use strict';
  global.__PF_WORLDS__ = global.__PF_WORLDS__ || [];

  global.__PF_WORLDS__.push({
    id: 'w7', order: 7, title: 'Functions', subtitle: 'Package logic you can reuse',
    icon: 'function-square', color: '#35a7ff',
    description: 'Write reusable, well-named blocks of logic: parameters, return values, defaults, *args/**kwargs, and scope.',
    lessons: [
      {
        id: 'w7-l1', worldId: 'w7', title: 'Defining & Calling Functions', subtitle: 'def, and why bother',
        xpReward: 24, difficulty: 2, estMinutes: 5,
        stages: [
          {
            type: 'concept', title: 'Package code for reuse',
            body: [
              'A <strong>function</strong> is a named, reusable block of code. Define one with <code>def name():</code>, then indent the body underneath.',
              'Defining a function doesn\'t run it — you must <strong>call</strong> it by writing its name followed by parentheses: <code>name()</code>.',
              'Functions let you write logic once and reuse it anywhere, instead of copy-pasting the same code repeatedly.'
            ],
            code: 'def greet():\n    print("Welcome to the forge!")\n\ngreet()\ngreet()'
          },
          {
            type: 'example', title: 'Defining vs calling',
            body: ['Notice the function body only executes when greet() is actually called — twice here, so it prints twice.'],
            code: 'def greet():\n    print("Hello!")\n\nprint("Before")\ngreet()\nprint("After")',
            output: 'Before\nHello!\nAfter'
          },
          {
            type: 'mcq', title: 'Quick check',
            prompt: 'What keyword starts a function definition in Python?',
            options: [{ id: 'a', text: 'function' }, { id: 'b', text: 'def' }, { id: 'c', text: 'func' }, { id: 'd', text: 'define' }],
            correctId: 'b',
            explainCorrect: 'Python uses the def keyword, followed by the function name and parentheses.'
          },
          {
            type: 'write_code', title: 'Define and call',
            prompt: 'Define a function called <code>say_hi</code> that prints <code>"Hi there!"</code>, then call it once.',
            starterCode: '',
            expectedOutput: 'Hi there!',
            solutionCode: 'def say_hi():\n    print("Hi there!")\n\nsay_hi()',
            hints: ['def say_hi(): then an indented print() line.', 'Don\'t forget to call say_hi() after defining it.']
          }
        ]
      },
      {
        id: 'w7-l2', worldId: 'w7', title: 'Parameters & Return Values', subtitle: 'Passing data in and out',
        xpReward: 26, difficulty: 2, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'Functions that take input and give output',
            body: [
              '<strong>Parameters</strong> are named inputs listed inside the parentheses of a function definition: <code>def add(a, b):</code>. When calling, the values you pass are called <strong>arguments</strong>.',
              '<code>return</code> sends a value back out of the function to wherever it was called — unlike print(), which only displays text and returns nothing usable.',
              'A function stops executing the moment it hits a return statement.'
            ],
            code: 'def add(a, b):\n    return a + b\n\nresult = add(3, 4)\nprint(result)'
          },
          {
            type: 'example', title: 'print() vs return',
            body: ['A function without return gives back None — printing that result shows None, not the value you might expect.'],
            code: 'def add_and_print(a, b):\n    print(a + b)\n\nresult = add_and_print(2, 3)\nprint(result)',
            output: '5\nNone'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'def square(n):\n    return n * n\n\nprint(square(4) + 1)',
            options: [{ id: 'a', text: '16' }, { id: 'b', text: '17' }, { id: 'c', text: '8' }, { id: 'd', text: 'Error' }],
            correctId: 'b',
            explainCorrect: 'square(4) returns 16, so 16 + 1 = 17.'
          },
          {
            type: 'fix_code', title: 'Fix the bug',
            prompt: 'This function should return the product of two numbers, but always prints None. Fix it.',
            buggyCode: 'def multiply(a, b):\n    a * b\n\nprint(multiply(3, 5))',
            expectedOutput: '15',
            solutionCode: 'def multiply(a, b):\n    return a * b\n\nprint(multiply(3, 5))',
            explanation: 'Without return, the function computes a * b but never sends it back — the caller gets None by default.',
            hints: ['Add the return keyword before a * b.']
          },
          {
            type: 'write_code', title: 'Write your own',
            prompt: 'Define a function <code>subtract(a, b)</code> that returns <code>a - b</code>. Call it with 10 and 4, and print the result.',
            starterCode: '',
            expectedOutput: '6',
            solutionCode: 'def subtract(a, b):\n    return a - b\n\nprint(subtract(10, 4))',
            hints: ['def subtract(a, b): return a - b']
          }
        ]
      },
      {
        id: 'w7-l3', worldId: 'w7', title: 'Default & Keyword Arguments', subtitle: 'Flexible function calls',
        xpReward: 26, difficulty: 2, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'Making parameters optional',
            body: [
              'A parameter can have a <strong>default value</strong>: <code>def greet(name="friend"):</code>. If the caller doesn\'t supply that argument, the default is used instead.',
              '<strong>Keyword arguments</strong> let you pass values by name instead of position: <code>greet(name="Astra")</code>. This makes calls clearer and lets you skip earlier optional arguments.',
              'Parameters with defaults must come after parameters without defaults in the function definition.'
            ],
            code: 'def greet(name="friend"):\n    print(f"Hello, {name}!")\n\ngreet()\ngreet("Astra")'
          },
          {
            type: 'example', title: 'Keyword arguments in action',
            body: ['Passing arguments by name means order no longer matters.'],
            code: 'def describe(name, level):\n    print(f"{name} is level {level}")\n\ndescribe(level=5, name="Zed")',
            output: 'Zed is level 5'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'def power(base, exp=2):\n    return base ** exp\n\nprint(power(5))',
            options: [{ id: 'a', text: '25' }, { id: 'b', text: '10' }, { id: 'c', text: '5' }, { id: 'd', text: 'Error — exp is required' }],
            correctId: 'a',
            explainCorrect: 'exp defaults to 2 since it wasn\'t supplied, so power(5) computes 5 ** 2 = 25.'
          },
          {
            type: 'write_code', title: 'Default value practice',
            prompt: 'Define <code>make_tag(name, level=1)</code> that returns an f-string like <code>"Zed (Lv.1)"</code>. Call it with only <code>"Zed"</code> and print the result.',
            starterCode: '',
            expectedOutput: 'Zed (Lv.1)',
            solutionCode: 'def make_tag(name, level=1):\n    return f"{name} (Lv.{level})"\n\nprint(make_tag("Zed"))',
            hints: ['Give level a default value of 1 in the function definition.']
          }
        ]
      },
      {
        id: 'w7-l4', worldId: 'w7', title: '*args and **kwargs', subtitle: 'Accepting any number of arguments',
        xpReward: 28, difficulty: 3, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'When you don\'t know how many arguments you\'ll get',
            body: [
              '<code>*args</code> collects any number of extra positional arguments into a tuple. Inside the function, <code>args</code> is just a regular tuple you can loop over.',
              '<code>**kwargs</code> collects extra named arguments into a dictionary — keys are the argument names, values are what was passed.',
              'The names <code>args</code> and <code>kwargs</code> are just convention; what matters is the <code>*</code> and <code>**</code>.'
            ],
            code: 'def total(*args):\n    return sum(args)\n\nprint(total(1, 2, 3, 4))'
          },
          {
            type: 'example', title: '**kwargs example',
            body: ['Any number of keyword arguments get collected into a dictionary you can inspect or loop through.'],
            code: 'def show_profile(**kwargs):\n    for key, value in kwargs.items():\n        print(f"{key}: {value}")\n\nshow_profile(name="Astra", level=12)',
            output: 'name: Astra\nlevel: 12'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'def count_args(*args):\n    return len(args)\n\nprint(count_args(1, 2, 3, 4, 5))',
            options: [{ id: 'a', text: '5' }, { id: 'b', text: '1' }, { id: 'c', text: '(1, 2, 3, 4, 5)' }, { id: 'd', text: 'Error' }],
            correctId: 'a',
            explainCorrect: 'args becomes the tuple (1, 2, 3, 4, 5), and len() of that tuple is 5.'
          },
          {
            type: 'write_code', title: 'Sum any amount',
            prompt: 'Define <code>total(*args)</code> that returns the sum of all arguments passed. Call it with <code>2, 4, 6, 8</code> and print the result.',
            starterCode: '',
            expectedOutput: '20',
            solutionCode: 'def total(*args):\n    return sum(args)\n\nprint(total(2, 4, 6, 8))',
            hints: ['sum(args) adds up everything in the args tuple.']
          }
        ]
      },
      {
        id: 'w7-l5', worldId: 'w7', title: 'Scope & Lambda Intro', subtitle: 'Where variables live, and tiny functions',
        xpReward: 28, difficulty: 3, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'Local vs global scope',
            body: [
              'A variable created inside a function only exists inside that function — this is called <strong>local scope</strong>. It disappears once the function finishes.',
              'A variable created outside any function has <strong>global scope</strong> and can be read (but not directly reassigned) from inside functions.',
              'A <strong>lambda</strong> is a tiny, unnamed function written in one line: <code>lambda x: x * 2</code> is equivalent to a function that takes x and returns x * 2. They\'re handy for short throwaway logic — we\'ll use them heavily with map/filter in World 13.'
            ],
            code: 'def show():\n    message = "local only"\n    print(message)\n\nshow()\ndouble = lambda x: x * 2\nprint(double(5))'
          },
          {
            type: 'example', title: 'A local variable can\'t escape',
            body: ['message only exists while show() is running — trying to print it outside the function raises a NameError.'],
            code: 'def show():\n    message = "local only"\n\nshow()\nprint(message)',
            output: "NameError: name 'message' is not defined"
          },
          {
            type: 'debug_mcq', title: 'Spot the problem',
            prompt: 'Why does this raise a NameError?',
            code: 'def set_score():\n    score = 100\n\nset_score()\nprint(score)',
            errorShown: "NameError: name 'score' is not defined",
            options: [
              { id: 'a', text: 'score was created inside the function, so it\'s local and doesn\'t exist outside it' },
              { id: 'b', text: 'score needs to be a string' },
              { id: 'c', text: 'set_score() was never defined' },
              { id: 'd', text: 'print() cannot show numbers' }
            ],
            correctId: 'a',
            explain: 'Variables defined inside a function are local — to use the value outside, return it and store it in a variable at the outer scope.'
          },
          {
            type: 'write_code', title: 'Lambda practice',
            prompt: 'Create a lambda named <code>square</code> that returns its input squared. Print <code>square(6)</code>.',
            starterCode: '',
            expectedOutput: '36',
            solutionCode: 'square = lambda x: x * x\nprint(square(6))',
            hints: ['square = lambda x: x * x']
          }
        ]
      }
    ],
    boss: {
      worldId: 'w7', title: 'The Recursive Specter', intro: 'The Specter only weakens when you call the right function with the right arguments.',
      xpReward: 90,
      questions: [
        { type: 'predict_output', prompt: 'What prints?', code: 'def add(a, b):\n    return a + b\nprint(add(2, 3))', options: [{ id: 'a', text: '5' }, { id: 'b', text: 'None' }, { id: 'c', text: 'a + b' }, { id: 'd', text: 'Error' }], correctId: 'a' },
        { type: 'mcq', prompt: 'What does a function return if it has no return statement?', options: [{ id: 'a', text: '0' }, { id: 'b', text: 'None' }, { id: 'c', text: 'An empty string' }, { id: 'd', text: 'It raises an error' }], correctId: 'b' },
        { type: 'debug_mcq', prompt: 'What is wrong here?', code: 'def greet(name)\n    print(name)', options: [{ id: 'a', text: 'Missing a colon after the parentheses' }, { id: 'b', text: 'name needs a default value' }, { id: 'c', text: 'print cannot take a parameter' }, { id: 'd', text: 'Nothing is wrong' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Define double(n) returning n * 2, then print double(21)', starterCode: '', expectedOutput: '42', solutionCode: 'def double(n):\n    return n * 2\n\nprint(double(21))' }
      ]
    },
    exam: {
      worldId: 'w7', title: 'World 7 Final Exam: Functions', intro: 'Prove you can define, call, and parameterize functions confidently.',
      passingPct: 70, xpReward: 130,
      questions: [
        { type: 'mcq', prompt: 'Which keyword sends a value back from a function?', options: [{ id: 'a', text: 'print' }, { id: 'b', text: 'return' }, { id: 'c', text: 'yield only' }, { id: 'd', text: 'output' }], correctId: 'b' },
        { type: 'predict_output', prompt: 'What prints?', code: 'def greet(name="World"):\n    return f"Hi {name}"\nprint(greet())', options: [{ id: 'a', text: 'Hi World' }, { id: 'b', text: 'Hi name' }, { id: 'c', text: 'Error' }, { id: 'd', text: 'Hi' }], correctId: 'a' },
        { type: 'mcq', prompt: 'What does *args collect?', options: [{ id: 'a', text: 'A dictionary of keyword arguments' }, { id: 'b', text: 'A tuple of extra positional arguments' }, { id: 'c', text: 'A single string' }, { id: 'd', text: 'Nothing, it is decorative' }], correctId: 'b' },
        { type: 'debug_mcq', prompt: 'Why is score unavailable here?', code: 'def set_score():\n    score = 10\nset_score()\nprint(score)', options: [{ id: 'a', text: 'score is local to the function' }, { id: 'b', text: 'set_score was never called' }, { id: 'c', text: 'score is a reserved word' }, { id: 'd', text: 'Nothing is wrong' }], correctId: 'a' },
        { type: 'mcq', prompt: 'Which is a valid lambda that doubles a number?', options: [{ id: 'a', text: 'lambda x: x * 2' }, { id: 'b', text: 'lambda x -> x * 2' }, { id: 'c', text: 'def lambda(x): x * 2' }, { id: 'd', text: 'lambda(x) = x * 2' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Define is_even(n) that returns True if n is even, else False. Print is_even(8)', starterCode: '', expectedOutput: 'True', solutionCode: 'def is_even(n):\n    return n % 2 == 0\n\nprint(is_even(8))' }
      ]
    }
  });
})(window);
