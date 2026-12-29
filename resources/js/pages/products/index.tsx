import {
    show,
    edit,
    create,
    destroy
} from "@/actions/App/Http/Controllers/ProductController";
import { Link } from "@inertiajs/react";

interface Product {
    id: number;
    title: string;
    desc: string;
    isActive: boolean;
}

interface Props {
    products: Product[];
}

const Index = ({ products }: Props) => {
    return (
        <>
            <div className="w1/2 mx-auto text-center">
                <h1 className="text-2xl bold">Products List</h1>
                <hr />
                <div className="mt-3">
                    <Link
                        href={create()}
                        className="  py-2 px-2 border bg-blue-500/40 hover:bg-blue-500 rounded transition duration-300 "
                    >
                        Create Product
                    </Link>
                </div>
                <ul className="space-y-2 mt-5">
                    {products.map((product) => (
                        <li className="py-3 bg-gray-50/20" key={product.id}>
                            <Link
                                className="hover:underline"
                                href={show.url(product.id)}
                            >
                                {product.title}
                            </Link>
                            <div className="mt-4 text-gray-500 mx-4 flex justify-between items-center">
                                <div className="">
                                    {" "}
                                    <Link
                                        className="hover:text-blue-600 py-1 px-4 bg-slate-200 rounded-2xl"
                                        href={edit.url(product.id)}
                                    >
                                        Edit
                                    </Link>
                                </div>
                                <div className="">
                                    <Link
                                        href={destroy(product.id)}
                                        onBefore={() =>
                                            confirm(
                                                "Are you sure you want to delete this product?",
                                            )
                                        }
                                        className="hover:text-blue-600 py-1 px-4 bg-slate-200 cursor-pointer rounded-2xl"
                                    >
                                        Delete
                                    </Link>
                                    {/* <button
                                        onClick={() => destroy(product.id)}
                                        className="hover:text-blue-600 py-1 px-4 bg-slate-200 cursor-pointer rounded-2xl"
                                    >
                                        Delete
                                    </button> */}
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
};

export default Index;
