import { useState } from "react";
import useSWR from "swr";


const fetcher = (...args: [RequestInfo, RequestInit?]) =>
    fetch(...args).then((res: Response) => res.json());


interface TagsProps {
  onTagChange: (tagName: string) => void;
}

interface Tag {
  name: string;
}

export default function Tags({ onTagChange }: TagsProps) {

    const { data, error } = useSWR(`${process.env.NEXT_PUBLIC_API_URL}/api/tags/`, fetcher);
    const [selectedTags, setSelectedTags] = useState<string[]>([]);

    if (error) return <div>Failed to load</div>
    if (!data) return <div>Loading...</div>

    const handleClick = (tagName: string) => {
        onTagChange(tagName)
        setSelectedTags(prevTags => {
            if (prevTags.includes(tagName)) {
                return prevTags.filter(t => t !== tagName);
            } else {
                return [...prevTags, tagName];
            }
        });
    }

    return (
        <>
            <div className="px-8 mt-10">
                <h1 className="mb-4 text-xl font-bold text-gray-700">Tags</h1>
                <div className="flex flex-col max-w-sm px-4 py-6 mx-auto bg-white rounded-lg shadow-md">
                    <div  className="flex flex-wrap justify-center gap-2">
                        {data.length === 0 && "No tags found."}
                        {data.map((item: Tag, index: number) => {
                            return (
                                    <button key={index}
                                        onClick={() => handleClick(item.name)}
                                    className={`cursor-pointer transition-colors duration-300 rounded-full bg-gray-100 px-3 py-1 text-sm font-semibold hover:text-orange-500 text-gray-600 hover:${selectedTags.includes(item.name) ? 'text-gray-600 text-orange-500' : 'text-orange-500 text-gray-600'}`}>
                                            {item.name}
                                    </button>
                                )    
                            })
                        }
                    </div>
                </div> 
            </div>
        </>
    );
}