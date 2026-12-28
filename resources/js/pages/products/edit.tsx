import { Form, useForm } from "@inertiajs/react";
import { type SubmitEvent } from "react";
import { update } from "@/actions/App/Http/Controllers/ProductController";

interface Product {
    id: number;
    title: string;
    price: string;
    desc: string;
    isActive: boolean;
}

interface Props {
    product: Product;
}

const Edit = ({ product }: Props) => {
    const { data, setData, patch, processing, errors } = useForm({
        title: product.title,
        desc: product.desc,
        price: product.price,
        isActive: product.isActive ? "1" : "0",
    });

    const updateSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        patch(update.url(product.id));
    };
    return (
        <div className="w-1/2  mx-auto ">
            <form onSubmit={updateSubmit} className="flex flex-col space-y-4 ">
                <caption className="bold text-2xl  underline block">
                    Update Product
                </caption>

                <input
                    type="text"
                    name="title"
                    value={data.title}
                    onChange={(e) => setData("title", e.target.value)}
                    placeholder="Enter product title"
                    className="border py-1 px-4 rounded block"
                />
                {errors.title && (
                    <p className="text-red-500 text-sm mt-1">{errors.title}</p>
                )}
                <textarea
                    name="desc"
                    placeholder="Enter product description"
                    className="border py-1 px-4 rounded block"
                    onChange={(e) => setData("desc", e.target.value)}
                    value={data.desc}
                ></textarea>
                {errors.desc && (
                    <p className="text-red-500 text-sm mt-1">{errors.desc}</p>
                )}
                <input
                    type="text"
                    name="price"
                    onChange={(e) => setData("price", e.target.value)}
                    placeholder="Price"
                    value={data.price}
                    className="border py-1 px-4 rounded block"
                />

                <select
                    name="isActive"
                    value={data.isActive}
                    onChange={(e) => setData("isActive", e.target.value)}
                    // defaultValue={product.isActive ? "1" : "0"}
                    className="border py-1 px-4 rounded block"
                >
                    <option value="0">Inactive</option>
                    <option value="1">Active</option>
                </select>
                {errors.isActive && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.isActive}
                    </p>
                )}
                <input
                    type="submit"
                    disabled={processing}
                    value={processing ?  "Updating...": 'Update Product'}
                    className="border py-2 px-4 rounded block cursor-pointer "
                />
            </form>
        </div>
    );
};

export default Edit;
