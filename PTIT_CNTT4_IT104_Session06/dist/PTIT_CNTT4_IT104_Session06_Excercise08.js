class Book {
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
    getId() {
        return this.id;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    getStock() {
        return this.stock;
    }
    getStatus() {
        return this.status;
    }
    setStock(stock) {
        this.stock = stock;
    }
    setStatus(status) {
        this.status = status;
    }
}
class Member {
    constructor(id, name, contact, status) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.status = status;
        this.lendedBooks = [];
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    getStatus() {
        return this.status;
    }
    setStatus(status) {
        this.status = status;
    }
}
class LendedBook {
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Library {
    constructor() {
        this.books = [];
        this.members = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        if (this.books.length === 0) {
            console.log("Thư viện chưa có sách nào.");
            return;
        }
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach(b => {
            console.log(`ID: ${b.getId()}, Tiêu đề: ${b.getTitle()}, Tác giả: ${b.getAuthor()}, Số lượng: ${b.getStock()}, Trạng thái: ${b.getStatus()}`);
        });
    }
    addMember(member) {
        this.members.push(member);
    }
    showMembers() {
        if (this.members.length === 0) {
            console.log("Chưa có thành viên nào.");
            return;
        }
        console.log("Danh sách thành viên:");
        this.members.forEach(m => {
            console.log(`ID: ${m.getId()}, Tên: ${m.getName()}, Trạng thái: ${m.getStatus()}`);
        });
    }
}
const myLibrary = new Library();
myLibrary.addBook(new Book(1, "Lập Trình Java", "Nguyễn Văn A", 3, "available"));
myLibrary.addBook(new Book(2, "Học TypeScript", "Trần Thị B", 5, "available"));
myLibrary.addBook(new Book(3, "OOP Cơ Bản", "Phạm Văn C", 2, "available"));
myLibrary.showBooks();
myLibrary.addMember(new Member(1, "Nguyễn Văn Dũng", "0123456789", "active"));
myLibrary.addMember(new Member(2, "Lê Thị Hoa", "0987654321", "active"));
myLibrary.showMembers();
