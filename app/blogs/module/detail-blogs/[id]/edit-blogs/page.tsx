
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import type { BlogHeader, BlogInput } from "../../../../types/blogModel";
import BlogForm from "../../../../components/BlogForm";
import { getBlogById, updateBlog, uploadBlogImage} from "../../../../services/blogApiService";

export default function EditBlogPage() {
    const params = useParams<{ id: string }>();
    const router = useRouter();

    const id = Number(params.id);

    const [blog, setBlog] = useState<BlogHeader | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadBlog() {
            try {
                if (!Number.isInteger(id) || id <= 0) {
                    throw new Error("Invalid blog ID");
                }

                const data = await getBlogById(id);
                setBlog(data);

            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Unable to load blog"
                );
            } finally {
                setLoading(false);
            }
        }

        void loadBlog();
    }, [id]);

    const handleSubmit = async (
        data: BlogInput,
        image: File | null
    ) => {
        try {
            setSaving(true);
            setError("");

            await updateBlog(id, data);

            if (image) {
                await uploadBlogImage(id, image);
            }

            router.push(`/blogs/${id}`);

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to update blog"
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <p className="text-center py-20">
                Loading blog...
            </p>
        );
    }

    if (!blog) {
        return (
            <main className="max-w-4xl mx-auto p-6">
                <p className="text-red-600">
                    {error || "Blog not found"}
                </p>

                <Link href="/" className="text-blue-600">
                    Back to Home
                </Link>
            </main>
        );
    }

    return (
        <main className="max-w-4xl mx-auto px-5 py-10">

            <Link
                href={`/blogs/module/detail-blogs/${id}`}
                className="text-blue-600"
            >
                ← Back to Blog Details
            </Link>

            <h1 className="text-xl font-bold mt-6 mb-2 text-blue-600">
                Edit Blog
            </h1>

            <p className="text-gray-500 mb-7 text-sm">
                Update blog information and image.
            </p>

            {error && (
                <div className="bg-red-100 text-red-700 p-3
                                rounded-lg mb-5">
                    {error}
                </div>
            )}

            <BlogForm
                blogheader={blog}
                saving={saving}
                onSubmit={handleSubmit}
            />

        </main>
    );
}
