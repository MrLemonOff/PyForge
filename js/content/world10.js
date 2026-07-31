(function (global) {
  'use strict';
  global.__PF_WORLDS__ = global.__PF_WORLDS__ || [];

  global.__PF_WORLDS__.push({
    id: 'w10', order: 10, title: 'Files', subtitle: 'Data that outlives your program',
    icon: 'folder-open', color: '#e0a52c',
    description: 'Read and write text files safely, and store structured data with JSON.',
    lessons: [
      {
        id: 'w10-l1', worldId: 'w10', title: 'Reading Files', subtitle: 'open(), read(), and the with statement',
        xpReward: 26, difficulty: 2, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'Opening a file safely',
            body: [
              'The <code>with open(path, "r") as f:</code> pattern opens a file for reading and automatically closes it when the block ends — even if an error happens inside.',
              '<code>f.read()</code> returns the entire file as one string. <code>f.readlines()</code> returns a list of lines. Looping <code>for line in f:</code> reads one line at a time — the most memory-efficient option for big files.',
              'Always prefer <code>with</code> over manually calling <code>f.close()</code> — it\'s the standard, safest way to work with files in Python.'
            ],
            code: 'with open("notes.txt", "w") as f:\n    f.write("Hello file!")\n\nwith open("notes.txt", "r") as f:\n    content = f.read()\n    print(content)'
          },
          {
            type: 'example', title: 'Reading line by line',
            body: ['Looping directly over a file object gives you each line, including the trailing newline character — .strip() cleans that up.'],
            code: 'with open("todo.txt", "w") as f:\n    f.write("wash\\ncook\\nclean")\n\nwith open("todo.txt", "r") as f:\n    for line in f:\n        print(line.strip())',
            output: 'wash\ncook\nclean'
          },
          {
            type: 'mcq', title: 'Quick check',
            prompt: 'What does the <code>with</code> statement guarantee when working with files?',
            options: [
              { id: 'a', text: 'The file is automatically closed when the block ends' },
              { id: 'b', text: 'The file contents are automatically printed' },
              { id: 'c', text: 'The file can never contain errors' },
              { id: 'd', text: 'It makes reading faster than open() alone' }
            ],
            correctId: 'a',
            explainCorrect: 'with handles closing the file for you, even if an exception occurs inside the block.'
          },
          {
            type: 'write_code', title: 'Write then read',
            prompt: 'Write the text <code>"Forge online"</code> to a file called <code>status.txt</code>, then open it again and print its contents.',
            starterCode: '',
            expectedOutput: 'Forge online',
            solutionCode: 'with open("status.txt", "w") as f:\n    f.write("Forge online")\n\nwith open("status.txt", "r") as f:\n    print(f.read())',
            hints: ['Use "w" mode to write, then a separate with block using "r" mode to read.']
          }
        ]
      },
      {
        id: 'w10-l2', worldId: 'w10', title: 'Writing Files', subtitle: 'Overwrite vs. append',
        xpReward: 26, difficulty: 2, estMinutes: 5,
        stages: [
          {
            type: 'concept', title: 'Two writing modes',
            body: [
              'Mode <code>"w"</code> creates the file if it doesn\'t exist, or completely <strong>overwrites</strong> it if it does — previous contents are lost.',
              'Mode <code>"a"</code> (append) adds new text to the <strong>end</strong> of the file, keeping whatever was already there.',
              '<code>f.write(text)</code> writes exactly the string you give it — unlike print(), it does not add a newline automatically, so you often need to include <code>\\n</code> yourself.'
            ],
            code: 'with open("log.txt", "w") as f:\n    f.write("Line 1\\n")\n\nwith open("log.txt", "a") as f:\n    f.write("Line 2\\n")'
          },
          {
            type: 'example', title: 'Append keeps history',
            body: ['Because the second open uses "a", the earlier "Line 1" is preserved and "Line 2" is added after it.'],
            code: 'with open("log.txt", "w") as f:\n    f.write("Line 1\\n")\nwith open("log.txt", "a") as f:\n    f.write("Line 2\\n")\nwith open("log.txt") as f:\n    print(f.read())',
            output: 'Line 1\nLine 2'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What ends up in the file after this runs?',
            code: 'with open("data.txt", "w") as f:\n    f.write("first")\nwith open("data.txt", "w") as f:\n    f.write("second")\nwith open("data.txt") as f:\n    print(f.read())',
            options: [{ id: 'a', text: 'first' }, { id: 'b', text: 'second' }, { id: 'c', text: 'firstsecond' }, { id: 'd', text: 'Error' }],
            correctId: 'b',
            explainCorrect: 'The second "w" open completely overwrites the file, discarding "first" entirely.'
          },
          {
            type: 'write_code', title: 'Append practice',
            prompt: 'Write <code>"apple\\n"</code> to <code>cart.txt</code> using <code>"w"</code> mode, then append <code>"banana\\n"</code> using <code>"a"</code> mode. Then read and print the whole file (expected two lines: apple then banana).',
            starterCode: '',
            expectedOutput: 'apple\nbanana',
            solutionCode: 'with open("cart.txt", "w") as f:\n    f.write("apple\\n")\nwith open("cart.txt", "a") as f:\n    f.write("banana\\n")\nwith open("cart.txt") as f:\n    print(f.read().strip())',
            hints: ['Use "w" for the first write, "a" for the second.', 'print(f.read().strip()) avoids a trailing blank line in the output.']
          }
        ]
      },
      {
        id: 'w10-l3', worldId: 'w10', title: 'JSON: Read & Write', subtitle: 'Structured data as text',
        xpReward: 28, difficulty: 3, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'JSON bridges Python and the web',
            body: [
              '<strong>JSON</strong> (JavaScript Object Notation) is a text format for structured data that looks almost identical to Python dictionaries and lists. It\'s the standard format for web APIs, config files, and saving structured data to disk.',
              'The built-in <code>json</code> module converts between Python objects and JSON text: <code>json.dumps(obj)</code> turns a Python object into a JSON string, and <code>json.loads(text)</code> turns JSON text back into Python objects.',
              'To work directly with files, use <code>json.dump(obj, file)</code> to write and <code>json.load(file)</code> to read — no manual string conversion needed.'
            ],
            code: 'import json\ndata = {"name": "Astra", "level": 12}\ntext = json.dumps(data)\nprint(text)'
          },
          {
            type: 'example', title: 'Saving and loading a file',
            body: ['This is exactly how real applications persist settings or player data between runs.'],
            code: 'import json\n\nplayer = {"name": "Zed", "score": 99}\nwith open("player.json", "w") as f:\n    json.dump(player, f)\n\nwith open("player.json", "r") as f:\n    loaded = json.load(f)\nprint(loaded["name"], loaded["score"])',
            output: 'Zed 99'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'import json\ntext = \'{"active": true, "count": 3}\'\ndata = json.loads(text)\nprint(data["count"] + 1)',
            options: [{ id: 'a', text: '4' }, { id: 'b', text: '3' }, { id: 'c', text: 'Error' }, { id: 'd', text: '"3" + 1' }],
            correctId: 'a',
            explainCorrect: 'json.loads converts the JSON text into a real Python dict, with count as an actual int — so 3 + 1 = 4.'
          },
          {
            type: 'write_code', title: 'Save and reload',
            prompt: 'Create a dict <code>settings = {"volume": 80, "difficulty": "hard"}</code>. Save it to <code>settings.json</code> with <code>json.dump</code>, then load it back and print <code>loaded["difficulty"]</code>.',
            starterCode: 'import json\n',
            expectedOutput: 'hard',
            solutionCode: 'import json\nsettings = {"volume": 80, "difficulty": "hard"}\nwith open("settings.json", "w") as f:\n    json.dump(settings, f)\nwith open("settings.json") as f:\n    loaded = json.load(f)\nprint(loaded["difficulty"])',
            hints: ['json.dump(obj, f) writes; json.load(f) reads.']
          }
        ]
      }
    ],
    boss: {
      worldId: 'w10', title: 'The Archive Keeper', intro: 'Guardian of every saved file. Prove you can read, write, and serialize data correctly.',
      xpReward: 95,
      questions: [
        { type: 'mcq', prompt: 'Which mode overwrites a file\'s existing contents?', options: [{ id: 'a', text: '"r"' }, { id: 'b', text: '"w"' }, { id: 'c', text: '"a"' }, { id: 'd', text: '"x+"' }], correctId: 'b' },
        { type: 'mcq', prompt: 'What does json.dumps() do?', options: [{ id: 'a', text: 'Converts a Python object to a JSON string' }, { id: 'b', text: 'Deletes a JSON file' }, { id: 'c', text: 'Converts JSON text into a dict' }, { id: 'd', text: 'Prints a file to the console' }], correctId: 'a' },
        { type: 'mcq', prompt: 'What does the with statement guarantee?', options: [{ id: 'a', text: 'The file is closed automatically' }, { id: 'b', text: 'The file is read twice' }, { id: 'c', text: 'The file is deleted after use' }, { id: 'd', text: 'Nothing special' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Write "gg" to win.txt then read and print it', starterCode: '', expectedOutput: 'gg', solutionCode: 'with open("win.txt", "w") as f:\n    f.write("gg")\nwith open("win.txt") as f:\n    print(f.read())' }
      ]
    },
    exam: {
      worldId: 'w10', title: 'World 10 Final Exam: Files', intro: 'Show you can persist and reload data safely.',
      passingPct: 70, xpReward: 135,
      questions: [
        { type: 'mcq', prompt: 'Which mode appends to a file instead of overwriting it?', options: [{ id: 'a', text: '"w"' }, { id: 'b', text: '"r"' }, { id: 'c', text: '"a"' }, { id: 'd', text: '"o"' }], correctId: 'c' },
        { type: 'mcq', prompt: 'Which function reads JSON from an open file object?', options: [{ id: 'a', text: 'json.load(f)' }, { id: 'b', text: 'json.loads(f)' }, { id: 'c', text: 'json.read(f)' }, { id: 'd', text: 'f.json()' }], correctId: 'a' },
        { type: 'predict_output', prompt: 'What prints?', code: 'with open("a.txt", "w") as f:\n    f.write("hi")\nwith open("a.txt") as f:\n    print(f.read())', options: [{ id: 'a', text: 'hi' }, { id: 'b', text: 'Error' }, { id: 'c', text: 'None' }, { id: 'd', text: 'a.txt' }], correctId: 'a' },
        { type: 'mcq', prompt: 'Why prefer with open(...) over manual open()/close()?', options: [{ id: 'a', text: 'It closes the file automatically, even on errors' }, { id: 'b', text: 'It reads files faster' }, { id: 'c', text: 'It is required for JSON files' }, { id: 'd', text: 'It prevents typos' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Save {"ok": True} to r.json with json.dump, reload it, print loaded["ok"]', starterCode: 'import json\n', expectedOutput: 'True', solutionCode: 'import json\nwith open("r.json", "w") as f:\n    json.dump({"ok": True}, f)\nwith open("r.json") as f:\n    loaded = json.load(f)\nprint(loaded["ok"])' },
        { type: 'mcq', prompt: 'What data format is nearly identical in structure to JSON?', options: [{ id: 'a', text: 'Python dicts and lists' }, { id: 'b', text: 'Python sets only' }, { id: 'c', text: 'Python tuples only' }, { id: 'd', text: 'CSV files' }], correctId: 'a' }
      ]
    }
  });
})(window);
