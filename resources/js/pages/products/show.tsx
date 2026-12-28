
interface Product {
    id: string | number;
    title: string;
    desc: string;
    isActive: boolean;
} 

interface Props {
    product: Product;
}

const Show = ({product}: Props) => {
  return (
    <div className="text-center mt-5">

        <h1 className="text-2xl">Products Details</h1>
        <ul className="w-1/2 mx-auto mt-5 text-start bg-accent p-4 rounded">
            <li><span className="font-bold">Title: </span>{product.title}</li>
            <li>{product.desc}</li>
            <li>{product.isActive ? 'Active': 'Inactive'}</li>
        </ul>
    </div>
  )
}

export default Show