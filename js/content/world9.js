(function (global) {
  'use strict';
  global.__PF_WORLDS__ = global.__PF_WORLDS__ || [];

  global.__PF_WORLDS__.push({
    id: 'w9', order: 9, title: 'Modules', subtitle: 'Don\'t reinvent the wheel',
    icon: 'package', color: '#22c1a3',
    description: 'Import Python\'s standard library, understand pip and virtual environments, and organize your own code into modules.',
    lessons: [
      {
        id: 'w9-l1', worldId: 'w9', title: 'import & the Standard Library', subtitle: 'Code other people already wrote',
        xpReward: 26, difficulty: 2, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'Borrowing pre-built tools',
            body: [
              'A <strong>module</strong> is just a Python file full of reusable functions and values. <code>import module_name</code> makes everything inside it available via <code>module_name.thing</code>.',
              'Python ships with a huge <strong>standard library</strong> — modules already installed and ready to use: <code>math</code>, <code>random</code>, <code>datetime</code>, <code>json</code>, and many more.',
              'You can also import just one specific piece with <code>from module import thing</code>, or rename a module on import with <code>import module as alias</code>.'
            ],
            code: 'import random\nprint(random.randint(1, 6))'
          },
          {
            type: 'example', title: 'from ... import ...',
            body: ['Importing a specific name lets you use it directly without the module prefix.'],
            code: 'from math import sqrt\nprint(sqrt(25))',
            output: '5.0'
          },
          {
            type: 'mcq', title: 'Quick check',
            prompt: 'Which statement imports only the sqrt function from the math module?',
            options: [
              { id: 'a', text: 'import math.sqrt' },
              { id: 'b', text: 'from math import sqrt' },
              { id: 'c', text: 'include sqrt from math' },
              { id: 'd', text: 'import sqrt' }
            ],
            correctId: 'b',
            explainCorrect: 'from module import name pulls in just that one function directly.'
          },
          {
            type: 'write_code', title: 'Random practice',
            prompt: 'Import the <code>random</code> module and use <code>random.seed(1)</code> then print <code>random.randint(1, 10)</code> (seeding makes the result reproducible so it can be checked).',
            starterCode: '',
            expectedOutput: '3',
            solutionCode: 'import random\nrandom.seed(1)\nprint(random.randint(1, 10))',
            hints: ['random.seed(1) must run before randint() so results are reproducible.']
          }
        ]
      },
      {
        id: 'w9-l2', worldId: 'w9', title: 'pip, Packages & Virtual Environments', subtitle: 'Installing code from outside the standard library',
        xpReward: 26, difficulty: 2, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'The wider Python ecosystem',
            body: [
              'Beyond the standard library, the Python community publishes hundreds of thousands of <strong>packages</strong> on PyPI (the Python Package Index) — things like <code>requests</code> for HTTP, <code>numpy</code> for math, <code>flask</code> for web apps.',
              'You install them on your own computer with <strong>pip</strong>, Python\'s package manager, from a terminal: <code>pip install requests</code>. (This runs on your computer\'s terminal, not inside this browser editor.)',
              'A <strong>virtual environment</strong> (<code>python -m venv venv</code>, then activate it) creates an isolated set of installed packages per-project, so different projects can depend on different package versions without conflicting.'
            ],
            code: '# In a real terminal (not this browser):\n# python -m venv venv\n# source venv/bin/activate   (Mac/Linux)\n# venv\\Scripts\\activate      (Windows)\n# pip install requests'
          },
          {
            type: 'example', title: 'Why virtual environments matter',
            body: ['Without one, installing package version 2.0 for Project B could silently break Project A, which needed version 1.0. A fresh venv per project avoids that entirely.'],
            code: '# Project A\'s venv: requests==1.0\n# Project B\'s venv: requests==2.0\n# Both work fine, completely isolated from each other',
            output: '(conceptual — no output, this is about environment isolation)'
          },
          {
            type: 'mcq', title: 'Quick check',
            prompt: 'What command installs the "requests" package using pip?',
            options: [
              { id: 'a', text: 'pip get requests' },
              { id: 'b', text: 'pip install requests' },
              { id: 'c', text: 'python install requests' },
              { id: 'd', text: 'import requests --install' }
            ],
            correctId: 'b',
            explainCorrect: 'pip install <package-name> is the standard way to install a third-party package.'
          },
          {
            type: 'match', title: 'Match the term',
            prompt: 'Match each tool to what it does.',
            pairs: [
              { left: 'pip', right: 'Installs third-party packages' },
              { left: 'PyPI', right: 'The public index of Python packages' },
              { left: 'venv', right: 'Creates an isolated environment per project' },
              { left: 'import', right: 'Loads a module into your current file' }
            ]
          },
          {
            type: 'write_code', title: 'Standard library practice',
            prompt: 'Import <code>datetime</code> and print <code>datetime.date(2024, 1, 1)</code> — this doesn\'t need pip since datetime ships with Python.',
            starterCode: '',
            expectedOutput: '2024-01-01',
            solutionCode: 'import datetime\nprint(datetime.date(2024, 1, 1))',
            hints: ['datetime.date(year, month, day) creates a date object that prints as YYYY-MM-DD.']
          }
        ]
      },
      {
        id: 'w9-l3', worldId: 'w9', title: 'Building Your Own Module', subtitle: 'Organize code across files',
        xpReward: 28, difficulty: 3, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'Any .py file is a module',
            body: [
              'If you save functions in a file called <code>helpers.py</code>, any other file in the same folder can use them with <code>import helpers</code>, then call <code>helpers.some_function()</code>.',
              'This is how real projects stay organized: instead of one giant file, related functions live together in their own module, and your main program imports what it needs.',
              'A file guarded by <code>if __name__ == "__main__":</code> only runs its top-level code when executed directly — not when imported by another file. This is standard practice for reusable modules.'
            ],
            code: '# helpers.py\ndef shout(text):\n    return text.upper() + "!"\n\n# main.py\n# import helpers\n# print(helpers.shout("ready"))'
          },
          {
            type: 'example', title: 'The __name__ guard',
            body: ['This pattern lets a file work both as a standalone script and as an importable module without surprising side effects.'],
            code: 'def main():\n    print("Running as a script")\n\nif __name__ == "__main__":\n    main()',
            output: 'Running as a script'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'This whole file is being run directly (not imported). What prints?',
            code: 'def greet():\n    return "hi"\n\nif __name__ == "__main__":\n    print(greet())',
            options: [{ id: 'a', text: 'hi' }, { id: 'b', text: 'Nothing prints' }, { id: 'c', text: '__main__' }, { id: 'd', text: 'Error' }],
            correctId: 'a',
            explainCorrect: 'When a file runs directly, Python sets __name__ to "__main__", so the guard condition is True and greet() executes.'
          },
          {
            type: 'write_code', title: 'Simulate a module pattern',
            prompt: 'Define a function <code>area(w, h)</code> that returns <code>w * h</code>. Then, using an <code>if __name__ == "__main__":</code> guard, call <code>area(4, 5)</code> and print the result.',
            starterCode: '',
            expectedOutput: '20',
            solutionCode: 'def area(w, h):\n    return w * h\n\nif __name__ == "__main__":\n    print(area(4, 5))',
            hints: ['Define the function first, then use the __name__ guard to call and print it.']
          }
        ]
      }
    ],
    boss: {
      worldId: 'w9', title: 'The Dependency Djinn', intro: 'The Djinn hoards packages. Prove you know how modules, pip, and imports fit together.',
      xpReward: 90,
      questions: [
        { type: 'mcq', prompt: 'Which command installs a third-party package?', options: [{ id: 'a', text: 'pip install <name>' }, { id: 'b', text: 'import <name>' }, { id: 'c', text: 'python get <name>' }, { id: 'd', text: 'venv install <name>' }], correctId: 'a' },
        { type: 'predict_output', prompt: 'What prints?', code: 'from math import pi\nprint(round(pi, 2))', options: [{ id: 'a', text: '3.14' }, { id: 'b', text: '3.1' }, { id: 'c', text: 'pi' }, { id: 'd', text: 'Error' }], correctId: 'a' },
        { type: 'mcq', prompt: 'What is the purpose of a virtual environment?', options: [{ id: 'a', text: 'Isolate dependencies per project' }, { id: 'b', text: 'Make code run faster' }, { id: 'c', text: 'Encrypt your code' }, { id: 'd', text: 'Replace pip entirely' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Import math and print math.floor(9.9)', starterCode: '', expectedOutput: '9', solutionCode: 'import math\nprint(math.floor(9.9))' }
      ]
    },
    exam: {
      worldId: 'w9', title: 'World 9 Final Exam: Modules', intro: 'Show you can import, install, and organize code across files.',
      passingPct: 70, xpReward: 130,
      questions: [
        { type: 'mcq', prompt: 'Which keyword brings a module\'s code into your file?', options: [{ id: 'a', text: 'include' }, { id: 'b', text: 'import' }, { id: 'c', text: 'require' }, { id: 'd', text: 'using' }], correctId: 'b' },
        { type: 'mcq', prompt: 'Where do third-party Python packages typically come from?', options: [{ id: 'a', text: 'PyPI, installed via pip' }, { id: 'b', text: 'They come pre-installed always' }, { id: 'c', text: 'They must be written by hand' }, { id: 'd', text: 'They only exist for Java' }], correctId: 'a' },
        { type: 'predict_output', prompt: 'What prints?', code: 'import math as m\nprint(m.floor(3.9))', options: [{ id: 'a', text: '3' }, { id: 'b', text: '4' }, { id: 'c', text: '3.9' }, { id: 'd', text: 'Error' }], correctId: 'a' },
        { type: 'mcq', prompt: 'Why use a virtual environment?', options: [{ id: 'a', text: 'To isolate a project\'s dependencies from others' }, { id: 'b', text: 'To make Python run in the browser' }, { id: 'c', text: 'To avoid writing functions' }, { id: 'd', text: 'It is required to use print()' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Import random, seed it with 5, print random.randint(1, 100)', starterCode: '', expectedOutput: '80', solutionCode: 'import random\nrandom.seed(5)\nprint(random.randint(1, 100))' },
        { type: 'mcq', prompt: 'What does if __name__ == "__main__": guard against?', options: [{ id: 'a', text: 'Code running unexpectedly when the file is imported elsewhere' }, { id: 'b', text: 'Syntax errors' }, { id: 'c', text: 'Infinite loops' }, { id: 'd', text: 'Missing return statements' }], correctId: 'a' }
      ]
    }
  });
})(window);
