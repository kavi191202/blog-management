
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {addBlog,uploadBlogImage} from "../../services/blogApiService";
import type {  BlogInput } from "../../types/blogModel";
import BlogForm from "../../components/BlogForm";

export default function AddBlogPage() {
    const router = useRouter();

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (data: BlogInput, image: File | null) => {
        try {
            setSaving(true);
            setError("");

            const blogId = await addBlog(data);

            if (image) {
                await uploadBlogImage(blogId, image);
            }

            router.push(`/blogs/${blogId}`);

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to create blog"
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <main className="max-w-4xl mx-auto px-5 py-10">

            <Link href="/" className="text-blue-600">
                ← Back to Home
            </Link>

            <h1 className="text-xl font-bold mt-6 mb-2 text-blue-600">
                Add New Blog
            </h1>

            <p className="text-gray-500 mb-7 text-sm">
                Enter blog information and upload a image.
            </p>

            {error && (
                <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-5">
                    {error}
                </div>
            )}

            <BlogForm
                saving={saving}
                onSubmit={handleSubmit}
            />

        </main>
    );
}
