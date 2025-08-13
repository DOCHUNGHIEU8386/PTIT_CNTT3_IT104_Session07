class Vehicle {
    // protected (mô phỏng bằng tiền tố _)
    _name;
    _speed;
    _id;

    constructor(name, speed, id) {
        this._name = name;
        this._speed = speed;
        this._id = id;
    }

    speedUp(amount) {
        this._speed += amount;
    }

    slowDown(amount) {
        this._speed = Math.max(0, this._speed - amount);
    }

    showSpeed() {
        console.log(`Current Speed: ${this._speed} km/h`);
    }
}

class Bicycle extends Vehicle {
    // private
    #gear;

    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.#gear = gear;
    }

    showInfo() {
        console.log(`Name: ${this._name}`);
        console.log(`Speed: ${this._speed} km/h`);
        console.log(`ID: ${this._id}`);
        console.log(`Gear: ${this.#gear}`);
    }
}

// Test
const bike = new Bicycle("Mountain Bike", 10, "B123", 21);

bike.showInfo();
bike.speedUp(5);
bike.showSpeed();
bike.slowDown(8);
bike.showSpeed();
bike.showInfo();
