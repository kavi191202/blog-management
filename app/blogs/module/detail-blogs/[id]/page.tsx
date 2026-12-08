
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import type { BlogHeader } from "../../../types/blogModel";
import { getBlogById,deleteBlog,deleteBlogImage,} from "../../../services/blogApiService";
import BlogImage from "../../../components/BlogImage";

export default function BlogDetailsPage() {
    const params = useParams<{ id: string }>();
    const router = useRouter();

    const id = Number(params.id);

    const [blog, setBlog] = useState<BlogHeader | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function loadBlog() {
        try {
            if (!Number.isInteger(id) || id <= 0) {
                throw new Error("Invalid blog ID");
            }

            setError("");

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

    useEffect(() => {
        void loadBlog();
    }, [id]);

    const handleDelete = async () => {
        if (!window.confirm("Delete this blog permanently?")) {
            return;
        }

        try {
            await deleteBlog(id);
            router.push("/");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to delete blog"
            );
        }
    };

    const handleDeleteImage = async () => {
        if (!window.confirm("Remove this blog's image?")) {
            return;
        }

        try {
            await deleteBlogImage(id);
            await loadBlog();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to remove image"
            );
        }
    };

    if (loading) {
        return <p className="text-center py-20">Loading Blogs...</p>;
    }

    if (error || !blog) {
        return (
            <main className="max-w-4xl mx-auto p-6">
                <p className="text-red-600">
                    {error || "Blog not found"}
                </p>

                <Link href="/" className="text-blue-600 mt-4 inline-block">
                    ← Back to Home
                </Link>
            </main>
        );
    }

    return (
        <main className="max-w-4xl mx-auto px-5 py-10">

            <Link href="/" className="text-blue-600">
                ← Back to Blogs
            </Link>

            <div className="bg-white border rounded-2xl shadow-sm
                            mt-6 overflow-hidden">

                <div className="bg-blue-700 h-32" />

                <div className="px-6 pb-8">

                    <div className="-mt-16 flex flex-col sm:flex-row
                                    sm:items-end sm:justify-between gap-4">

                        <BlogImage
                            blogId={blog.blog_id}
                            hasImage={blog.has_image}
                            name={blog.blog_title}
                            className="w-32 h-32 border-4 border-white"
                        />

                        <div className="flex flex-wrap gap-3">
                            <Link
                                href={`/blogs/module/detail-blogs/${blog.blog_id}/edit-blogs`}
                                className="bg-blue-600 text-white px-5 py-2
                                           rounded-lg"
                            >
                               <i className="bi bi-pencil-square"></i> Edit 
                            </Link>
                            
                              <button
                                onClick={handleDelete}
                                className="bg-red-600 text-white
                                           px-5 py-2 rounded-lg"
                            >
                              <i className="bi bi-trash3"></i>   Delete
                            </button>

                            {Boolean(blog.has_image) && (
                                <button
                                    onClick={handleDeleteImage}
                                    className="bg-gray-600 text-white
                                               px-5 py-2 rounded-lg"
                                >
                                 <i className="bi bi-trash3"></i>   Remove Image
                                </button>
                            )}

                          
                        </div>
                    </div>

                    <h1 className="text-xl font-bold mt-6 text-black">
                        {blog.blog_title}
                    </h1>

                 

                    <hr className="my-7" />

                    <h2 className="text-xl font-semibold mb-5 text-gray-800">
                        Blog Information
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <div>
                            <p className="text-gray-500 text-sm">
                                Blog ID
                            </p>
                            <p className="font-medium mt-1 text-black">
                                {blog.blog_id}
                            </p>
                        </div>
                            <div>
                            <p className="text-gray-500 text-sm">
                                Post Date
                            </p>
                            <p className="font-medium mt-1 text-black">
                                {blog.created_at
                                    ? new Date(blog.created_at).toLocaleDateString()
                                    : "-"}
                            </p>
                        </div> 
  <div>
                            <p className="text-gray-500 text-sm">
                                Title
                            </p>
                            <p className="font-medium mt-1 text-black">
                                {blog.blog_title || "Title not specified"}
                            </p>
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm">
                                Description
                            </p>
                            <p className="font-medium mt-1 text-black">
                                {blog.blog_description || "Content not specified"}
                            </p>
                        </div>

                       

                     

                    </div>
                </div>
            </div>
        </main>
    );
}
