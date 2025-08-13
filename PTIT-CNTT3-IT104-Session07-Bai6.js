class Account {
    constructor(id, userName, password, isLogin, role) {
        this.id = id; // public
        this.userName = userName; // public
        this.#password = password; // private
        this.isLogin = isLogin; // public
        this.role = role; // public
    }

    // private field
    #password;

    login(password) {
        if (password === this.#password) {
            this.isLogin = true;
            console.log("Đăng nhập thành công");
        } else {
            console.log("Sai mật khẩu");
        }
    }

    logout() {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("Đăng xuất thành công");
        }
    }
}

class userAcc extends Account {
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
        this.status = status; // active hoặc banned
    }

    login(password) {
        if (this.status === "active") {
            super.login(password);
        } else if (this.status === "banned") {
            console.log("Tài khoản đã bị khóa");
        }
    }
}

class adminAcc extends Account {
    banUser(userId, usersList) {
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
