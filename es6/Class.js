// 'use strict'
// class 语法糖
function Phone(brand, price) {
  this.brand = brand;
  this.price = price
}
Phone.prototype.fn = function() {
  console.log(this.price, 'price')
}
const phone = new Phone('asd', 120)
phone.fn()
// function SmartPhone(brand, price, color, size) {
//   // Phone.apply(this, [brand, price])
//   Phone.call(this, brand, price)
//   this.color = color
//   this.size = size
// }

// SmartPhone.prototype = new Phone;
// SmartPhone.prototype.constructor = SmartPhone

// class PhoneClass {
//   constructor(brand, price) {
//     this.brand = brand
//     this.price = price
//   }

//   call() {
//     console.log('call')
//   }
// }

// class PhoneClassSon extends PhoneClass {
//   constructor(brand, price, color, size) {
//     super(brand, price)
//     this.color = color
//     this.size = size
//   }

//   // 重写，在ts 里面 最好加上 关键字 override 来防止重写的方法名出错
//   call() {
//     console.log('asd')
//   }  
// }

// // get/set 方法
// class Person {
//   // 没有构造函数也是可以的
//   get price() {
//     return '1'
//   }
//   set price(val) {
//     console.log(val)
//   }
// }

// const person = new Person()
// console.log(person.price)

// function fun(n, o) {
//   console.log(o)
//   return {
//     fun: function(m) {
//       return fun(m, n)
//     }
//   }
// }

// let a = fun(0) // undefined a: { fun(m) { return fun(m, n )}} // n 就是闭包
// a.fun(1) // fun(1) === fun(1, 0) // 0
// a.fun(2) // 0
// a.fun(3) // 0

// let b = fun(0).fun(1).fun(2).fun(3) //undefined, 0, 1, 2

// let c = fun(0) // undefined
// let d = c.fun(1) // 0
// d.fun(2) // 1
// d.fun(3) // 1
// c.fun(4) // 0

// let f = fun(0).fun(1) // undefined, 0
// f.fun(2) // 1
// f.fun(3) // 1
// class: 关键字 constructor: 构造函数 this 指针代表实例对象
class Point {
  static value = 'asd'

  constructor() {}

  toString() {
    console.log('sada')
  }
}
Point.value = '12'
// 本质就是函数，本身就是指向构造函数
console.dir(Point)
console.log(typeof Point, Point === Point.prototype.constructor)

// 使用也是用new的关键字
const point = new Point()
const point2 = new Point()
console.log(point, point2)
point.toString()

// 类的方法都是不可枚举的!!! 所以所以属性和方法的descriptor 的enumberable: false
function Fn() {}
Fn.prototype.test = () => {
  console.log('322')
}
Fn.prototype.name = 'dasd'
console.log(Object.keys(Point.prototype), Object.keys(Phone.prototype), Object.keys(Fn.prototype), Object.getOwnPropertyDescriptor(Fn.prototype, 'test'))

// constructor: 是类的默认方法 通过new 命令生成对象实例时 自动调用该方法, 一个类必须有constructor方法，如果没有显示定义，一个空的constructor 方法会被默认添加
class Test {} // class Test { constructor() {} }
// 类的实例：类的属性和方法 除非显示的定义在其本身（即定义在this对象上），否则都是定义在原型上（即定义在class上）
class Methods {
  constructor(x, y) {
    this.x = x
    this.y = y
  }

  toString() {
    return '(' + this.x + ', ' + this.y + ')'
  }
}
const method = new Methods(2, 3)
const method2 = new Methods(3, 4)
const strings = method.toString()
console.log('strings: '+ strings)
console.log(method.hasOwnProperty('x')) // true
console.log(method.hasOwnProperty('y')) // true
console.log(method.hasOwnProperty('toString')) // false
console.log(method.__proto__.hasOwnProperty('toString')) // true
console.log(
  Object.getPrototypeOf(method) === Methods.prototype,
  Object.getPrototypeOf(method2) === Methods.prototype,
  Object.getPrototypeOf(method) === Object.getPrototypeOf(method2)
) // 类的所有实例共享一个原型对象

