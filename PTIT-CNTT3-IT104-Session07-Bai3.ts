abstract class Animal {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    public abstract makeNoise(): void;

    public printName(): void {
        console.log(`Name: ${this.name}`);
    }
}

class Cat extends Animal {
    public makeNoise(): void {
        console.log("meo meo");
    }
}

class Dog extends Animal {
    public makeNoise(): void {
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
