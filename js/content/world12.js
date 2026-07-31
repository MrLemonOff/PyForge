(function (global) {
  'use strict';
  global.__PF_WORLDS__ = global.__PF_WORLDS__ || [];

  global.__PF_WORLDS__.push({
    id: 'w12', order: 12, title: 'OOP', subtitle: 'Model the world with objects',
    icon: 'shapes', color: '#9b59f5',
    description: 'Design your own data types: classes, objects, methods, inheritance, and the dunder methods that make objects feel native.',
    lessons: [
      {
        id: 'w12-l1', worldId: 'w12', title: 'Classes & Objects', subtitle: 'Blueprints and instances',
        xpReward: 28, difficulty: 2, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'A class is a blueprint',
            body: [
              'A <code>class</code> defines a new type of object — a blueprint describing what data and behavior every instance of it will have.',
              'The special method <code>__init__</code> runs automatically when you create a new instance, and is where you set up its starting data (called <strong>attributes</strong>).',
              'You create (or "instantiate") an object by calling the class like a function: <code>player = Player("Astra")</code>. Each instance has its own independent copy of the attributes.'
            ],
            code: 'class Player:\n    def __init__(self, name):\n        self.name = name\n        self.hp = 100\n\np1 = Player("Astra")\nprint(p1.name, p1.hp)'
          },
          {
            type: 'example', title: 'Each instance is independent',
            body: ['Creating a second Player doesn\'t affect the first — every instance keeps its own separate attributes.'],
            code: 'class Player:\n    def __init__(self, name):\n        self.name = name\n        self.hp = 100\n\np1 = Player("Astra")\np2 = Player("Zed")\np1.hp = 50\nprint(p1.hp, p2.hp)',
            output: '50 100'
          },
          {
            type: 'mcq', title: 'Quick check',
            prompt: 'Which special method runs automatically when a new object is created?',
            options: [{ id: 'a', text: '__init__' }, { id: 'b', text: '__new__object__' }, { id: 'c', text: 'start()' }, { id: 'd', text: '__create__' }],
            correctId: 'a',
            explainCorrect: '__init__ is called automatically right after a new instance is created, to set up its initial attributes.'
          },
          {
            type: 'write_code', title: 'Define your first class',
            prompt: 'Define a class <code>Dog</code> with <code>__init__(self, name)</code> that sets <code>self.name = name</code>. Create a Dog named <code>"Rex"</code> and print <code>rex.name</code>.',
            starterCode: '',
            expectedOutput: 'Rex',
            solutionCode: 'class Dog:\n    def __init__(self, name):\n        self.name = name\n\nrex = Dog("Rex")\nprint(rex.name)',
            hints: ['class Dog: then def __init__(self, name): self.name = name']
          }
        ]
      },
      {
        id: 'w12-l2', worldId: 'w12', title: 'Methods & self', subtitle: 'Giving objects behavior',
        xpReward: 28, difficulty: 2, estMinutes: 6,
        stages: [
          {
            type: 'concept', title: 'Functions that belong to a class',
            body: [
              'A <strong>method</strong> is a function defined inside a class. Every method\'s first parameter is <code>self</code> — it refers to the specific instance the method was called on.',
              'You never pass <code>self</code> yourself; Python fills it in automatically when you call <code>instance.method()</code>.',
              'Inside a method, use <code>self.attribute</code> to read or change that instance\'s own data.'
            ],
            code: 'class Player:\n    def __init__(self, name):\n        self.name = name\n        self.hp = 100\n\n    def take_damage(self, amount):\n        self.hp -= amount\n\np = Player("Astra")\np.take_damage(30)\nprint(p.hp)'
          },
          {
            type: 'example', title: 'Methods can return values too',
            body: ['A method works just like a regular function, but automatically has access to that instance\'s attributes via self.'],
            code: 'class Rectangle:\n    def __init__(self, w, h):\n        self.w = w\n        self.h = h\n\n    def area(self):\n        return self.w * self.h\n\nr = Rectangle(4, 5)\nprint(r.area())',
            output: '20'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'class Counter:\n    def __init__(self):\n        self.count = 0\n    def increment(self):\n        self.count += 1\n\nc = Counter()\nc.increment()\nc.increment()\nprint(c.count)',
            options: [{ id: 'a', text: '0' }, { id: 'b', text: '1' }, { id: 'c', text: '2' }, { id: 'd', text: 'Error' }],
            correctId: 'c',
            explainCorrect: 'increment() is called twice, each time adding 1 to self.count, ending at 2.'
          },
          {
            type: 'write_code', title: 'Add a method',
            prompt: 'Add a method <code>heal(self, amount)</code> to the Player class below that increases self.hp by amount. Create a player with 50 hp, heal by 20, and print hp.',
            starterCode: 'class Player:\n    def __init__(self, hp):\n        self.hp = hp\n\n    # add heal method here\n',
            expectedOutput: '70',
            solutionCode: 'class Player:\n    def __init__(self, hp):\n        self.hp = hp\n\n    def heal(self, amount):\n        self.hp += amount\n\np = Player(50)\np.heal(20)\nprint(p.hp)',
            hints: ['def heal(self, amount): self.hp += amount', 'Remember to create the instance and call .heal(20) after defining the method.']
          }
        ]
      },
      {
        id: 'w12-l3', worldId: 'w12', title: 'Inheritance', subtitle: 'Reusing and extending classes',
        xpReward: 30, difficulty: 3, estMinutes: 7,
        stages: [
          {
            type: 'concept', title: 'Building on existing classes',
            body: [
              'A class can <strong>inherit</strong> from another: <code>class Mage(Character):</code> — Mage automatically gets all of Character\'s attributes and methods.',
              'Use <code>super().__init__(...)</code> inside the child\'s <code>__init__</code> to run the parent\'s setup logic too, instead of duplicating it.',
              'A child class can <strong>override</strong> a parent\'s method by simply defining a method with the same name — the child\'s version wins for its instances.'
            ],
            code: 'class Character:\n    def __init__(self, name):\n        self.name = name\n\n    def describe(self):\n        return f"{self.name} the Character"\n\nclass Mage(Character):\n    def describe(self):\n        return f"{self.name} the Mage"\n\nm = Mage("Zed")\nprint(m.describe())'
          },
          {
            type: 'example', title: 'super() reuses parent logic',
            body: ['super().__init__(name) calls Character\'s own __init__ so we don\'t have to repeat self.name = name in Mage.'],
            code: 'class Character:\n    def __init__(self, name):\n        self.name = name\n        self.hp = 100\n\nclass Mage(Character):\n    def __init__(self, name, mana):\n        super().__init__(name)\n        self.mana = mana\n\nm = Mage("Zed", 50)\nprint(m.name, m.hp, m.mana)',
            output: 'Zed 100 50'
          },
          {
            type: 'predict_output', title: 'Predict the output',
            prompt: 'What does this print?',
            code: 'class Animal:\n    def speak(self):\n        return "..."\n\nclass Dog(Animal):\n    def speak(self):\n        return "Woof"\n\nd = Dog()\nprint(d.speak())',
            options: [{ id: 'a', text: '...' }, { id: 'b', text: 'Woof' }, { id: 'c', text: 'Error' }, { id: 'd', text: 'None' }],
            correctId: 'b',
            explainCorrect: 'Dog overrides speak(), so calling it on a Dog instance uses Dog\'s version, not Animal\'s.'
          },
          {
            type: 'write_code', title: 'Extend a class',
            prompt: 'Given the <code>Shape</code> class below, define <code>Square(Shape)</code> that adds a method <code>area(self)</code> returning <code>self.side ** 2</code>. Create a Square with side 5 and print its area.',
            starterCode: 'class Shape:\n    def __init__(self, side):\n        self.side = side\n\n# define Square here\n',
            expectedOutput: '25',
            solutionCode: 'class Shape:\n    def __init__(self, side):\n        self.side = side\n\nclass Square(Shape):\n    def area(self):\n        return self.side ** 2\n\ns = Square(5)\nprint(s.area())',
            hints: ['class Square(Shape): def area(self): return self.side ** 2']
          }
        ]
      },
      {
        id: 'w12-l4', worldId: 'w12', title: 'Dunder Methods & Encapsulation', subtitle: '__str__, __eq__, and private-by-convention',
        xpReward: 30, difficulty: 3, estMinutes: 7,
        stages: [
          {
            type: 'concept', title: 'Making your objects feel built-in',
            body: [
              '"Dunder" methods (double underscore, like <code>__init__</code>) let your objects hook into Python\'s built-in behavior. <code>__str__</code> controls what <code>print(obj)</code> displays. <code>__eq__</code> controls what <code>==</code> does between two instances.',
              'Without <code>__str__</code>, printing an object shows an unhelpful default like <code>&lt;__main__.Player object at 0x...&gt;</code>.',
              'Python has no true "private" attributes, but convention marks them with a leading underscore, like <code>self._balance</code>, signaling "please don\'t touch this directly from outside the class" — this is called <strong>encapsulation</strong>.'
            ],
            code: 'class Player:\n    def __init__(self, name):\n        self.name = name\n\n    def __str__(self):\n        return f"Player({self.name})"\n\np = Player("Astra")\nprint(p)'
          },
          {
            type: 'example', title: '__eq__ customizes comparison',
            body: ['Without __eq__, two different Player instances are never considered equal, even with matching names — __eq__ lets you define what "equal" means for your class.'],
            code: 'class Player:\n    def __init__(self, name):\n        self.name = name\n\n    def __eq__(self, other):\n        return self.name == other.name\n\np1 = Player("Astra")\np2 = Player("Astra")\nprint(p1 == p2)',
            output: 'True'
          },
          {
            type: 'debug_mcq', title: 'Spot the problem',
            prompt: 'This class defines __init__ but printing an instance still shows a cryptic default. What\'s missing?',
            code: 'class Item:\n    def __init__(self, name):\n        self.name = name\n\nprint(Item("Sword"))',
            errorShown: '<__main__.Item object at 0x7f2a10>',
            options: [
              { id: 'a', text: 'The class needs a __str__ method to control how it\'s displayed' },
              { id: 'b', text: 'self.name should be self._name' },
              { id: 'c', text: 'print() cannot show custom objects' },
              { id: 'd', text: '__init__ is spelled wrong' }
            ],
            correctId: 'a',
            explain: 'Without __str__, Python falls back to a generic default representation. Define def __str__(self): return f"Item: {self.name}" to control it.'
          },
          {
            type: 'write_code', title: 'Give it a __str__',
            prompt: 'Given the class below, add a <code>__str__</code> method that returns <code>f"Coin pouch: {self.amount}"</code>. Then create one with amount 250 and print it.',
            starterCode: 'class CoinPouch:\n    def __init__(self, amount):\n        self.amount = amount\n\n    # add __str__ here\n',
            expectedOutput: 'Coin pouch: 250',
            solutionCode: 'class CoinPouch:\n    def __init__(self, amount):\n        self.amount = amount\n\n    def __str__(self):\n        return f"Coin pouch: {self.amount}"\n\npouch = CoinPouch(250)\nprint(pouch)',
            hints: ['def __str__(self): return f"Coin pouch: {self.amount}"']
          }
        ]
      }
    ],
    boss: {
      worldId: 'w12', title: 'The Class Construct', intro: 'A being built entirely of blueprints and inheritance. Show it what a well-designed object looks like.',
      xpReward: 105,
      questions: [
        { type: 'mcq', prompt: 'What does self refer to inside a method?', options: [{ id: 'a', text: 'The class itself' }, { id: 'b', text: 'The specific instance the method was called on' }, { id: 'c', text: 'A global variable' }, { id: 'd', text: 'Nothing, it is optional' }], correctId: 'b' },
        { type: 'predict_output', prompt: 'What prints?', code: 'class Cat:\n    def __init__(self, name):\n        self.name = name\nc = Cat("Miso")\nprint(c.name)', options: [{ id: 'a', text: 'Miso' }, { id: 'b', text: 'Cat' }, { id: 'c', text: 'Error' }, { id: 'd', text: 'self.name' }], correctId: 'a' },
        { type: 'mcq', prompt: 'What does class Mage(Character) mean?', options: [{ id: 'a', text: 'Mage inherits from Character' }, { id: 'b', text: 'Mage calls Character as a function' }, { id: 'c', text: 'Character inherits from Mage' }, { id: 'd', text: 'It is a syntax error' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Define class Box with __init__(self, size). Create Box(7), print box.size', starterCode: '', expectedOutput: '7', solutionCode: 'class Box:\n    def __init__(self, size):\n        self.size = size\n\nbox = Box(7)\nprint(box.size)' }
      ]
    },
    exam: {
      worldId: 'w12', title: 'World 12 Final Exam: OOP', intro: 'Show mastery of classes, methods, inheritance, and dunder methods.',
      passingPct: 70, xpReward: 150,
      questions: [
        { type: 'mcq', prompt: 'Which method runs automatically when an object is created?', options: [{ id: 'a', text: '__init__' }, { id: 'b', text: '__str__' }, { id: 'c', text: '__main__' }, { id: 'd', text: '__new__init__' }], correctId: 'a' },
        { type: 'predict_output', prompt: 'What prints?', code: 'class A:\n    def greet(self):\n        return "A"\nclass B(A):\n    def greet(self):\n        return "B"\nprint(B().greet())', options: [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }, { id: 'c', text: 'Error' }, { id: 'd', text: 'AB' }], correctId: 'b' },
        { type: 'mcq', prompt: 'What does super().__init__() typically do?', options: [{ id: 'a', text: 'Calls the parent class\'s constructor' }, { id: 'b', text: 'Deletes the parent class' }, { id: 'c', text: 'Creates a second object' }, { id: 'd', text: 'Is only for dunder methods' }], correctId: 'a' },
        { type: 'mcq', prompt: 'What controls what print(obj) displays?', options: [{ id: 'a', text: '__str__' }, { id: 'b', text: '__print__' }, { id: 'c', text: '__display__' }, { id: 'd', text: '__init__' }], correctId: 'a' },
        { type: 'debug_mcq', prompt: 'Why does p.hp fail here?', code: 'class Player:\n    def __init__(self):\n        hp = 100\np = Player()\nprint(p.hp)', options: [{ id: 'a', text: 'hp was never attached to self, so it is not an attribute' }, { id: 'b', text: 'Player needs a name argument' }, { id: 'c', text: 'print cannot show numbers' }, { id: 'd', text: 'Nothing is wrong' }], correctId: 'a' },
        { type: 'write_code', prompt: 'Define class Wallet with __init__(self, coins) and a method add(self, n) that adds n to self.coins. Create Wallet(10), call add(5), print coins', starterCode: '', expectedOutput: '15', solutionCode: 'class Wallet:\n    def __init__(self, coins):\n        self.coins = coins\n    def add(self, n):\n        self.coins += n\n\nw = Wallet(10)\nw.add(5)\nprint(w.coins)' }
      ]
    }
  });
})(window);
