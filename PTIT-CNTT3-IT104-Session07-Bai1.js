class Employee {
    // public
    name;

    // protected (mô phỏng bằng tiền tố _)
    _company;

    // private
    #phone;

    constructor(name, company, phone) {
        this.name = name;
        this._company = company;
        this.#phone = phone;
    }

    // public method
    printInfo() {
        console.log(`Name: ${this.name}`);
        console.log(`Company: ${this._company}`);
        console.log(`Phone: ${this.#phone}`);
    }
}

class Manager extends Employee {
    // public
    teamSize;

    constructor(name, company, phone, teamSize) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }

    // override method
    printInfo() {
        super.printInfo();
        console.log(`Team Size: ${this.teamSize}`);
    }
}

// Test
const manager = new Manager("Nguyễn Văn A", "ABC Corp", "0123456789", 5);
manager.printInfo();
