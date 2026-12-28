import { show, edit } from "@/actions/App/Http/Controllers/ProductController";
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

                <ul className="space-y-2">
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
                                        className="hover:text-blue-600 py-1 px-4 bg-slate-200 rounded-2xl"
                                        href={edit.url(product.id)}
                                    >
                                        Delete
                                    </Link>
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
