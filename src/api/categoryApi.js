
import API from "./axios";

// Get all categories
export const getAllCategories = async () => {
    const response = await API.get("/categories");
    return response.data;
};

// Get category by ID
export const getCategoryById = async (id) => {
    const response = await API.get(`/categories/${id}`);
    return response.data;
};

// Get category by slug
export const getCategoryBySlug = async (slug) => {
    const response = await API.get(
        `/categories/slug/${encodeURIComponent(slug)}`
    );
    return response.data;
};

// Create category - Admin only
export const createCategory = async (categoryData) => {
    const response = await API.post("/categories", categoryData);
    return response.data;
};

// Update category - Admin only
export const updateCategory = async (id, categoryData) => {
    const response = await API.put(`/categories/${id}`, categoryData);
    return response.data;
};

// Delete category - Admin only
export const deleteCategory = async (id) => {
    const response = await API.delete(`/categories/${id}`);
    return response.data;
};
