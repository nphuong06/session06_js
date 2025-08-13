class VehicleEx05 {
    constructor(initialSpeed = 0) {
        this.speed = initialSpeed;
    }
    speedUp(amount) {
        this.speed += amount;
        console.log(`🚀 Tăng tốc ${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }
    slowDown(amount) {
        if (amount >= this.speed) {
            this.speed = 0;
        }
        else {
            this.speed -= amount;
        }
        console.log(`Giảm tốc ${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }
    stop() {
        this.speed = 0;
        console.log("Dừng phương tiện. Tốc độ hiện tại: 0 km/h");
    }
}
const myVehicleEx05 = new VehicleEx05();
myVehicleEx05.speedUp(30);
myVehicleEx05.speedUp(20);
myVehicleEx05.slowDown(25);
myVehicleEx05.stop();
