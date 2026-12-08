
"use client";

import { useEffect, useState } from "react";
import type { BlogHeader } from "../app/blogs/types/blogModel";
import { getBlogs } from "../app/blogs/services/blogApiService";
import BlogCard from "../app/blogs/components/BlogCard";

export default function Home() {
    const [blogs, setBlogs] = useState<BlogHeader[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadBlogs() {
            try {
                const data = await getBlogs();
                setBlogs(data);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Unable to load blogs"
                );
            } finally {
                setLoading(false);
            }
        }

        void loadBlogs();
    }, []);

    return (
        <main className="max-w-7xl mx-auto px-5 py-10">

            <div className="flex flex-col sm:flex-row
                            sm:items-center sm:justify-between mb-8">

                <div>
                    <h1 className="text-3xl font-bold text-blue-600">
                        Blogs Directory
                    </h1>

                    <p className="text-gray-500 mt-2">
                        View and manage all blog posts.
                    </p>
                </div>

                <div className="mt-4 sm:mt-0 bg-blue-50
                                text-blue-700 rounded-lg px-4 py-3">
                    Total Blogs: {blogs.length}
                </div>

            </div>

            {loading && (
                <p className="text-center py-16 text-gray-500">
                    Loading blogs...
                </p>
            )}

            {error && (
                <div className="bg-red-100 text-red-700 p-4 rounded-lg">
                    {error}
                </div>
            )}

            {!loading && !error && blogs.length === 0 && (
                <div className="bg-white rounded-xl p-12 text-center border">
                    <h2 className="text-xl font-semibold">
                        No blogs found
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Add your first blog to get started.
                    </p>
                </div>
            )}

            {!loading && blogs.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2
                                xl:grid-cols-3 gap-5">

                    {blogs.map((blog) => (
                        <BlogCard
                            key={blog.blog_id}
                            blog={blog}
                        />
                    ))}

                </div>
            )}

        </main>
    );
}
