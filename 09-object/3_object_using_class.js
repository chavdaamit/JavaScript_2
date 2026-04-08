class Bike {

    constructor(brand, model, mileage, price) {


        this.brand = brand
        this.model = model
        this.mileage = mileage;
        this.price = price
    }
}

const bike1 = new Bike("Hero", "splendor", 65, 85000)
const bike2 = new Bike("Honda", "Shine", 70, 98000)

console.log(bike1);
console.log(bike2);