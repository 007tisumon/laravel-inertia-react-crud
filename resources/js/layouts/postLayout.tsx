import {
    create,
    index,
} from "@/actions/App/Http/Controllers/ProductController";
import { Link } from "@inertiajs/react";
import { ReactNode } from "react";

const PostLayout = ({ children }: { children: ReactNode }) => {
    return (
        <>
            <ul className=" bg-gray-300 py-7 px-20 flex justify-between items-center">
                <li>
                    <Link
                        href={index()}
                        className="text-blue-500 hover:bg-blue-500 hover:text-white duration-300 rounded border px-2 py-3"
                    >
                        Home
                    </Link>
                </li>
                <li>
                    <Link
                        href={create()}
                        className="text-blue-500 hover:bg-blue-500 hover:text-white duration-300 rounded border px-2 py-3"
                    >
                        Create
                    </Link>
                </li>
            </ul>

            <main>{children}</main>
        </>
    );
};

export default PostLayout;
