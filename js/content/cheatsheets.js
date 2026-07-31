(function (global) {
  'use strict';

  global.__PF_CHEATSHEETS__ = [
    {
      id: 'cs-basics', title: 'Basics & Syntax', icon: 'terminal-square',
      entries: [
        { term: 'Print output', syntax: 'print("Hello")', desc: 'Displays text or values on screen.' },
        { term: 'Comment', syntax: '# this is ignored', desc: 'Everything after # on the line is ignored by Python.' },
        { term: 'Multi-line string', syntax: '"""\\nline1\\nline2\\n"""', desc: 'Triple quotes span multiple lines, often used for docstrings.' },
        { term: 'Get input', syntax: 'name = input("Name: ")', desc: 'Reads a line of text typed by the user; always returns a string.' }
      ]
    },
    {
      id: 'cs-variables', title: 'Variables & Types', icon: 'box',
      entries: [
        { term: 'Assign a variable', syntax: 'x = 5', desc: 'Creates or updates a variable named x.' },
        { term: 'Multiple assignment', syntax: 'a, b, c = 1, 2, 3', desc: 'Assigns several variables in one line.' },
        { term: 'Check a type', syntax: 'type(x)', desc: 'Returns the type of a value: int, float, str, bool, etc.' },
        { term: 'Convert types', syntax: 'int("5"), float("5.2"), str(5)', desc: 'Converts a value between int, float, and str.' },
        { term: 'Constant convention', syntax: 'MAX_SPEED = 120', desc: 'ALL_CAPS signals "don\'t reassign this" by convention.' }
      ]
    },
    {
      id: 'cs-operators', title: 'Operators', icon: 'plus',
      entries: [
        { term: 'Arithmetic', syntax: '+  -  *  /  //  %  **', desc: 'Add, subtract, multiply, divide, floor divide, modulo, power.' },
        { term: 'Comparison', syntax: '==  !=  <  >  <=  >=', desc: 'Compare two values, result is True or False.' },
        { term: 'Logical', syntax: 'and  or  not', desc: 'Combine or invert boolean conditions.' },
        { term: 'Augmented assignment', syntax: 'x += 1   x -= 1   x *= 2', desc: 'Shorthand for x = x + 1, x = x - 1, x = x * 2.' }
      ]
    },
    {
      id: 'cs-strings', title: 'Strings', icon: 'quote',
      entries: [
        { term: 'Index / slice', syntax: 's[0], s[-1], s[1:4], s[::-1]', desc: 'Access characters or ranges; [::-1] reverses a string.' },
        { term: 'f-string', syntax: 'f"{name} is {age}"', desc: 'Embeds variables/expressions directly inside text.' },
        { term: 'Common methods', syntax: '.upper() .lower() .strip() .replace(a,b) .split()', desc: 'Case conversion, whitespace trimming, substitution, splitting into a list.' },
        { term: 'Format numbers', syntax: 'f"{price:.2f}"', desc: 'Forces exactly 2 decimal places when formatting.' },
        { term: 'Length', syntax: 'len(s)', desc: 'Number of characters in a string.' }
      ]
    },
    {
      id: 'cs-conditions', title: 'Conditions', icon: 'split',
      entries: [
        { term: 'if / elif / else', syntax: 'if x > 0:\n    ...\nelif x == 0:\n    ...\nelse:\n    ...', desc: 'Branches execution based on conditions, checked top to bottom.' },
        { term: 'Ternary expression', syntax: 'label = "yes" if ok else "no"', desc: 'One-line if/else that produces a value.' }
      ]
    },
    {
      id: 'cs-loops', title: 'Loops', icon: 'repeat',
      entries: [
        { term: 'while loop', syntax: 'while condition:\n    ...', desc: 'Repeats while the condition stays True.' },
        { term: 'for loop', syntax: 'for item in iterable:\n    ...', desc: 'Repeats once per item in a sequence.' },
        { term: 'range()', syntax: 'range(5), range(1,5), range(0,10,2)', desc: 'Generates a sequence of numbers to loop over.' },
        { term: 'break / continue', syntax: 'break   continue', desc: 'break exits the loop entirely; continue skips to the next iteration.' }
      ]
    },
    {
      id: 'cs-functions', title: 'Functions', icon: 'function-square',
      entries: [
        { term: 'Define a function', syntax: 'def name(param):\n    return value', desc: 'Creates a reusable, named block of code.' },
        { term: 'Default argument', syntax: 'def greet(name="friend"):', desc: 'Used automatically if the caller omits that argument.' },
        { term: '*args / **kwargs', syntax: 'def f(*args, **kwargs):', desc: 'Collects extra positional args into a tuple, extra keyword args into a dict.' },
        { term: 'Lambda', syntax: 'square = lambda x: x * x', desc: 'A tiny, unnamed one-line function.' }
      ]
    },
    {
      id: 'cs-collections', title: 'Collections', icon: 'layers',
      entries: [
        { term: 'List', syntax: '[1, 2, 3]', desc: 'Ordered, changeable collection. .append(), .remove(), .sort()' },
        { term: 'Tuple', syntax: '(1, 2, 3)', desc: 'Ordered, immutable collection.' },
        { term: 'Set', syntax: '{1, 2, 3}', desc: 'Unordered collection of unique values. Supports | & -' },
        { term: 'Dictionary', syntax: '{"key": "value"}', desc: 'Key-value pairs. .keys() .values() .items()' },
        { term: 'List comprehension', syntax: '[x * 2 for x in range(5) if x > 0]', desc: 'Builds a list in one line, optionally filtered.' }
      ]
    },
    {
      id: 'cs-modules', title: 'Modules & pip', icon: 'package',
      entries: [
        { term: 'Import a module', syntax: 'import math\nfrom math import sqrt\nimport math as m', desc: 'Three ways to bring in a module\'s code.' },
        { term: 'Install a package', syntax: 'pip install requests', desc: 'Run in your terminal (not this browser) to install third-party packages.' },
        { term: 'Virtual environment', syntax: 'python -m venv venv', desc: 'Creates an isolated set of packages for one project.' },
        { term: 'Script guard', syntax: 'if __name__ == "__main__":', desc: 'Runs code only when the file is executed directly, not when imported.' }
      ]
    },
    {
      id: 'cs-files', title: 'Files & JSON', icon: 'folder-open',
      entries: [
        { term: 'Read a file', syntax: 'with open("f.txt") as f:\n    text = f.read()', desc: 'Safely opens and auto-closes a file for reading.' },
        { term: 'Write a file', syntax: 'with open("f.txt", "w") as f:\n    f.write("hi")', desc: '"w" overwrites; "a" appends instead.' },
        { term: 'Save JSON', syntax: 'json.dump(data, f)', desc: 'Writes a Python object as JSON to an open file.' },
        { term: 'Load JSON', syntax: 'data = json.load(f)', desc: 'Reads JSON from an open file back into Python objects.' }
      ]
    },
    {
      id: 'cs-errors', title: 'Errors', icon: 'bug',
      entries: [
        { term: 'Try/except', syntax: 'try:\n    ...\nexcept ValueError:\n    ...', desc: 'Catches a specific exception type instead of crashing.' },
        { term: 'Finally', syntax: 'finally:\n    ...', desc: 'Always runs, whether or not an exception occurred.' },
        { term: 'Raise', syntax: 'raise ValueError("message")', desc: 'Deliberately triggers an exception.' },
        { term: 'Custom exception', syntax: 'class MyError(Exception): pass', desc: 'Defines your own exception type for clearer error handling.' }
      ]
    },
    {
      id: 'cs-oop', title: 'OOP', icon: 'shapes',
      entries: [
        { term: 'Define a class', syntax: 'class Player:\n    def __init__(self, name):\n        self.name = name', desc: '__init__ runs automatically when creating a new instance.' },
        { term: 'Method', syntax: 'def take_damage(self, n):\n    self.hp -= n', desc: 'self refers to the specific instance the method is called on.' },
        { term: 'Inheritance', syntax: 'class Mage(Character):\n    def __init__(self, name):\n        super().__init__(name)', desc: 'Mage reuses and extends Character\'s behavior.' },
        { term: '__str__', syntax: 'def __str__(self):\n    return f"Player({self.name})"', desc: 'Controls what print(obj) displays.' }
      ]
    },
    {
      id: 'cs-advanced', title: 'Advanced Python', icon: 'cpu',
      entries: [
        { term: 'Decorator', syntax: '@my_decorator\ndef func(): ...', desc: 'Wraps a function with extra behavior without changing its code.' },
        { term: 'map / filter', syntax: 'map(func, items)\nfilter(func, items)', desc: 'Apply a function to every item, or keep only matching items.' },
        { term: 'Recursion', syntax: 'def f(n):\n    if n <= 1: return 1\n    return n * f(n - 1)', desc: 'A function that calls itself, with a base case to stop.' },
        { term: 'Generator', syntax: 'def gen():\n    yield 1\n    yield 2', desc: 'Produces values lazily, one at a time, pausing between each.' },
        { term: 'Async/await', syntax: 'async def f():\n    await asyncio.sleep(1)', desc: 'Cooperative concurrency — pauses at await without blocking other tasks.' }
      ]
    }
  ];
})(window);
