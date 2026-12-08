
export interface BlogHeader {
    blog_id: number;
    blog_title: string;
    blog_description: string;
    blog_image_id: string;
    // course: string;
    has_image: boolean | number;
    created_at?: string;
    updated_at?: string;
}

export interface BlogInput {
    blog_title: string;
    blog_description: string;
    // phone: string;
    // course: string;
}

export interface ApiResponse<T> {
    status: boolean;
    message: string;
    data: T;
}
