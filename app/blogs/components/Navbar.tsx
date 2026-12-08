
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="bg-white border-b sticky top-0 z-20">
            <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
                <Link href="/" className="text-xl font-bold text-blue-700">
                    Blog Management
                </Link>
                <div className="flex items-center gap-5">
                    <Link href="/" className={`font-medium ${  pathname === "/" ? "text-blue-600"  : "text-gray-600" }`}>
                        Home
                    </Link>

                    <Link href="/blogs/module/create-blogs" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                    >
                        + Add Blog
                    </Link>
                </div>

            </div>
        </nav>
    );
}
