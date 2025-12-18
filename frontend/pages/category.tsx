import useSWR from 'swr';
import { useState } from 'react'


const fetcher = (...args: [RequestInfo, RequestInit?]) =>
    fetch(...args).then((res: Response) => res.json());

export default function Category({ onCategoryClick }) {
    const { data, error } = useSWR(`${process.env.NEXT_PUBLIC_API_URL}/api/categories/`, fetcher);
    const [selectedCategory, setCategory] = useState("");

    if (error) return <div>Failed to load</div>
    if (!data) return <div>Loading...</div>

    return (
        <>
            <div className="px-8 mt-10">
                <h1 className="mb-4 text-xl font-bold text-gray-700">Categories</h1>
                <div className="flex flex-col max-w-sm px-4 py-6 mx-auto bg-white rounded-lg shadow-md">
                    {data.length === 0 && "No categories found."}
                    <ul>
                    {data.map((item, index) => {
                        return (
                            <li key={index} onClick={() => {
                                setCategory(item.name)
                                onCategoryClick(item.name)
                            }}>
                                <a href="#" className="mx-1 font-bold text-gray-700 hover:text-gray-600 hover:underline">-{item.name}</a>
                            </li>
                        )
                    })}
                    </ul>
                </div>
            </div>
        </>
    );
}
