(function (global) {
  'use strict';
  global.__PF_WORLDS__ = global.__PF_WORLDS__ || [];

  global.__PF_WORLDS__.push({
    id: 'w13', order: 13, title: 'Advanced Python', subtitle: 'The tools professionals reach for',
    icon: 'cpu', color: '#2fd3d3',
    description: 'Decorators, functional programming tools, recursion, generators, and a first taste of concurrency.',
    lessons: [
      {
        id: 'w13-l1', worldId: 'w13', title: 'Decorators', subtitle: 'Wrapping functions with extra behavior',
        xpReward: 30, difficulty: 3, estMinutes: 7,
        stages: [
          {
            type: 'concept', title: 'Functions that modify functions',
            body: [
              'In Python, functions are values — you can pass them around, store them in variables, and even define a function that takes another function as input and returns a new one.',
              'A <strong>decorator</strong> uses this to wrap a function with extra behavior, without changing the original function\'s code. You apply one with <code>@decorator_name</code> directly above a function definition.',
              'A typical decorator defines an inner <code>wrapper</code> function that runs code before/after calling the original, then returns <code>wrapper</code>.'
            ],
            code: 'def shout(func):\n    def wrapper():\n        result = func()\n        return result.upper()\n    return wrapper\n\n@shout\ndef greet():\n    return "hello"\n\nprint(greet())'
          },
          {
            type: 'example', title: 'A timing decorator',
            body: ['This is one of the most common real-world uses of decorators: measuring how long a function takes without cluttering its actual logic.'],
            code: 'def log_call(func):\n    def wrapper(*args):\n        print(f"Calling {func.__name__}")\n        return func(*args)\n    return wrapper\n\n@log_call\ndef add(a, b):\n    return a + b\n\nprint(add(2, 3))',
            output: 'Calling add\n5'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'def double_result(func):\n    def wrapper(x):\n        return func(x) * 2\n    return wrapper\n\n@double_result\ndef identity(x):\n    return x\n\nprint(identity(5))',
            options: [{ id: 'a', text: '5' }, { id: 'b', text: '10' }, { id: 'c', text: '25' }, { id: 'd', text: 'Error' }],
            correctId: 'b',
            explainCorrect: 'identity(5) is wrapped: it calls func(5) which returns 5, then multiplies by 2, giving 10.'
          },
          {
            type: 'write_code', title: 'Write a decorator',
            prompt: 'Write a decorator <code>add_exclaim</code> that wraps a function returning a string and appends <code>"!"</code> to its result. Apply it to a function <code>hype()</code> that returns <code>"lets go"</code>, then print <code>hype()</code>.',
            starterCode: '',
            expectedOutput: 'lets go!',
            solutionCode: 'def add_exclaim(func):\n    def wrapper():\n        return func() + "!"\n    return wrapper\n\n@add_exclaim\ndef hype():\n    return "lets go"\n\nprint(hype())',
            hints: ['The wrapper should call func() and add "!" to the result, then the decorator returns wrapper.']
          }
        ]
      },
      {
        id: 'w13-l2', worldId: 'w13', title: 'Lambda, map, filter, reduce', subtitle: 'Functional programming tools',
        xpReward: 28, difficulty: 3, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'Processing data without explicit loops',
            body: [
              '<code>map(func, iterable)</code> applies a function to every item and returns an iterator of results. <code>filter(func, iterable)</code> keeps only items where func returns True.',
              '<code>reduce(func, iterable)</code> (from the <code>functools</code> module) combines all items into a single value by repeatedly applying a two-argument function.',
              'These are frequently combined with <code>lambda</code> for short, throwaway functions right where they\'re needed. Wrap the result in <code>list(...)</code> to see the actual values, since map/filter return lazy iterators.'
            ],
            code: 'nums = [1, 2, 3, 4, 5]\ndoubled = list(map(lambda x: x * 2, nums))\nprint(doubled)'
          },
          {
            type: 'example', title: 'filter and reduce',
            body: ['filter keeps only even numbers; reduce then multiplies everything together into one final value.'],
            code: 'from functools import reduce\nnums = [1, 2, 3, 4, 5, 6]\nevens = list(filter(lambda x: x % 2 == 0, nums))\nproduct = reduce(lambda a, b: a * b, evens)\nprint(evens)\nprint(product)',
            output: '[2, 4, 6]\n48'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'nums = [1, 2, 3]\nsquares = list(map(lambda x: x ** 2, nums))\nprint(squares)',
            options: [{ id: 'a', text: '[1, 2, 3]' }, { id: 'b', text: '[1, 4, 9]' }, { id: 'c', text: '[2, 4, 6]' }, { id: 'd', text: 'Error' }],
            correctId: 'b',
            explainCorrect: 'map applies x ** 2 to every item: 1, 4, 9.'
          },
          {
            type: 'write_code', title: 'Combine the tools',
            prompt: 'Given <code>nums = [1, 2, 3, 4, 5, 6, 7, 8]</code>, use filter with a lambda to keep only numbers greater than 4, then print the resulting list.',
            starterCode: 'nums = [1, 2, 3, 4, 5, 6, 7, 8]\n',
            expectedOutput: '[5, 6, 7, 8]',
            solutionCode: 'nums = [1, 2, 3, 4, 5, 6, 7, 8]\nresult = list(filter(lambda x: x > 4, nums))\nprint(result)',
            hints: ['filter(lambda x: x > 4, nums) keeps matching items.', 'Wrap it in list(...) to see the values.']
          }
        ]
      },
      {
        id: 'w13-l3', worldId: 'w13', title: 'Recursion', subtitle: 'Functions that call themselves',
        xpReward: 30, difficulty: 3, estMinutes: 7,
        stages: [
          {
            type: 'concept', title: 'Solving a problem in terms of itself',
            body: [
              'A <strong>recursive</strong> function calls itself with a smaller version of the same problem, until it reaches a <strong>base case</strong> that stops the recursion.',
              'Every recursive function needs two parts: a base case (returns directly, no further recursive calls) and a recursive case (calls itself with progress toward the base case).',
              'Without a base case — or if the recursive call never actually gets closer to it — you get infinite recursion and a <code>RecursionError</code>.'
            ],
            code: 'def factorial(n):\n    if n <= 1:\n        return 1          # base case\n    return n * factorial(n - 1)  # recursive case\n\nprint(factorial(5))'
          },
          {
            type: 'example', title: 'Tracing recursive calls',
            body: ['factorial(3) calls factorial(2), which calls factorial(1), which hits the base case and returns 1 — then the calls unwind, multiplying as they go: 1, then 2×1=2, then 3×2=6.'],
            code: 'def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(3))',
            output: '6'
          },
          {
            type: 'debug_mcq', title: 'Spot the problem',
            prompt: 'This function is missing something critical and will crash with a RecursionError. What?',
            code: 'def countdown(n):\n    print(n)\n    countdown(n - 1)\n\ncountdown(3)',
            errorShown: 'RecursionError: maximum recursion depth exceeded',
            options: [
              { id: 'a', text: 'There is no base case to stop the recursion' },
              { id: 'b', text: 'print() cannot be used inside a recursive function' },
              { id: 'c', text: 'n should start at 0' },
              { id: 'd', text: 'countdown needs two parameters' }
            ],
            correctId: 'a',
            explain: 'Without a condition like "if n <= 0: return", the function keeps calling itself forever, decrementing n infinitely.'
          },
          {
            type: 'write_code', title: 'Write a recursive function',
            prompt: 'Write a recursive function <code>sum_to(n)</code> that returns the sum of all whole numbers from 1 to n (base case: sum_to(1) is 1). Print <code>sum_to(5)</code> (expected: <code>15</code>).',
            starterCode: '',
            expectedOutput: '15',
            solutionCode: 'def sum_to(n):\n    if n <= 1:\n        return 1\n    return n + sum_to(n - 1)\n\nprint(sum_to(5))',
            hints: ['Base case: if n <= 1: return 1', 'Recursive case: return n + sum_to(n - 1)']
          }
        ]
      },
      {
        id: 'w13-l4', worldId: 'w13', title: 'Generators & Iterators', subtitle: 'Producing values lazily',
        xpReward: 30, difficulty: 3, estMinutes: 7,
        stages: [
          {
            type: 'concept', title: 'Values produced one at a time, on demand',
            body: [
              'An <strong>iterator</strong> is any object you can loop over one item at a time with <code>for</code>. A <strong>generator function</strong> is the easiest way to build one: use <code>yield</code> instead of <code>return</code>.',
              'Each time a generator hits <code>yield</code>, it pauses and hands back a value — resuming exactly where it left off the next time a value is requested. This means generators can represent sequences too large (or infinite) to store in memory all at once.',
              'Calling a generator function doesn\'t run its body immediately — it returns a generator object. The code only runs as you iterate over it.'
            ],
            code: 'def count_up_to(n):\n    i = 1\n    while i <= n:\n        yield i\n        i += 1\n\nfor num in count_up_to(4):\n    print(num)'
          },
          {
            type: 'example', title: 'Generators are lazy',
            body: ['Nothing prints from inside the generator until you actually iterate it — the print() calls happen one at a time, interleaved with the loop.'],
            code: 'def numbers():\n    print("about to yield 1")\n    yield 1\n    print("about to yield 2")\n    yield 2\n\nfor n in numbers():\n    print(f"got {n}")',
            output: 'about to yield 1\ngot 1\nabout to yield 2\ngot 2'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'def squares(n):\n    for i in range(1, n + 1):\n        yield i * i\n\nresult = list(squares(4))\nprint(result)',
            options: [{ id: 'a', text: '[1, 4, 9, 16]' }, { id: 'b', text: '[1, 2, 3, 4]' }, { id: 'c', text: 'A generator object' }, { id: 'd', text: 'Error' }],
            correctId: 'a',
            explainCorrect: 'list(...) forces the generator to produce every value: 1², 2², 3², 4² = 1, 4, 9, 16.'
          },
          {
            type: 'write_code', title: 'Write a generator',
            prompt: 'Write a generator function <code>even_numbers(n)</code> that yields even numbers from 2 up to n (inclusive). Print <code>list(even_numbers(10))</code>.',
            starterCode: '',
            expectedOutput: '[2, 4, 6, 8, 10]',
            solutionCode: 'def even_numbers(n):\n    for i in range(2, n + 1, 2):\n        yield i\n\nprint(list(even_numbers(10)))',
            hints: ['range(2, n + 1, 2) steps through even numbers directly.', 'Use yield instead of return inside the loop.']
          }
        ]
      },
      {
        id: 'w13-l5', worldId: 'w13', title: 'Concurrency: Threads & Async', subtitle: 'Doing more than one thing at a time',
        xpReward: 32, difficulty: 3, estMinutes: 7,
        stages: [
          {
            type: 'concept', title: 'Two different approaches to concurrency',
            body: [
              '<strong>Threading</strong> (<code>import threading</code>) runs multiple pieces of code seemingly at once — useful for tasks that spend time waiting (like network requests), though Python\'s Global Interpreter Lock (GIL) means only one thread executes Python bytecode at a time.',
              '<strong>Async/await</strong> is a different model: a single thread cooperatively switches between tasks whenever one hits an <code>await</code> — typically while waiting on something slow like a network call. You define async functions with <code>async def</code>, and call slow operations with <code>await</code>.',
              '<code>asyncio.sleep(seconds)</code> is the async equivalent of pausing — but unlike a normal blocking sleep, it lets other async tasks run during that pause.'
            ],
            code: 'import asyncio\n\nasync def say_hello():\n    print("start")\n    await asyncio.sleep(0.01)\n    print("end")\n\nawait say_hello()'
          },
          {
            type: 'example', title: 'Running tasks concurrently with asyncio.gather',
            body: ['Both tasks start immediately, and asyncio.gather waits for all of them to finish — this is how async code overlaps waiting time instead of doing everything strictly in sequence.'],
            code: 'import asyncio\n\nasync def task(name, delay):\n    await asyncio.sleep(delay)\n    print(f"{name} done")\n\nawait asyncio.gather(task("A", 0.01), task("B", 0.01))',
            output: 'A done\nB done'
          },
          {
            type: 'mcq', title: 'Quick check',
            prompt: 'What keyword pauses an async function until a slow operation finishes, letting other tasks run meanwhile?',
            options: [{ id: 'a', text: 'await' }, { id: 'b', text: 'pause' }, { id: 'c', text: 'yield' }, { id: 'd', text: 'thread' }],
            correctId: 'a',
            explainCorrect: 'await hands control back to the event loop until the awaited operation completes.'
          },
          {
            type: 'match', title: 'Match the concept',
            prompt: 'Match each term to its role in concurrent Python.',
            pairs: [
              { left: 'threading.Thread' },
              { left: 'async def' },
              { left: 'await' },
              { left: 'GIL' }
            ].map((p, i) => ({ left: p.left, right: ['Runs a function on a separate thread', 'Defines a coroutine function', 'Pauses a coroutine until something finishes', 'Limits Python to running one thread\'s bytecode at a time'][i] }))
          },
          {
            type: 'write_code', title: 'Write an async function',
            prompt: 'Write an async function <code>fetch_data()</code> that awaits <code>asyncio.sleep(0.01)</code> then returns <code>"data ready"</code>. Await it and print the result.',
            starterCode: 'import asyncio\n\n',
            expectedOutput: 'data ready',
            solutionCode: 'import asyncio\n\nasync def fetch_data():\n    await asyncio.sleep(0.01)\n    return "data ready"\n\nresult = await fetch_data()\nprint(result)',
            hints: ['async def fetch_data(): await asyncio.sleep(0.01); return "data ready"', 'Use await fetch_data() at the top level to run it.']
          }
        ]
      }
    ],
    boss: {
      worldId: 'w13', title: 'The Paradox Engine', intro: 'A machine built from recursive loops and async threads. Only advanced technique survives here.',
      xpReward: 120,
      questions: [
        { type: 'predict_output', prompt: 'What prints?', code: 'def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\nprint(fact(4))', options: [{ id: 'a', text: '24' }, { id: 'b', text: '10' }, { id: 'c', text: '4' }, { id: 'd', text: 'Error' }], correctId: 'a' },
        { type: 'mcq', prompt: 'What does @decorator syntax do?', options: [{ id: 'a', text: 'Wraps a function with extra behavior' }, { id: 'b', text: 'Deletes a function' }, { id: 'c', text: 'Makes a function run faster automatically' }, { id: 'd', text: 'Comments out a function' }], correctId: 'a' },
        { type: 'predict_output', prompt: 'What prints?', code: 'nums = [1, 2, 3]\nprint(list(map(lambda x: x + 1, nums)))', options: [{ id: 'a', text: '[2, 3, 4]' }, { id: 'b', text: '[1, 2, 3]' }, { id: 'c', text: 'Error' }, { id: 'd', text: '[1, 4, 9]' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Write a generator counter(n) that yields 1 to n, print list(counter(3))', starterCode: '', expectedOutput: '[1, 2, 3]', solutionCode: 'def counter(n):\n    for i in range(1, n + 1):\n        yield i\n\nprint(list(counter(3)))' }
      ]
    },
    exam: {
      worldId: 'w13', title: 'World 13 Final Exam: Advanced Python', intro: 'The hardest exam yet: decorators, recursion, generators, and concurrency all in play.',
      passingPct: 70, xpReward: 160,
      questions: [
        { type: 'mcq', prompt: 'What must every recursive function have to avoid infinite recursion?', options: [{ id: 'a', text: 'A base case' }, { id: 'b', text: 'A decorator' }, { id: 'c', text: 'A lambda' }, { id: 'd', text: 'A generator' }], correctId: 'a' },
        { type: 'predict_output', prompt: 'What prints?', code: 'def add_one(func):\n    def wrapper(x):\n        return func(x) + 1\n    return wrapper\n\n@add_one\ndef identity(x):\n    return x\n\nprint(identity(9))', options: [{ id: 'a', text: '9' }, { id: 'b', text: '10' }, { id: 'c', text: 'Error' }, { id: 'd', text: '1' }], correctId: 'b' },
        { type: 'mcq', prompt: 'What does yield do inside a function?', options: [{ id: 'a', text: 'Turns it into a generator that pauses and resumes' }, { id: 'b', text: 'Immediately stops the whole program' }, { id: 'c', text: 'Works exactly like return, no difference' }, { id: 'd', text: 'Deletes local variables' }], correctId: 'a' },
        { type: 'mcq', prompt: 'What does await do inside an async function?', options: [{ id: 'a', text: 'Pauses until the awaited task completes, without blocking other tasks' }, { id: 'b', text: 'Starts a new thread' }, { id: 'c', text: 'Cancels the function' }, { id: 'd', text: 'Is identical to a for loop' }], correctId: 'a' },
        { type: 'predict_output', prompt: 'What prints?', code: 'from functools import reduce\nprint(reduce(lambda a, b: a + b, [1, 2, 3, 4]))', options: [{ id: 'a', text: '10' }, { id: 'b', text: '24' }, { id: 'c', text: '[1, 2, 3, 4]' }, { id: 'd', text: 'Error' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Write a recursive function power(base, exp) computing base ** exp (base case exp == 0 returns 1). Print power(2, 5)', starterCode: '', expectedOutput: '32', solutionCode: 'def power(base, exp):\n    if exp == 0:\n        return 1\n    return base * power(base, exp - 1)\n\nprint(power(2, 5))' }
      ]
    }
  });
})(window);
