interface GeometryEx04 {
    calculateArea(): number;       
    calculatePerimeter(): number;  
}

class CircleEx04 implements GeometryEx04 {
    private radius: number;

    constructor(radius: number) {
        this.radius = radius;
    }

    calculateArea(): number {
        return Math.PI * Math.pow(this.radius, 2);
    }

    calculatePerimeter(): number {
        return 2 * Math.PI * this.radius;
    }
}

class RectangleEx04 implements GeometryEx04 {
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    calculateArea(): number {
        return this.width * this.height;
    }

    calculatePerimeter(): number {
        return 2 * (this.width + this.height);
    }
}

const circleEx04 = new CircleEx04(5);
console.log("Hình tròn:");
console.log("- Diện tích:", circleEx04.calculateArea().toFixed(2));
console.log("- Chu vi:", circleEx04.calculatePerimeter().toFixed(2));

const rectangleEx04 = new RectangleEx04(10, 5);
console.log("\nHình chữ nhật:");
console.log("- Diện tích:", rectangleEx04.calculateArea().toFixed(2));
console.log("- Chu vi:", rectangleEx04.calculatePerimeter().toFixed(2));
  