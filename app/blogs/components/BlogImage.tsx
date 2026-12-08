
"use client";

import { useState } from "react";
import { getBlogImageUrl } from "../services/blogApiService";

interface Props {
    blogId: number;
    hasImage: boolean | number;
    name: string;
    className?: string;
}

export default function BlogImage({
    blogId,
    hasImage,
    name,
    className = "w-20 h-20"
}: Props) {
    const [failed, setFailed] = useState(false);

    if (!Boolean(hasImage) || failed) {
        return (
            <div className={`${className} rounded-full bg-blue-100
                            text-blue-700 flex items-center
                            justify-center text-2xl font-bold`}>
                {name.charAt(0).toUpperCase()}
            </div>
        );
    }

    return (
        <img
            src={getBlogImageUrl(blogId)}
            alt={`${name} profile`}
            className={`${className} rounded-full object-cover`}
            onError={() => setFailed(true)}
        />
    );
}
