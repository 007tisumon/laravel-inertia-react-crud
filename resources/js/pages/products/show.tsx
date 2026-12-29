import { index } from "@/actions/App/Http/Controllers/ProductController";
import { Link } from "@inertiajs/react";

interface Product {
    id: string | number;
    title: string;
    desc: string;
    isActive: boolean;
}

interface Props {
    product: Product;
}

const Show = ({ product }: Props) => {
    return (
        <div className="text-center mt-5">
            <h1 className="text-2xl">Products Details</h1>
            <ul className="w-1/2 mx-auto mt-5 text-start bg-accent p-4 rounded">
                <li>
                    <span className="font-bold text-gray-50/50">Title: </span>
                    {product.title}
                </li>
                <li>
                    <span className="font-bold text-gray-50/50">
                        Descrition:{" "}
                    </span>{" "}
                    <br />
                    {product.desc}
                </li>
                <li>
                    <span className="font-bold text-gray-50/50">Status: </span>
                    {product.isActive ? (
                        <span className="text-green-500"> Active</span>
                    ) : (
                        <span className="text-red-500"> Inactive</span>
                    )}
                </li>
            </ul>
            <div className="mt-4">
                <Link className="text-blue-500 hover:bg-blue-500 hover:text-white duration-300 rounded border px-2 py-3" href={index()}>
                    Back to Products
                </Link>
            </div>
        </div>
    );
};

export default Show;
