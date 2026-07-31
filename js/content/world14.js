(function (global) {
  'use strict';
  global.__PF_WORLDS__ = global.__PF_WORLDS__ || [];

  global.__PF_WORLDS__.push({
    id: 'w14', order: 14, title: 'Real Projects', subtitle: 'Everything you\'ve learned, combined',
    icon: 'rocket', color: '#ff7a45',
    description: 'Build two complete mini-projects, then learn how professionals structure, clean up, and test real code.',
    lessons: [
      {
        id: 'w14-l1', worldId: 'w14', title: 'Mini Project: Number Guessing Game', subtitle: 'Loops + conditions + input, together',
        xpReward: 35, difficulty: 3, estMinutes: 8,
        stages: [
          {
            type: 'concept', title: 'Planning the game',
            body: [
              'A classic beginner project: the computer picks a secret number, and the player keeps guessing until they find it, getting a "too high" or "too low" hint after each try.',
              'This combines everything so far: a <code>while</code> loop that keeps running until the guess is correct, an <code>if/elif/else</code> to give hints, and <code>input()</code> + <code>int()</code> to read the player\'s guess.',
              'In this editor, when a lesson calls <code>input()</code>, we feed it pre-scripted answers automatically (shown in the console) so your solution can be graded reliably.'
            ],
            code: 'secret = 42\nguess = int(input("Guess: "))\nwhile guess != secret:\n    if guess < secret:\n        print("Too low")\n    else:\n        print("Too high")\n    guess = int(input("Guess: "))\nprint("You got it!")'
          },
          {
            type: 'example', title: 'Tracing a full game',
            body: ['Each wrong guess gives a hint; the loop only ends once the guess matches, then the final message prints.'],
            code: 'secret = 7\nguess = 3\nwhile guess != secret:\n    if guess < secret:\n        print("Too low")\n    else:\n        print("Too high")\n    guess += 1\nprint("Found it!")',
            output: 'Too low\nToo low\nToo low\nToo low\nFound it!'
          },
          {
            type: 'reorder', title: 'Order the game logic',
            prompt: 'Arrange these lines into a working guessing loop (secret and the first guess are already defined above them).',
            lines: ['while guess != secret:', '    if guess < secret:', '        print("Too low")', '    else:', '        print("Too high")', '    guess = int(input("Guess: "))']
          },
          {
            type: 'write_code', title: 'Build the full game',
            prompt: 'Complete the guessing game: <code>secret = 25</code>. Read guesses with <code>input()</code>, print <code>"Too low"</code> or <code>"Too high"</code> each wrong try, and print <code>"You got it!"</code> once correct. Your guesses will be fed in automatically: <code>10</code>, then <code>30</code>, then <code>25</code>.',
            starterCode: 'secret = 25\nguess = int(input("Guess: "))\n# your loop here\n',
            scriptedInputs: ['10', '30', '25'],
            checkExpressions: [{ code: 'guess == secret', label: 'The loop stops once guess equals secret' }],
            solutionCode: 'secret = 25\nguess = int(input("Guess: "))\nwhile guess != secret:\n    if guess < secret:\n        print("Too low")\n    else:\n        print("Too high")\n    guess = int(input("Guess: "))\nprint("You got it!")',
            hints: ['Loop while guess != secret.', 'Inside, compare guess to secret to print the right hint, then read a new guess.']
          }
        ]
      },
      {
        id: 'w14-l2', worldId: 'w14', title: 'Mini Project: To-Do List with JSON', subtitle: 'Persisting data between runs',
        xpReward: 35, difficulty: 3, estMinutes: 8,
        stages: [
          {
            type: 'concept', title: 'Combining collections and files',
            body: [
              'A real to-do app needs to remember tasks even after the program stops — that\'s exactly what saving to a JSON file gives you.',
              'The plan: keep tasks in a list of dictionaries in memory while the program runs, then use <code>json.dump()</code> to save that list to a file, and <code>json.load()</code> to restore it next time.',
              'This mini-project combines World 8 (lists & dicts), World 10 (files & JSON), and World 7 (functions) into one realistic program.'
            ],
            code: 'import json\n\ntasks = [{"task": "Learn Python", "done": False}]\n\nwith open("tasks.json", "w") as f:\n    json.dump(tasks, f)\n\nwith open("tasks.json") as f:\n    loaded = json.load(f)\nprint(loaded)'
          },
          {
            type: 'example', title: 'Adding and completing tasks',
            body: ['Functions keep the logic organized: one to add a task, one to mark it complete — both operate on the same shared list.'],
            code: 'tasks = []\n\ndef add_task(name):\n    tasks.append({"task": name, "done": False})\n\ndef complete_task(name):\n    for t in tasks:\n        if t["task"] == name:\n            t["done"] = True\n\nadd_task("Write code")\ncomplete_task("Write code")\nprint(tasks)',
            output: "[{'task': 'Write code', 'done': True}]"
          },
          {
            type: 'fix_code', title: 'Fix the bug',
            prompt: 'This add_task function should add a new task dict to the list, but it has a bug — it replaces the whole list instead of adding to it. Fix it so the final list has 2 tasks.',
            buggyCode: 'tasks = [{"task": "Wake up", "done": True}]\n\ndef add_task(name):\n    global tasks\n    tasks = {"task": name, "done": False}\n\nadd_task("Learn Python")\nprint(len(tasks))',
            expectedOutput: '2',
            solutionCode: 'tasks = [{"task": "Wake up", "done": True}]\n\ndef add_task(name):\n    tasks.append({"task": name, "done": False})\n\nadd_task("Learn Python")\nprint(len(tasks))',
            explanation: 'The buggy version reassigned tasks to a single dict, wiping out the list. Using tasks.append(...) instead adds to the existing list without needing "global" at all.',
            hints: ['Use tasks.append({...}) instead of reassigning tasks entirely.']
          },
          {
            type: 'write_code', title: 'Build the to-do system',
            prompt: 'Write function <code>add_task(tasks, name)</code> that appends <code>{"task": name, "done": False}</code> to the list <code>tasks</code> and returns it. Start with an empty list, add <code>"Buy milk"</code> and <code>"Walk dog"</code>, then print <code>len(tasks)</code>.',
            starterCode: 'def add_task(tasks, name):\n    # your code here\n    return tasks\n\ntasks = []\n',
            expectedOutput: '2',
            solutionCode: 'def add_task(tasks, name):\n    tasks.append({"task": name, "done": False})\n    return tasks\n\ntasks = []\nadd_task(tasks, "Buy milk")\nadd_task(tasks, "Walk dog")\nprint(len(tasks))',
            hints: ['tasks.append({"task": name, "done": False}) inside the function.', 'Call add_task(tasks, "Buy milk") and add_task(tasks, "Walk dog"), then print(len(tasks)).']
          }
        ]
      },
      {
        id: 'w14-l3', worldId: 'w14', title: 'Architecture, Clean Code & Testing', subtitle: 'Writing code others can maintain',
        xpReward: 32, difficulty: 3, estMinutes: 7,
        stages: [
          {
            type: 'concept', title: 'Beyond "it works"',
            body: [
              'Clean code favors small functions that do <em>one</em> thing, descriptive names over comments explaining bad names, and consistent structure — split large programs into modules by responsibility (e.g. <code>storage.py</code>, <code>game_logic.py</code>, <code>main.py</code>).',
              'A basic <strong>unit test</strong> checks that a function returns the value you expect for known inputs. Python\'s built-in <code>assert</code> statement is the simplest way to do this: it raises an <code>AssertionError</code> if the condition is False.',
              'The standard library\'s <code>unittest</code> module (and the popular third-party <code>pytest</code> package) build on this idea with proper test runners, but the core concept is always: run the code, compare the result to what you expected.'
            ],
            code: 'def add(a, b):\n    return a + b\n\nassert add(2, 3) == 5\nassert add(-1, 1) == 0\nprint("All tests passed!")'
          },
          {
            type: 'example', title: 'A failing assertion',
            body: ['When an assert fails, Python raises AssertionError immediately, pointing you straight at the broken expectation.'],
            code: 'def square(n):\n    return n * n\n\nassert square(3) == 9\nassert square(4) == 15  # wrong on purpose',
            output: 'AssertionError'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What happens when this runs?',
            code: 'def is_even(n):\n    return n % 2 == 0\n\nassert is_even(4) == True\nassert is_even(7) == False\nprint("Tests passed")',
            options: [{ id: 'a', text: 'Tests passed' }, { id: 'b', text: 'AssertionError' }, { id: 'c', text: 'Nothing prints' }, { id: 'd', text: 'True\\nFalse' }],
            correctId: 'a',
            explainCorrect: 'Both assertions are true (4 is even, 7 is not), so execution continues past them and prints the success message.'
          },
          {
            type: 'write_code', title: 'Write your own tests',
            prompt: 'Given the function below, write two assert statements that check <code>is_palindrome("level") == True</code> and <code>is_palindrome("python") == False</code>. Then print <code>"All good"</code> if both pass.',
            starterCode: 'def is_palindrome(word):\n    return word == word[::-1]\n\n# write your asserts here\n',
            expectedOutput: 'All good',
            solutionCode: 'def is_palindrome(word):\n    return word == word[::-1]\n\nassert is_palindrome("level") == True\nassert is_palindrome("python") == False\nprint("All good")',
            hints: ['assert is_palindrome("level") == True', 'If both asserts pass without raising, print the success message.']
          }
        ]
      }
    ],
    boss: {
      worldId: 'w14', title: 'The Architect\'s Trial', intro: 'Prove your code isn\'t just working — it\'s well-built, testable, and maintainable.',
      xpReward: 130,
      questions: [
        { type: 'mcq', prompt: 'What does assert do when its condition is False?', options: [{ id: 'a', text: 'Raises an AssertionError' }, { id: 'b', text: 'Silently continues' }, { id: 'c', text: 'Prints a warning only' }, { id: 'd', text: 'Fixes the bug automatically' }], correctId: 'a' },
        { type: 'predict_output', prompt: 'What prints?', code: 'def add(a, b):\n    return a + b\nassert add(1, 1) == 2\nprint("ok")', options: [{ id: 'a', text: 'ok' }, { id: 'b', text: 'AssertionError' }, { id: 'c', text: 'Nothing' }, { id: 'd', text: '2' }], correctId: 'a' },
        { type: 'mcq', prompt: 'Why split a program into multiple modules?', options: [{ id: 'a', text: 'Organizes code by responsibility, easier to maintain' }, { id: 'b', text: 'It makes the program run faster' }, { id: 'c', text: 'Python requires it after 50 lines' }, { id: 'd', text: 'It disables error messages' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Write assert for double(4) == 8 given def double(n): return n * 2, then print "pass"', starterCode: 'def double(n):\n    return n * 2\n', expectedOutput: 'pass', solutionCode: 'def double(n):\n    return n * 2\n\nassert double(4) == 8\nprint("pass")' }
      ]
    },
    exam: {
      worldId: 'w14', title: 'World 14 Final Exam: Real Projects', intro: 'Combine everything: data, files, functions, and tests.',
      passingPct: 70, xpReward: 170,
      questions: [
        { type: 'mcq', prompt: 'Which format is most natural for saving a list of dictionaries to disk?', options: [{ id: 'a', text: 'JSON' }, { id: 'b', text: 'A single int' }, { id: 'c', text: 'A lambda' }, { id: 'd', text: 'A tuple only' }], correctId: 'a' },
        { type: 'predict_output', prompt: 'What prints?', code: 'def greet(name):\n    return f"Hi {name}"\nassert greet("Zed") == "Hi Zed"\nprint("done")', options: [{ id: 'a', text: 'done' }, { id: 'b', text: 'AssertionError' }, { id: 'c', text: 'Hi Zed' }, { id: 'd', text: 'Nothing' }], correctId: 'a' },
        { type: 'mcq', prompt: 'What is the purpose of a unit test?', options: [{ id: 'a', text: 'Verify a function behaves correctly for known inputs' }, { id: 'b', text: 'Make code run in parallel' }, { id: 'c', text: 'Automatically fix bugs' }, { id: 'd', text: 'Replace comments' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Write function total(prices) returning sum(prices). Assert total([1,2,3]) == 6, then print "verified"', starterCode: '', expectedOutput: 'verified', solutionCode: 'def total(prices):\n    return sum(prices)\n\nassert total([1, 2, 3]) == 6\nprint("verified")' },
        { type: 'mcq', prompt: 'What is "clean code" primarily concerned with?', options: [{ id: 'a', text: 'Readability and maintainability, not just correctness' }, { id: 'b', text: 'Making code as short as physically possible' }, { id: 'c', text: 'Removing all functions' }, { id: 'd', text: 'Avoiding variables entirely' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Save {"score": 10} to a file with json.dump, reload it, print loaded["score"] + 5', starterCode: 'import json\n', expectedOutput: '15', solutionCode: 'import json\nwith open("s.json", "w") as f:\n    json.dump({"score": 10}, f)\nwith open("s.json") as f:\n    loaded = json.load(f)\nprint(loaded["score"] + 5)' }
      ]
    }
  });
})(window);