// 实例属性的新写法：ES2022为类的实例属性 又规定了一种新写法，实例属性现在除了定义在constructor 方法里的this上 也可以定义在类内部的最顶层
class Test2 {
  _count = 2 // === constructor(x) { this._count = x }

  get value() {
    return this._count
  }

  increment() {
    this._count++
  }
}

const test2 = new Test2()
test2.increment()
console.log(test2.value)
// const obj = {
//   name: 'asd',
//   age: 18
// }
// Object.defineProperties(obj, {
//   id: {
//     value: [1, 2 ,4],
//     writable: false,
//     configrutable: true,
//     enumberable: false
//   },
//   type: {
//     value: 'cy'
//   }
// })
// console.log(Object.getOwnPropertyDescriptors(obj), Object.getOwnPropertyDescriptor(obj, 'age')) // value/writable/configurable/enumberable
// obj.id = 'dasd'
// delete obj.type
// console.log(obj)
// Object.keys(obj).forEach(key => {
//   console.log(key)
// })
// Object.defineProperty(obj, 'id', {
//   value: 1,
//   writable: true,
//   configurable: true,
//   enumberable: true
// })
// console.log(Object.getOwnPropertyDescriptors(obj))

// getter(取值)/setter(存值)函数：对某个属性设置存值和取值函数 拦截该属性的存取行为
// 和对象里面一样 属性分为数据属性(descriptor: value/writable/enumberable/configuable)和访问器属性(descriptor: get/set/enumberable/configurable)
class MyClass {
  constructor() {}

  get prop() {
    return 'getter'
  }

  set prop(value) {
    console.log('setter: ' + value)
  }

  toString() {
    return 1
  }
}
//
const inst = new MyClass()
console.log(inst.prop)
inst.prop = '123'
console.dir(inst)
// getter/setter 是设置在 属性的descriptor对象上的MyClass.prototype,
const instDescriptor = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(inst), 'prop')
console.log('set/get-descriptor', 'get' in instDescriptor, 'set' in instDescriptor, instDescriptor)
const instDescriptor2 = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(inst), 'toString')
console.log(instDescriptor2)

// 属性表达式: 类的属性名可以采用表达式
const methodName = 'getArea'
class Square {
  constructor(length) {
    this.length = length
  }

  [methodName]() {
    return this.length
  }
}
console.dir(Square.prototype)

// Class 表达式：与函数一样 类也可以使用表达式的形式定义
const MyClasss = class Me { // 在类的外部只能用表达式的变量引用(MyClasss)
  static test = '1'
  getClassName() {
    console.dir(Me) // 只能在类的内部使用 本质就是当前类
    return Me.test
  }
}
const insts = new MyClasss()
console.log(insts.getClassName(), MyClasss.test)

// 如果内部没有用到的话 可以省略 如：
const TClass = class {} 

// 采用表达式 可以写出立即执行的class
const persons = new class {
  constructor(name) {
    this.name = name
  }

  sayName() {
    console.log(this.name)
  }
}('张三')
// const adsdad = new function (name, age) {
//   this.name = name
//   this.age = age
// }('李四', 17)

// console.log(adsdad)
let a = 1
;(function(name) {
  console.log(name)
})('啊啥的') //前面都需要加分号
;[1,2, 4].forEach(item => {
  console.log(item)
}) // 前面都需要加分号

persons.sayName()

// 静态方法：static 关键字 表示该方法不会被实例继承 而是直接通过类来调用
class Foo {
  static classMethod() {
    return 'hello'
  }

  static bar() {
    this.baz() // 如果静态方法里使用this 这个this指的是该类 而不是实例
  }

  static baz() { // 静态方法可以和非静态方法重名
    console.log('baz')
  }

  baz() {
    console.log('_baz')
  }
}

class Bar extends Foo {
  static classMethod() { // 静态方法也是可以从super对象上调用的
    return super.classMethod() + ', World'
  }

  test() {
    super.baz()
  }
}
const bar = new Bar()
console.log(Foo.classMethod(), Bar.classMethod())
Foo.bar()
Bar.bar() // 父类的静态方法 可以被子类继承
bar.test()

