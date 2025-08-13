class Account {
    public id: number;
    public userName: string;
    private password: string;
    public isLogin: boolean;
    public role: string;

    constructor(id: number, userName: string, password: string, isLogin: boolean, role: string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }

    public login(password: string): void {
        if (password === this.password) {
            this.isLogin = true;
            console.log("Đăng nhập thành công");
        } else {
            console.log("Sai mật khẩu");
        }
    }

    public logout(): void {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("Đăng xuất thành công");
        }
    }
}

class userAcc extends Account {
    public status: string;

    constructor(id: number, userName: string, password: string, isLogin: boolean, role: string, status: string) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }

    public override login(password: string): void {
        if (this.status === "active") {
            super.login(password);
        } else if (this.status === "banned") {
            console.log("Tài khoản đã bị khóa");
        }
    }
}

class adminAcc extends Account {
    public banUser(userId: number, usersList: userAcc[]): void {
        const user = usersList.find(u => u.id === userId);
        if (user) {
            user.status = "banned";
            console.log(`User ${user.userName} đã bị khóa`);
        } else {
            console.log("Không tìm thấy người dùng");
        }
    }
}

// Test
const user1 = new userAcc(1, "Hieu", "123456", false, "user", "active");
const user2 = new userAcc(2, "Phong", "abc123", false, "user", "active");
const admin = new adminAcc(99, "Admin", "adminpass", false, "admin");

user1.login("123456"); // Đăng nhập thành công
admin.banUser(1, [user1, user2]); // User Hieu đã bị khóa
user1.login("123456"); // Tài khoản đã bị khóa
