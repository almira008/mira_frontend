import Link from "next/link";
import { useState } from "react";
import useSWR from 'swr';
import Image from 'next/image';


const fetcher = (...args: [RequestInfo, RequestInit?]) =>
    fetch(...args).then((res: Response) => res.json());


export default function Posts({ category, tags }){
    const [pageIndex, setPageIndex] = useState(1);
    const tagParams = (tags || []).map(tag => `tags=${tag}`).join('&');
    const postsRequestURL = `/api/posts/?page=${pageIndex}&category=${category}${tagParams && `&` + tagParams}`;
    const { data, error } = useSWR(`${process.env.NEXT_PUBLIC_API_URL}${postsRequestURL}`, fetcher);

    if (error) return <div>Failed to load</div>
    if (!data) return <div>Loading...</div>

    const options: Intl.DateTimeFormatOptions = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
    };

    const pageSize: number = Number(process.env.NEXT_PUBLIC_PAGE_SIZE);

    return (
        <>
            <div className="mt-6">
                {data.results.length === 0 &&
                    <div className="max-w-4xl px-10 py-6 mx-auto bg-white rounded-lg shadow-md">
                        No posts found
                    </div>
                }
                {(data.results || []).map((item, index) => {
                    return (
                        <div key={index}  className="max-w-4xl px-10 py-6 mx-auto bg-white rounded-lg shadow-md mb-5">
                            <div className="flex items-center justify-between"><span className="font-light text-gray-600">{new Date(item.date_posted).toLocaleString("en-US", options)}</span><a href="#"
                                    className="px-2 py-1 font-bold text-gray-100 bg-gray-600 rounded hover:bg-gray-500">{item.category.name}</a>
                            </div>
                            <div className="mt-2"><a href="#"
                                className="text-2xl font-bold text-gray-700 hover:underline">{item.title}</a>
                                <p className="mt-2 text-gray-600">
                                    {item.text_content.length > 200 ? item.text_content.substring(0, 200) + "..." : item.text_content}
                                </p>
                            </div>
                            <div className="flex items-center justify-between mt-4">
                                <Link href={"/post/" +  item.slug } className="text-blue-500 hover:underline">Read more</Link>
                                <div>
                                    <a href="#" className="flex items-center">
                                        <Image
                                            src="/avatar.jpg"
                                            alt="avatar" className="hidden object-cover w-10 h-10 mx-4 rounded-full sm:block"
                                            width={250} height={250} />
                                        <h1 className="font-bold text-gray-700 hover:underline">Almira</h1>
                                    </a>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
            <div className="mt-8">
                <div className="flex">
                    <button
                        className={`px-3 py-2 mx-1 font-medium text-gray-700 bg-white rounded-md hover:bg-blue-500 hover:text-white ${pageIndex * 2 == 2 ? 'cursor-not-allowed' : ''}`}
                        disabled={pageIndex * pageSize == pageSize ? true: false}
                        onClick={() => setPageIndex(pageIndex - 1)}>
                        Previous
                    </button>
                    <button
                        className={`px-3 py-2 mx-1 font-medium text-gray-700 bg-white rounded-md hover:bg-blue-500 hover:text-white ${pageIndex * 2 == data.count ? 'cursor-not-allowed' : ''}`}
                        disabled={pageIndex * pageSize == data.count ? true : false}
                        onClick={() => setPageIndex(pageIndex + 1)}>
                        Next
                    </button>
                </div>
            </div>
        </>
    );
}