// 静态属性：指的是类本身的属性 而不是实例对象this上的
class StaticProps {
  static prop = 'ssss'
}
console.log(StaticProps.prop)

// 私有方法和属性：只能在类的内部访问的方法和属性 外部访问 在内部私有属性不能重复声明:static #a 和 #a 会报错

// 以前的写法1
function baz(value) {
  console.log(value, 'dasd')
  return this.snaf + value
}

class Widget {
  snaf = 'anihao'

  foo(value) {
    return baz.call(this, value)
  }
}

const widget = new Widget()
console.log(widget.foo('dasd'))

// 以前写法2: symbol值的唯一性， 将私有方法的名字命名为一个 symbol值
const barv = Symbol('bar')
const snaf = Symbol('snaf')
class Pclass {
  [snaf] = 'ad'

  foo(baz) {
    this[barv](baz)
  }

  [barv](baz) {
    return this[snaf] + baz
  }
}
const pclass = new Pclass()
console.log(pclass[barv]('sdf'))
// 这种也不是绝对私有 外部 访问不到 通过Reflect.ownKeys 依然可以拿到
console.log(Reflect.ownKeys(Pclass.prototype))

// 正式写法: # 写在属性/方法面前 ts里面有关键字 private
// 不论在类的内部还是外部 读取一个不存在的私有属性 也都会报错的
// 使用私有属性的时候也要带上标识符#
// 私有属性和 方法前面 也可以加上 static的关键字 表示的态d私有属性或者方法
class IncreasingCounter {
  static #totalRandomNumber = 4
  #count = 0
  #a
  #b
  #privateValue = 42

  constructor(a, b) {
    this.#a =  a
    this.#b = b
  }

  static #computeRandomNumber() {
    return this.#totalRandomNumber
  }

  get value() {
    console.log('Getting the current value')
    return this.#count
  }

  set value(val) {
    this.#count++
  }

  #sum() { // 私有方法
    return this.#a + this.#b
  }

  printSum() {
    console.log(this.#sum())
  }

  get #x() { // 私有属性也可以有getter/setter
    return this.#a
  }

  set #x(val) {
    return this.#a + val
  }

  static getPrivateValue(foo) { // 私有属性不限于从this引用 只要是在类的内部 实例也可以引用私有属性
    return foo.#privateValue
  }

  
}

const counter = new IncreasingCounter(2, 4)
counter.printSum()
console.log(IncreasingCounter.getPrivateValue(new IncreasingCounter()))

// in 运算符：不论是在类内部还是外部直接访问这个类不存在的私有属性会报错 但是访问不存在的公开属性是不会报错 利用这个特效 来判断某个对象是不是该类的实例 即该实例上是否含有该属性
class C {
  #brand = 0 // 判断私有属性时 in只能在类的内部 且判断所针对的私有属性 一定要先声明 否则报错a

  m() {
    console.log(#brand in this) // 搭配this来使用
  }
}

const obj = {}
const c = new C()
c.m.call(obj)
C.prototype.m.call(obj)

// 静态块（static block）: 允许在内的内部设置一个代码块 在类生成时运行且只运行一次 主要作用是对静态属性进行初始化 以后新建类的实例时 这个块就不运行了
// 允许多个静态块 每个静态块只能访问之前声明的静态属性 静态块内部不能有return语句
let getX;
let getY;
class Yb {
  static x  = 0
  static y = 1
  static z = 2
  static getX = 4
  getX = 32323
  d = 43
  #d = 2
  static #f = 'private'

  static {
    try {
      this.d = 'dad' // this 指向当前类
      // 初始化逻辑
    } catch {

    }
  }

