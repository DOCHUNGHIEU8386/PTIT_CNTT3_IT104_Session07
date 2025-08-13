class Person {
    constructor(name) {
        if (new.target === Person) {
            throw new Error("Không thể khởi tạo trực tiếp từ abstract class Person");
        }
        this.name = name;
    }

    displayInfo() {
        console.log(`Name: ${this.name}`);
    }
}

class Student extends Person {
    constructor(name, id) {
        super(name);
        this.id = id;
    }

    displayInfo() {
        console.log(`Student ID: ${this.id}, Name: ${this.name}`);
    }
}

class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }

    displayInfo() {
        console.log(`Teacher Name: ${this.name}, Subject: ${this.subject}`);
    }
}

// Test
const student = new Student("Nguyễn Văn A", "SV001");
const teacher = new Teacher("Trần Thị B", "Toán học");

student.displayInfo(); // Student ID: SV001, Name: Nguyễn Văn A
teacher.displayInfo(); // Teacher Name: Trần Thị B, Subject: Toán học
