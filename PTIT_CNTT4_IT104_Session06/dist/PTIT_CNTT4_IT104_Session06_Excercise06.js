class StudentEx06 {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
}
let allStudentsEx06 = [];
class ClassroomEx06 {
    constructor() {
        this.students = [];
    }
    showStudents() {
        console.log("Danh sách học sinh trong lớp:");
        this.students.forEach((student) => {
            console.log(`- ID: ${student.getId()}, Tên: ${student.getName()}`);
        });
    }
    addStudent(student) {
        this.students.push(student);
    }
    filterStudent(id) {
        return this.students.filter((student) => student.getId() === id);
    }
    addStudentInClass(id) {
        const index = allStudentsEx06.findIndex((student) => student.getId() === id);
        if (index !== -1) {
            this.students.push(allStudentsEx06[index]);
            allStudentsEx06.splice(index, 1);
        }
        else {
            console.log(`Không tìm thấy học sinh có ID ${id} trong danh sách tất cả học sinh.`);
        }
    }
}
allStudentsEx06.push(new StudentEx06(1, "An"), new StudentEx06(2, "Bình"), new StudentEx06(3, "Châu"), new StudentEx06(4, "Dũng"), new StudentEx06(5, "Hà"), new StudentEx06(6, "Khang"));
const class1Ex06 = new ClassroomEx06();
const class2Ex06 = new ClassroomEx06();
class1Ex06.addStudentInClass(1);
class1Ex06.addStudentInClass(2);
class1Ex06.addStudentInClass(3);
class2Ex06.addStudentInClass(4);
class2Ex06.addStudentInClass(5);
class2Ex06.addStudentInClass(6);
console.log("Lớp 1:");
class1Ex06.showStudents();
console.log("\nLớp 2:");
class2Ex06.showStudents();
console.log("\nDanh sách tất cả học sinh còn lại:");
console.log(allStudentsEx06);
