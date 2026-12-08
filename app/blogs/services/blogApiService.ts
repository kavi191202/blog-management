
import type {BlogHeader,BlogInput,ApiResponse} from "../types/blogModel";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured");
}

const BLOG_URL = `${API_URL}/blogs`;

// Common JSON response handler
async function handleResponse<T>(
    response: Response
): Promise<ApiResponse<T>> {
    const result = await response.json();

    if (!response.ok || !result.status) {
        throw new Error(result.message || "API request failed");
    }

    return result as ApiResponse<T>;
}

// GET ALL BLOGS
export async function getBlogs(): Promise<BlogHeader[]> {
    const response = await fetch(BLOG_URL, {
        cache: "no-store"
    });

    const result = await handleResponse<BlogHeader[]>(response);

    return result.data;
}

// ADD BLOG
export async function addBlog(
    blog: BlogInput
): Promise<number> {
    const response = await fetch(BLOG_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(blog)
    });

    const result = await handleResponse<{ id: number }>(response);

    return result.data.id;
}

// UPDATE BLOG
export async function updateBlog(
    id: number,
    blog: BlogInput
): Promise<void> {
    const response = await fetch(`${BLOG_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(blog)
    });

    await handleResponse<null>(response);
}

// DELETE BLOG
export async function deleteBlog(id: number): Promise<void> {
    const response = await fetch(`${BLOG_URL}/${id}`, {
        method: "DELETE"
    });

    await handleResponse<null>(response);
}

// UPLOAD OR REPLACE IMAGE
export async function uploadBlogImage( id: number,image: File): Promise<void> {
    const formData = new FormData();

    formData.append("image", image);

    const response = await fetch(
        `${BLOG_URL}/${id}/image`,
        {
            method: "POST",
            body: formData
        }
    );

    await handleResponse<null>(response);
}

// DELETE BLOG IMAGE
export async function deleteBlogImage(
    id: number
): Promise<void> {
    const response = await fetch(
        `${BLOG_URL}/${id}/image`,
        {
            method: "DELETE"
        }
    );

    await handleResponse<null>(response);
}

// IMAGE URL
export function getBlogImageUrl(id: number): string {
    return `${BLOG_URL}/${id}/image`;
}

// GET ONE BLOG
export async function getBlogById(id: number): Promise<BlogHeader> {
    const response = await fetch(`${BLOG_URL}/${id}`, {
        cache: "no-store"
    });

    const result = await handleResponse<BlogHeader>(response);
    return result.data;
}
