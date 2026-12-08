
import API from "./axios";

// Get all blogs
export const getAllBlogs = async () => {
    const response = await API.get("/blogs");
    return response.data;
};

// Get blog by ID
export const getBlogById = async (id) => {
    const response = await API.get(`/blogs/${id}`);
    return response.data;
};

// Get blog by URL / slug
export const getBlogByUrl = async (blogUrl) => {
    const response = await API.get(
        `/blogs/url/${encodeURIComponent(blogUrl)}`
    );
    return response.data;
};

// Get blog FAQs
export const getBlogFaqs = async (id) => {
    const response = await API.get(`/blogs/${id}/faqs`);
    return response.data;
};

// Create blog - Admin only
export const createBlog = async (blogData) => {
    const response = await API.post("/blogs", blogData);
    return response.data;
};

// Update blog - Admin only
export const updateBlog = async (id, blogData) => {
    const response = await API.put(`/blogs/${id}`, blogData);
    return response.data;
};

// Delete blog - Admin only
export const deleteBlog = async (id) => {
    const response = await API.delete(`/blogs/${id}`);
    return response.data;
};
