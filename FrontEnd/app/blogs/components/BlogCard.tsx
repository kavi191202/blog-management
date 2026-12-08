
import Link from "next/link";
import type { BlogHeader } from "../types/blogModel";
import BlogImage from "../components/BlogImage";
import { formatDate } from '../services/dateFormateService';

interface Props {
    blog: BlogHeader;
}

export default function BlogCard({ blog }: Props) {
    return (
        <Link
            href={`/blogs/module/detail-blogs/${blog.blog_id}`}
            className="block bg-white border rounded-2xl p-5
                       shadow-sm hover:shadow-lg hover:-translate-y-1
                       transition duration-200"
        >
      
            <div className="flex items-center gap-4">

                <BlogImage
                    blogId={blog.blog_id}
                    hasImage={blog.has_image}
                    name={blog.blog_title}
                    className="w-20 h-20"
                />

                <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-bold text-gray-800
                                   truncate">
                        {blog.blog_title}
                    </h3>

                    <p className="text-sm text-gray-500 truncate">
                        {blog.blog_description}
                    </p> 
                </div>

            </div>

            <div className="mt-5 pt-4 border-t flex justify-between
                            items-center">
                <span className="text-xs text-gray-400" title="post date">
                    <i className="bi bi-clock mx-2"></i> 
                    {formatDate(blog.created_at)}
                </span>

                <span className="text-sm font-medium text-blue-600">
                    View  <i className="bi bi-arrow-right-circle"></i>
                </span>
            </div>
        </Link>
    );
}
