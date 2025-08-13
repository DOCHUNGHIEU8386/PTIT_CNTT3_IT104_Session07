abstract class Person {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    public displayInfo(): void {
        console.log(`Name: ${this.name}`);
    }
}

class Student extends Person {
    public id: string;

    constructor(name: string, id: string) {
        super(name);
        this.id = id;
    }

    public override displayInfo(): void {
        console.log(`Student ID: ${this.id}, Name: ${this.name}`);
    }
}

class Teacher extends Person {
    public subject: string;

    constructor(name: string, subject: string) {
        super(name);
        this.subject = subject;
    }

    public override displayInfo(): void {
        console.log(`Teacher Name: ${this.name}, Subject: ${this.subject}`);
    }
}

// Test
const student = new Student("Nguyễn Văn A", "SV001");
const teacher = new Teacher("Trần Thị B", "Toán học");

student.displayInfo(); // Student ID: SV001, Name: Nguyễn Văn A
teacher.displayInfo(); // Teacher Name: Trần Thị B, Subject: Toán học
