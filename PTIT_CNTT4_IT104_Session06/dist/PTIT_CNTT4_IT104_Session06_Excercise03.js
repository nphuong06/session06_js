class Animal {
    sleep() {
        console.log(`${this.constructor.name} đang ngủ...`);
    }
}
class Dog extends Animal {
    makeSound() {
        console.log("Gâu gâu!");
    }
}
class Cat extends Animal {
    makeSound() {
        console.log("Meo meo!");
    }
}
const dog = new Dog();
dog.makeSound();
dog.sleep();
const cat = new Cat();
cat.makeSound();
cat.sleep();
