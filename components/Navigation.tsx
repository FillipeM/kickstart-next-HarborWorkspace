import Link from "next/link";
import type { Page } from "@/lib/types";

interface NavigationProps {
    pages: Page[];
}

export default function Navigation({ pages }: NavigationProps) {
    return (
        <header className="border-b border-slate-200 bg-white">
            <nav aria-label="Main navigation"
                className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
                <Link href="/" className="text-lg font-bold text-slate-900"> Harbor Workspace </Link>
                <ul className="flex flex-wrap gap-x-5 gap-y-2">
                    {pages.map((page) => {
                        const path = page.url;

                        if (!path ||
                            path !== path.trim() ||
                            !path.startsWith("/") ||
                            path.startsWith("//") ||
                            path.includes("\\")
                        ) {
                            throw new Error(`Invalid navigation URL (${path}) for page: ${page.title}`,);
                        }

                        return (
                            <li key={page.uid}>
                                <Link href={path} className="text-sm font-medium text-slate-700 hover:text-blue-700">
                                {path === "/" ? "Home" : page.title}
                                </Link>
                            </li>
                        )
                    })}
                </ul>
            </nav>
        </header>
    );
}