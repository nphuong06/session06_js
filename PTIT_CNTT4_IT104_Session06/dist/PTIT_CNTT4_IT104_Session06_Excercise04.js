class CircleEx04 {
    constructor(radius) {
        this.radius = radius;
    }
    calculateArea() {
        return Math.PI * Math.pow(this.radius, 2);
    }
    calculatePerimeter() {
        return 2 * Math.PI * this.radius;
    }
}
class RectangleEx04 {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
    calculatePerimeter() {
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
