interface ChangeSpeedEx05 {
    speedUp(amount: number): void;   
    slowDown(amount: number): void;  
    stop(): void;                    
}

class VehicleEx05 implements ChangeSpeedEx05 {
    private speed: number;

    constructor(initialSpeed: number = 0) {
        this.speed = initialSpeed;
    }

    speedUp(amount: number): void {
        this.speed += amount;
        console.log(`🚀 Tăng tốc ${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }

    slowDown(amount: number): void {
        if (amount >= this.speed) {
            this.speed = 0;
        } else {
            this.speed -= amount;
        }
        console.log(`Giảm tốc ${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }

    stop(): void {
        this.speed = 0;
        console.log("Dừng phương tiện. Tốc độ hiện tại: 0 km/h");
    }
}

const myVehicleEx05 = new VehicleEx05();

myVehicleEx05.speedUp(30);   
myVehicleEx05.speedUp(20);   
myVehicleEx05.slowDown(25);  
myVehicleEx05.stop();        