enum Position { teacher = "Teacher", student = "Student"}
class Person {
    constructor(
        public firstName: string,
        public lastName: string,
        public age: number,
        public position: Position
) {}
    get fullName(): string {
        // return this.firstName + " " + this.lastName;
        return `${this.firstName} ${this.lastName}`; // мені привичніше перший варіант і він також працює, але цей більш використовується в JS і TS 
    }
    get fullNameAndAge(): string {
        return `${this.firstName} ${this.lastName} ${this.age}`;
    }
}
class Teacher extends Person {
    constructor(
        firstName: string,  
        lastName: string,
        age: number) {
        super(firstName, lastName, age, Position.teacher);
    }
}

class Student extends Person {
    constructor(
        firstName: string,  
        lastName: string,
        age: number) {
        super(firstName, lastName, age, Position.student);
    }
}

const teachers: Teacher[] = [
    new Teacher("Ben", "Brown", 30),
    new Teacher("John", "Smith", 25),
    new Teacher("Lucy", "Doe", 40)
];
const students: Student[] = [
    new Student("Ted", "Mosby", 20),
    new Student("Marshall", "Ericson", 22),
    new Student("Lily", "Aldrin", 19),
    new Student("Leonard", "Hofstadter", 20),
    new Student("Sheldon", "Cooper", 22),
    new Student("Howard", "Wolowitz", 19),
    new Student("Barny", "Stinson", 20),
    new Student("Robin", "Scherbatsky", 22),
    new Student("Lucy", "Ericson", 19)
];

console.log(teachers[0].fullName);
console.log(students[3].fullNameAndAge);
