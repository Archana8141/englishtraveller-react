
import API from "./axios";

// Get all subcategories
export const getAllSubcategories = async () => {
    const response = await API.get("/subcategories");
    return response.data;
};

// Get subcategory by ID
export const getSubcategoryById = async (id) => {
    const response = await API.get(`/subcategories/${id}`);
    return response.data;
};

// Get subcategory by slug
export const getSubcategoryBySlug = async (slug) => {
    const response = await API.get(
        `/subcategories/slug/${encodeURIComponent(slug)}`
    );
    return response.data;
};

// Create subcategory - Admin only
export const createSubcategory = async (subcategoryData) => {
    const response = await API.post("/subcategories", subcategoryData);
    return response.data;
};

// Update subcategory - Admin only
export const updateSubcategory = async (id, subcategoryData) => {
    const response = await API.put(
        `/subcategories/${id}`,
        subcategoryData
    );
    return response.data;
};

// Delete subcategory - Admin only
export const deleteSubcategory = async (id) => {
    const response = await API.delete(`/subcategories/${id}`);
    return response.data;
};
