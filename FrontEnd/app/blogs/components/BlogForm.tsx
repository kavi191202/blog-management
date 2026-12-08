
"use client";

import { useEffect, useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import type { BlogHeader, BlogInput } from "../types/blogModel";
import BlogImage from "../components/BlogImage";

interface Props {
    blogheader?: BlogHeader | null;
    saving: boolean;
    onSubmit: (data: BlogInput, image: File | null) => Promise<void>;
}

const emptyForm: BlogInput = {
    blog_title: "",
    blog_description: ""
};

export default function BlogForm({blogheader = null, saving, onSubmit}: Props) {
    const [form, setForm] = useState<BlogInput>(emptyForm);
    const [image, setImage] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);

    useEffect(() => {
        setForm(blogheader ? {
            blog_title: blogheader.blog_title,
            blog_description: blogheader.blog_description
        } : emptyForm);

        setImage(null);
        setPreview(null);
    }, [blogheader]);

    useEffect(() => {
        if (!image) {
            setPreview(null);
            return;
        }

        const url = URL.createObjectURL(image);
        setPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [image]);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setForm(previous => ({
            ...previous,
            [name]: value
        }));
    };

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];

        if (!file) return;

        const allowed = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowed.includes(file.type)) {
            alert("Select JPG, PNG or WEBP image.");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Image must be smaller than 5 MB.");
            e.target.value = "";
            return;
        }

        setImage(file);
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        await onSubmit(form, image);
    };

    return (
        <form onSubmit={handleSubmit}
            className="bg-white border shadow-sm rounded-2xl p-6 md:p-8" >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                    <label className="block font-medium mb-2 text-gray-700">
                        Title *
                    </label>

                    <input
                        name="blog_title"
                        value={form.blog_title}
                        onChange={handleChange}
                        required
                        maxLength={100}
                        placeholder="Enter blog title"
                        className="w-full border rounded-lg p-3 text-black"
                    />
                </div>

              

                <div>
                    <label className="block font-medium mb-2 text-gray-700">
                         Description
                    </label>

                    <input
                        name="blog_description"
                        value={form.blog_description}
                        onChange={handleChange}
                        maxLength={100}
                        placeholder="Enter blog description"
                        className="w-full border rounded-lg p-3 text-black"
                    />
                </div>

            </div>

            <div className="mt-6">
                <label className="block font-medium mb-2 text-gray-700">
                     Image
                </label>

                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                    className="w-full border rounded-lg p-3 text-gray-700"
                />

                <p className="text-xs text-gray-500 mt-2">
                    JPG, PNG or WEBP. Maximum size 5 MB.
                    {blogheader && " Choose a new image to replace the current one."}
                </p>

                <div className="mt-4">
                    {preview ? (
                        <img
                            src={preview}
                            alt="New profile preview"
                            className="w-28 h-28 rounded-full object-cover border"
                        />
                    ) : blogheader ? (
                        <BlogImage
                            blogId={blogheader.blog_id}
                            hasImage={blogheader.has_image}
                            name={blogheader.blog_title}
                            className="w-28 h-28"
                        />
                    ) : null}
                </div>
            </div>

            <div className="mt-8 flex gap-3">
                <button
                    type="submit"
                    disabled={saving}
                    className="bg-blue-600 text-white px-7 py-3
                               rounded-lg hover:bg-blue-700
                               disabled:opacity-50"
                >
                    <i className="bi bi-floppy mx-2"></i>
                    {saving
                        ? "Saving..."
                        : blogheader
                            ? "Update"
                            : "Create"}
                </button>
            </div>
        </form>
    );
}
