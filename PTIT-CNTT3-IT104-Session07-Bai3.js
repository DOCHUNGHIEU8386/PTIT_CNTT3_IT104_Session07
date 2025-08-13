class Animal {
    constructor(name) {
        if (new.target === Animal) {
            throw new Error("Không thể khởi tạo trực tiếp từ abstract class Animal");
        }
        this.name = name;
    }

    // Abstract method (mô phỏng) - các lớp con phải override
    makeNoise() {
        throw new Error("Phương thức makeNoise() phải được định nghĩa lại trong lớp con");
    }

    printName() {
        console.log(`Name: ${this.name}`);
    }
}

class Cat extends Animal {
    makeNoise() {
        console.log("meo meo");
    }
}

class Dog extends Animal {
    makeNoise() {
        console.log("gâu gâu");
    }
}

// Test
const cat = new Cat("Mimi");
const dog = new Dog("Lucky");

cat.printName(); // Name: Mimi
cat.makeNoise(); // meo meo

dog.printName(); // Name: Lucky
dog.makeNoise(); // gâu gâu
