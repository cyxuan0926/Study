// 
class People {
  constructor(public name: string, private age: number, readonly id: number) {}

  introduce(): string {
    return `my name is ${this.name}, I am ${this.age} years old, my id is ${this.id}`
  }
}

class Student extends People {
  constructor(name: string, age: number, id: number, public grent: string) {
    super(name, age, id)
  }

  // override introduce(): string {
  //   return `my name is ${this.name}, I am ${this.grent}, my id is ${this.id}`
  // }

  call(): string {
    return this.introduce()
  }
}

const people = new People('李梅', 18, 20260211)
const student = new Student('汪涵', 50, 20256545, '大衣')
console.log(people, student)
people.name = 'adsd'
console.log('student: ', student.introduce(), 'people: ', people.introduce(), student.call())