  static {
    // 这里默认用了 use strict 模式
    // getX = function() {
    //   console.log(this)
    //   // this.d
    // }  // 将内部私有属性与外部代码分享
    getX = obj => obj.#d
    getY = () => this.#f
  }
}
function gg(b) {
  'use strict'
  b = 4
  console.log(this, 'hh')
}
gg()
console.dir(Yb)
const yb = new Yb()
console.log(yb.d, Yb.d, yb.getX, Yb.getX, getY())
// getX()
// const o = {
//   x: 1,
//   m: function() {
//     console.log(this.x)
//   }
// }

// const { m } = o
// console.dir(m)
// m()

// 类的注意点：
// 严格模式：类和模块的内部默认就是严格模式 所以不需要使用 use strict 指定运行模式 只要你的代码写在类或模块之中 就只有严格模式可用

// 不存在提升
// new Xg() //  ReferenceError
// class Xg {}

// name 属性: 本质上es6的class 只是构造函数的一层包装 所以函数的很多特性都被class 继承 包括 name属性 name属性总是返回紧跟在class关键字后面的类名
class Hj {}
console.log(Hj.name)

// generator方法：
class GeneratorClass {
  constructor(...args) {
    this.args = args
  }

  // *[Symbol.iterator]() {
  //   for(let arg of this.args) {
  //     yield arg;
  //   }
  // 
  [Symbol.iterator]() {
    let index = 0
    return {
      next: () => {
        if (this.args.length !== index) {
          return { value: this.args[index++], done: false }
        } else {
          return { value: undefined, done: true }
        }
      }
    }
  }
}

const objs = {
  arrs: [1, 2, 3],
   [Symbol.iterator]() {
    let index = 0
    return {
      next: () => {
        if (this.arrs.length !== index) {
          return { value: this.arrs[index++], done: false }
        } else {
          return { value: undefined, done: true }
        }
      }
    }
  }
}

const instansts = new GeneratorClass('hello', 'world')
console.dir(instansts)
for(let value of objs) {
  console.log('asdadasdasd', value)
}
for (let x of instansts) {
  console.log(x)
}
function *gen() {
  yield 1
  yield 2
  yield 3
}
const gens = gen()
// console.log(gens.next())
for (let t of gens) {
  console.log(t)
}

// this的指向
class Logger {
  constructor() {
    this.printName = this.printName.bind(this)
  }

  printName(name = 'there') {
    console.log(this)
    this.print(`Hello ${name}`)
  }

  print(text) {
    console.log(text)
  }
}

const logger = new Logger()
const { printName } = logger
printName()

// new.target 属性：new 是从构造函数生成实例对象的命令 ES6为 new 命令引入了一个 new.target属性 该属性一般用在构造函数中 返回new 命令作用于的那个构造函数
// 如果构造函数不是通过new 命令活着Reflect.constrctor()调用的 new.target会返回undefined 因此这个属性可以用来确定构造函数是怎么调用的
// new.target: 构造函数本身
// 在函数外部使用new.target 会报错
function Persons(name) {
  console.log('new target', new.target === Persons)
  if (new.target !== undefined) {
    this.name = name
  } else {
    throw new Error('必须使用new命令生成实例')
  }
}

const personst = new Persons('啊啥的')

class Rectangle {
  constructor(length, width) {
    // 在构造函数里面用
    console.log(new.target === Rectangle)
    this.length = length
    this.width = width
  }

  say() {
    console.log(new.target, this.length, this.width)
  }
}

const rect = new Rectangle(120, 50)
console.log('rect')
rect.say() // undefined

// 需要注意的是 子类继承父类时 new.target 会返回子类
// 可以利用这一点来写出不能独立实例 必须继承后使用的类
class Squares extends Rectangle {
  constructor(length, width) {
    super(length, width)
  }
}

class NoInstants {
  constructor() {
    if (new.target === NoInstants) {
      throw new Error('本类不能实例化')
    }
  }
}

try {
  new NoInstants()
} catch(err) {
  console.error(err.message)
}
 
const squs = new Squares(1, 3) // 创建子类实例的时候 父类里面的new.target 就是子类


// class的继承

// class 可以通过extends 的关键字实现继承，让子类继承父类的属性和方法
class Parent {
  constructor(x, y) {
    this.x = x
    this.y = y
  }

  // toString() {
  //   console.log('(' + this.x + ', ' + this.y + ')')
  // }
}

class Children extends Parent {
  constructor(x, y, color) {
    super(x, y) //在这里表示调用父类的constructor(构造函数)
    this.color = color
  }

  toString() {
    console.log(this.color + ' ' + super.toString())
  }
}
const child = new Children(1, 2, 'asd')
child.toString()
console.log(Object.prototype.toString('adasd'))
