function login(username, password) {
    if (username === "admin" && password === "demo") {
        return "Login successful";
    }
    return "Invalid credentials";
}