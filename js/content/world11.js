(function (global) {
  'use strict';
  global.__PF_WORLDS__ = global.__PF_WORLDS__ || [];

  global.__PF_WORLDS__.push({
    id: 'w11', order: 11, title: 'Errors', subtitle: 'Fail gracefully, on purpose',
    icon: 'bug', color: '#ff4757',
    description: 'Catch and handle exceptions with try/except, raise your own, and learn how to debug like a professional.',
    lessons: [
      {
        id: 'w11-l1', worldId: 'w11', title: 'try / except / finally', subtitle: 'Handling errors instead of crashing',
        xpReward: 26, difficulty: 2, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'Catching problems before they crash your program',
            body: [
              'Code inside a <code>try:</code> block is "attempted". If it raises an exception, Python jumps to the matching <code>except:</code> block instead of crashing the whole program.',
              'You can catch specific exception types: <code>except ValueError:</code> only catches ValueErrors, letting other error types still crash normally (which is usually what you want — catching everything blindly hides real bugs).',
              'A <code>finally:</code> block always runs, whether or not an exception happened — perfect for cleanup code like closing a file.'
            ],
            code: 'try:\n    number = int("not a number")\nexcept ValueError:\n    print("That wasn\'t a valid number")'
          },
          {
            type: 'example', title: 'finally always runs',
            body: ['Notice "Cleaning up" prints regardless of whether the division succeeded or failed.'],
            code: 'try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print("Can\'t divide by zero")\nfinally:\n    print("Cleaning up")',
            output: "Can't divide by zero\nCleaning up"
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'try:\n    x = int("42")\n    print(x)\nexcept ValueError:\n    print("bad input")',
            options: [{ id: 'a', text: '42' }, { id: 'b', text: 'bad input' }, { id: 'c', text: 'Nothing prints' }, { id: 'd', text: 'Error' }],
            correctId: 'a',
            explainCorrect: '"42" converts to int successfully, so no exception is raised — the except block never runs.'
          },
          {
            type: 'write_code', title: 'Safe division',
            prompt: 'Wrap <code>result = 10 / 0</code> in a try/except that catches <code>ZeroDivisionError</code> and prints <code>"Cannot divide by zero"</code> instead of crashing.',
            starterCode: '',
            expectedOutput: 'Cannot divide by zero',
            solutionCode: 'try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")',
            hints: ['try: then the risky line indented, then except ZeroDivisionError: with the message.']
          }
        ]
      },
      {
        id: 'w11-l2', worldId: 'w11', title: 'Raising & Custom Exceptions', subtitle: 'Signal problems on purpose',
        xpReward: 28, difficulty: 3, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'You can trigger errors deliberately',
            body: [
              'The <code>raise</code> keyword deliberately triggers an exception: <code>raise ValueError("age can\'t be negative")</code>. This is how you enforce rules inside your own functions.',
              'You can define your own exception types by creating a class that inherits from <code>Exception</code>: <code>class InsufficientFundsError(Exception): pass</code>. This makes error handling in bigger programs far more precise and readable.',
              'Multiple except blocks can catch different exception types from the same try, each handled differently.'
            ],
            code: 'def set_age(age):\n    if age < 0:\n        raise ValueError("age can\'t be negative")\n    return age\n\ntry:\n    set_age(-5)\nexcept ValueError as e:\n    print(f"Error: {e}")'
          },
          {
            type: 'example', title: 'A custom exception class',
            body: ['Defining your own exception class makes the intent of your code crystal clear to anyone reading it.'],
            code: 'class InsufficientFundsError(Exception):\n    pass\n\ndef withdraw(balance, amount):\n    if amount > balance:\n        raise InsufficientFundsError("Not enough funds")\n    return balance - amount\n\ntry:\n    withdraw(50, 100)\nexcept InsufficientFundsError as e:\n    print(e)',
            output: 'Not enough funds'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'def check(n):\n    if n < 0:\n        raise ValueError("negative!")\n    return n\n\ntry:\n    print(check(10))\nexcept ValueError as e:\n    print(e)',
            options: [{ id: 'a', text: '10' }, { id: 'b', text: 'negative!' }, { id: 'c', text: 'Error' }, { id: 'd', text: 'None' }],
            correctId: 'a',
            explainCorrect: 'check(10) doesn\'t trigger the raise since 10 is not negative, so it simply returns and prints 10.'
          },
          {
            type: 'write_code', title: 'Raise your own',
            prompt: 'Define <code>validate(age)</code> that raises <code>ValueError("too young")</code> if age is less than 13, otherwise returns age. Call <code>validate(10)</code> inside a try/except that catches ValueError and prints the error message.',
            starterCode: '',
            expectedOutput: 'too young',
            solutionCode: 'def validate(age):\n    if age < 13:\n        raise ValueError("too young")\n    return age\n\ntry:\n    validate(10)\nexcept ValueError as e:\n    print(e)',
            hints: ['raise ValueError("too young") inside an if.', 'Catch it with except ValueError as e: print(e)']
          }
        ]
      },
      {
        id: 'w11-l3', worldId: 'w11', title: 'Debugging Techniques', subtitle: 'Finding bugs methodically',
        xpReward: 28, difficulty: 3, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'Debugging is a skill, not luck',
            body: [
              'The fastest debugging tool is often the humble <code>print()</code> statement — printing variable values at key points tells you exactly what your program actually did, versus what you assumed it did.',
              'Read tracebacks from the <strong>bottom up</strong>: the last line names the exception and message; the lines above trace which function calls led there.',
              'When stuck, isolate the problem: comment out code until the bug disappears, then add pieces back one at a time until it reappears — that pinpoints the exact culprit line.'
            ],
            code: 'def calculate_total(prices):\n    total = 0\n    for p in prices:\n        print(f"adding {p}, running total: {total}")  # debug print\n        total += p\n    return total\n\nprint(calculate_total([10, 20, 30]))'
          },
          {
            type: 'example', title: 'A debug print reveals the bug',
            body: ['Without the print, it\'s not obvious why the total is wrong. With it, you can see i never gets multiplied — the bug becomes visible immediately.'],
            code: 'def double_all(nums):\n    result = []\n    for n in nums:\n        print(f"processing {n}")\n        result.append(n)  # bug: forgot to double it\n    return result\n\nprint(double_all([1, 2, 3]))',
            output: 'processing 1\nprocessing 2\nprocessing 3\n[1, 2, 3]'
          },
          {
            type: 'fix_code', title: 'Debug and fix',
            prompt: 'This function should double every number in the list, but the bug means it doesn\'t. Find and fix it so it prints <code>[2, 4, 6]</code>.',
            buggyCode: 'def double_all(nums):\n    result = []\n    for n in nums:\n        result.append(n)\n    return result\n\nprint(double_all([1, 2, 3]))',
            expectedOutput: '[2, 4, 6]',
            solutionCode: 'def double_all(nums):\n    result = []\n    for n in nums:\n        result.append(n * 2)\n    return result\n\nprint(double_all([1, 2, 3]))',
            explanation: 'The loop appended n unchanged instead of n * 2 — the doubling step was simply missing.',
            hints: ['Look closely at what gets appended inside the loop.', 'It should be n * 2, not just n.']
          },
          {
            type: 'write_code', title: 'Final debugging challenge',
            prompt: 'This should compute the average of a list, but has multiple issues if you don\'t handle an empty list. Write <code>average(nums)</code> that returns <code>0</code> for an empty list, otherwise returns <code>sum(nums) / len(nums)</code>. Print <code>average([])</code> then <code>average([2, 4, 6])</code>.',
            starterCode: '',
            expectedOutput: '0\n4.0',
            solutionCode: 'def average(nums):\n    if len(nums) == 0:\n        return 0\n    return sum(nums) / len(nums)\n\nprint(average([]))\nprint(average([2, 4, 6]))',
            hints: ['Check len(nums) == 0 first to avoid a ZeroDivisionError.']
          }
        ]
      }
    ],
    boss: {
      worldId: 'w11', title: 'The Crash Wraith', intro: 'It feeds on uncaught exceptions. Handle every error cleanly to banish it.',
      xpReward: 100,
      questions: [
        { type: 'mcq', prompt: 'Which block always runs, error or not?', options: [{ id: 'a', text: 'try' }, { id: 'b', text: 'except' }, { id: 'c', text: 'finally' }, { id: 'd', text: 'raise' }], correctId: 'c' },
        { type: 'predict_output', prompt: 'What prints?', code: 'try:\n    1 / 0\nexcept ZeroDivisionError:\n    print("caught")', options: [{ id: 'a', text: 'caught' }, { id: 'b', text: 'Error' }, { id: 'c', text: 'Nothing' }, { id: 'd', text: '0' }], correctId: 'a' },
        { type: 'mcq', prompt: 'What keyword triggers an exception deliberately?', options: [{ id: 'a', text: 'throw' }, { id: 'b', text: 'raise' }, { id: 'c', text: 'error' }, { id: 'd', text: 'except' }], correctId: 'b' },
        { type: 'write_code', prompt: 'Catch ValueError from int("x") and print "invalid"', starterCode: '', expectedOutput: 'invalid', solutionCode: 'try:\n    int("x")\nexcept ValueError:\n    print("invalid")' }
      ]
    },
    exam: {
      worldId: 'w11', title: 'World 11 Final Exam: Errors', intro: 'Prove you can catch, raise, and debug with confidence.',
      passingPct: 70, xpReward: 140,
      questions: [
        { type: 'mcq', prompt: 'What does except ValueError as e do?', options: [{ id: 'a', text: 'Catches a ValueError and stores it in e' }, { id: 'b', text: 'Prevents ValueErrors from ever happening' }, { id: 'c', text: 'Renames ValueError to e' }, { id: 'd', text: 'Only works inside finally' }], correctId: 'a' },
        { type: 'predict_output', prompt: 'What prints?', code: 'try:\n    raise ValueError("bad")\nexcept ValueError as e:\n    print(e)\nfinally:\n    print("done")', options: [{ id: 'a', text: 'bad\\ndone' }, { id: 'b', text: 'done' }, { id: 'c', text: 'bad' }, { id: 'd', text: 'Error' }], correctId: 'a' },
        { type: 'mcq', prompt: 'How do you define a custom exception?', options: [{ id: 'a', text: 'class MyError(Exception): pass' }, { id: 'b', text: 'def MyError(): raise' }, { id: 'c', text: 'exception MyError' }, { id: 'd', text: 'raise class MyError' }], correctId: 'a' },
        { type: 'mcq', prompt: 'Where should you start reading a traceback?', options: [{ id: 'a', text: 'The last line, then work upward' }, { id: 'b', text: 'The first line only' }, { id: 'c', text: 'The middle' }, { id: 'd', text: 'Tracebacks cannot be read, only guessed' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Define safe_div(a, b) that returns None if b is 0, else a / b. Print safe_div(10, 0) then safe_div(10, 2)', starterCode: '', expectedOutput: 'None\n5.0', solutionCode: 'def safe_div(a, b):\n    if b == 0:\n        return None\n    return a / b\n\nprint(safe_div(10, 0))\nprint(safe_div(10, 2))' },
        { type: 'mcq', prompt: 'Why catch specific exceptions instead of a bare except:?', options: [{ id: 'a', text: 'Bare except hides unrelated bugs by catching everything' }, { id: 'b', text: 'Specific exceptions run faster' }, { id: 'c', text: 'Python requires it' }, { id: 'd', text: 'It has no real benefit' }], correctId: 'a' }
      ]
    }
  });
})(window);
