class LibraryMember {
    constructor(
        private libMemberId: number,
        private memberFullName: string,
        private memberContact: string,
        private accountStatus: string = "active" 
    ) { }

    public getLibMemberId(): number {
        return this.libMemberId;
    }

    public getMemberFullName(): string {
        return this.memberFullName;
    }

    public getMemberContact(): string {
        return this.memberContact;
    }

    public getAccountStatus(): string {
        return this.accountStatus;
    }

    public setAccountStatus(newStatus: string): void {
        this.accountStatus = newStatus;
    }
}

class LibrarySystem {
    private memberList: LibraryMember[] = [];

    public registerNewMember(newId: number, newName: string, newContact: string): void {
        const newMember = new LibraryMember(newId, newName, newContact);
        this.memberList.push(newMember);
        console.log(`Thành viên "${newName}" đã được đăng ký thành công.`);
    }

    public blockExistingMember(targetId: number): void {
        const memberToBlock = this.memberList.find(m => m.getLibMemberId() === targetId);
        if (!memberToBlock) {
            console.log(`Không tìm thấy thành viên có ID: ${targetId}`);
            return;
        }
        memberToBlock.setAccountStatus("locked");
        console.log(`Thành viên "${memberToBlock.getMemberFullName()}" đã bị khóa.`);
    }

    public displayAllMembers(): void {
        if (this.memberList.length === 0) {
            console.log("Chưa có thành viên nào trong hệ thống thư viện.");
            return;
        }
        console.log("Danh sách thành viên:");
        this.memberList.forEach(member => {
            console.log(
                `ID: ${member.getLibMemberId()} | Tên: ${member.getMemberFullName()} | Liên hệ: ${member.getMemberContact()} | Trạng thái: ${member.getAccountStatus()}`
            );
        });
    }
}

const mainLibrarySystem = new LibrarySystem();

mainLibrarySystem.registerNewMember(101, "Nguyễn Văn An", "0123456789");
mainLibrarySystem.registerNewMember(102, "Trần Thị Bình", "0987654321");
mainLibrarySystem.registerNewMember(103, "Lê Văn C", "0355555555");

mainLibrarySystem.displayAllMembers();

mainLibrarySystem.blockExistingMember(102);

mainLibrarySystem.displayAllMembers();
