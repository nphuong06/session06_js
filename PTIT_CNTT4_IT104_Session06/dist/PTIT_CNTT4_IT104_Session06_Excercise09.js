class LibraryMember {
    constructor(libMemberId, memberFullName, memberContact, accountStatus = "active") {
        this.libMemberId = libMemberId;
        this.memberFullName = memberFullName;
        this.memberContact = memberContact;
        this.accountStatus = accountStatus;
    }
    getLibMemberId() {
        return this.libMemberId;
    }
    getMemberFullName() {
        return this.memberFullName;
    }
    getMemberContact() {
        return this.memberContact;
    }
    getAccountStatus() {
        return this.accountStatus;
    }
    setAccountStatus(newStatus) {
        this.accountStatus = newStatus;
    }
}
class LibrarySystem {
    constructor() {
        this.memberList = [];
    }
    registerNewMember(newId, newName, newContact) {
        const newMember = new LibraryMember(newId, newName, newContact);
        this.memberList.push(newMember);
        console.log(`Thành viên "${newName}" đã được đăng ký thành công.`);
    }
    blockExistingMember(targetId) {
        const memberToBlock = this.memberList.find(m => m.getLibMemberId() === targetId);
        if (!memberToBlock) {
            console.log(`Không tìm thấy thành viên có ID: ${targetId}`);
            return;
        }
        memberToBlock.setAccountStatus("locked");
        console.log(`Thành viên "${memberToBlock.getMemberFullName()}" đã bị khóa.`);
    }
    displayAllMembers() {
        if (this.memberList.length === 0) {
            console.log("Chưa có thành viên nào trong hệ thống thư viện.");
            return;
        }
        console.log("Danh sách thành viên:");
        this.memberList.forEach(member => {
            console.log(`ID: ${member.getLibMemberId()} | Tên: ${member.getMemberFullName()} | Liên hệ: ${member.getMemberContact()} | Trạng thái: ${member.getAccountStatus()}`);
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
