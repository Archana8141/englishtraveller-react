
import API from "./axios";

// Register
export const registerUser = async (userData) => {
    const response = await API.post("/auth/register", userData);
    return response.data;
};

// Login
export const loginUser = async (loginData) => {
    const response = await API.post("/auth/login", loginData);

    // Adjust this according to your actual login response
    const token = response.data.accessToken || response.data.token;

    if (token) {
        localStorage.setItem("accessToken", token);
    }

    return response.data;
};

// Refresh token
export const refreshAccessToken = async (refreshData) => {
    const response = await API.post(
        "/auth/refresh-token",
        refreshData
    );

    const token = response.data.accessToken || response.data.token;

    if (token) {
        localStorage.setItem("accessToken", token);
    }

    return response.data;
};

// Get logged-in user profile
export const getProfile = async () => {
    const response = await API.get("/auth/profile");
    return response.data;
};

// Logout
export const logoutUser = async (logoutData = {}) => {
    try {
        const response = await API.post("/auth/logout", logoutData);
        return response.data;
    } finally {
        localStorage.removeItem("accessToken");
    }
};
