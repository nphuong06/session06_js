class Book {
    constructor(
        private id: number,
        private title: string,
        private author: string,
        private stock: number,
        private status: string 
    ) { }

    public getId(): number {
        return this.id;
    }

    public getTitle(): string {
        return this.title;
    }

    public getAuthor(): string {
        return this.author;
    }

    public getStock(): number {
        return this.stock;
    }

    public getStatus(): string {
        return this.status;
    }

    public setStock(stock: number): void {
        this.stock = stock;
    }

    public setStatus(status: string): void {
        this.status = status;
    }
}

class Member {
    public lendedBooks: LendedBook[] = [];

    constructor(
        private id: number,
        private name: string,
        private contact: string,
        private status: string 
    ) { }

    public getId(): number {
        return this.id;
    }

    public getName(): string {
        return this.name;
    }

    public getStatus(): string {
        return this.status;
    }

    public setStatus(status: string): void {
        this.status = status;
    }
}

class LendedBook {
    constructor(
        public memberId: number,
        public bookId: number,
        public dueDate: string
    ) { }
}

class Library {
    private books: Book[] = [];
    private members: Member[] = [];

    public addBook(book: Book): void {
        this.books.push(book);
    }

    public showBooks(): void {
        if (this.books.length === 0) {
            console.log("Thư viện chưa có sách nào.");
            return;
        }
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach(b => {
            console.log(`ID: ${b.getId()}, Tiêu đề: ${b.getTitle()}, Tác giả: ${b.getAuthor()}, Số lượng: ${b.getStock()}, Trạng thái: ${b.getStatus()}`);
        });
    }

    public addMember(member: Member): void {
        this.members.push(member);
    }

    public showMembers(): void {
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
