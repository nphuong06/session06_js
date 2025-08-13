class StudentB7 {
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
    setName(newName) {
        this.name = newName;
    }
}
let allStudentsB7 = [
    new StudentB7(1, "An"),
    new StudentB7(2, "Bình"),
    new StudentB7(3, "Châu"),
    new StudentB7(4, "Dũng"),
    new StudentB7(5, "Hà"),
    new StudentB7(6, "Khang")
];
class ClassroomB7 {
    constructor() {
        this.students = [];
    }
    showStudents() {
        if (this.students.length === 0) {
            console.log("Không có học sinh nào trong lớp.");
            return;
        }
        this.students.forEach(s => {
            console.log(`ID: ${s.getId()}, Tên: ${s.getName()}`);
        });
    }
    addStudent(student) {
        this.students.push(student);
    }
    filterStudent(id) {
        return this.students.find(s => s.getId() === id);
    }
    addStudentInClass(id) {
        const index = allStudentsB7.findIndex(s => s.getId() === id);
        if (index !== -1) {
            this.students.push(allStudentsB7[index]);
            allStudentsB7.splice(index, 1);
        }
        else {
            console.log(`Học sinh ID ${id} không tồn tại trong allStudents.`);
        }
    }
    removeStudent(id) {
        const index = this.students.findIndex(s => s.getId() === id);
        if (index !== -1) {
            allStudentsB7.push(this.students[index]);
            this.students.splice(index, 1);
        }
        else {
            console.log(`Không tìm thấy học sinh ID ${id} trong lớp.`);
        }
    }
    editStudent(id, newName) {
        const student = this.students.find(s => s.getId() === id);
        if (student) {
            student.setName(newName);
        }
        else {
            console.log(`Không tìm thấy học sinh ID ${id} để sửa.`);
        }
    }
}
const lop1B7 = new ClassroomB7();
lop1B7.addStudentInClass(1);
lop1B7.addStudentInClass(2);
lop1B7.addStudentInClass(3);
console.log("\nLớp 1 ban đầu:");
lop1B7.showStudents();
lop1B7.removeStudent(2);
console.log("\nLớp 1 sau khi xóa học sinh ID 2:");
lop1B7.showStudents();
lop1B7.editStudent(3, "Châu Nguyễn");
console.log("\nLớp 1 sau khi đổi tên học sinh ID 3:");
lop1B7.showStudents();
console.log("\nDanh sách tất cả học sinh hiện tại:");
allStudentsB7.forEach(s => {
    console.log(`ID: ${s.getId()}, Tên: ${s.getName()}`);
});
