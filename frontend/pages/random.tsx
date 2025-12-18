import React, { useState } from "react";
import Layout from "@/components/layout";
import Tags from "./tags";
import useSWR from 'swr';
import moment from 'moment';
import Image from 'next/image';


const fetcher = (...args: [RequestInfo, RequestInit?]) =>
  fetch(...args).then((res: Response) => res.json());


export default function Random() {
  const [pageIndex, setPageIndex] = useState(1);
  const [selectedTags, setSelectedTags] = useState([]);

  const handleTagChange = (tag) => {
    setSelectedTags(prevTags => {
      if (prevTags.includes(tag)) {
        return prevTags.filter(t => t !== tag);
      } else {
        return [...prevTags, tag];
      }
    });
  }
  const tagParams = selectedTags.map(tag => `tags=${tag}`).join('&');
  const postsRequestURL = `/api/stories/?page=${pageIndex}${tagParams && `&` + tagParams}`;
  const { data, error } = useSWR(`${process.env.NEXT_PUBLIC_API_URL}${postsRequestURL}`, fetcher);

  if (error) return <div>Failed to load</div>
  if (!data) return <div>Loading...</div>

  return (
    <>
      <Layout navName="Random">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 flex-grow">
          <div className="px-2 py-2">
            <div className="container flex justify-between mx-auto">
              <div className="w-full lg:w-8/12">
                {data.results.length === 0 && 
                  <div className="max-w-4xl px-10 py-6 mx-auto bg-white rounded-lg shadow-md">
                    No posts found
                  </div>
                }
                {data.results.map((item, index) => {
                  return (
                    <div key={index} className="rounded-xl border p-5 shadow-md bg-white mt-5">
                      <div className="flex w-full items-center justify-between border-b pb-3">
                        <div className="flex items-center space-x-3">
                          <div className="h-8 w-8 rounded-full bg-slate-400">
                            <Image src="/avatar.jpg" alt="avatar" className="rounded-full sm:block" width={250} height={250} />
                          </div>
                          <div className="text-lg font-bold text-slate-700">Almira</div>
                        </div>
                        <div className="flex items-center space-x-8">
                          <div className="text-xs text-neutral-500">{moment(item.date_posted).fromNow()}</div>
                        </div>
                      </div>
                      <div className="mt-4 mb-3">
                        <div dangerouslySetInnerHTML={{ __html: item.html_content }} />
                      </div>
                      <div  className="flex flex-wrap justify-left gap-2">
                        {item.tags.map((tag, i) => {
                          return (
                            <button key={i} 
                              className="rounded-2xl border bg-neutral-100 px-1 text-xs font-semibold">{tag}</button>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
                
                <div className="mt-8">
                  <div className="flex">
                    <button
                      className={`px-3 py-2 mx-1 font-medium text-gray-700 bg-white rounded-md hover:bg-blue-500 hover:text-white ${pageIndex * 2 == 2 ? 'cursor-not-allowed' : ''}`}
                      disabled={pageIndex * 2 == 2 ? true : false}
                      onClick={() => setPageIndex(pageIndex - 1)}>
                      Previous
                    </button>
                    <button
                      className={`px-3 py-2 mx-1 font-medium text-gray-700 bg-white rounded-md hover:bg-blue-500 hover:text-white ${pageIndex * 2 == data.count ? 'cursor-not-allowed' : ''}`}
                      disabled={pageIndex * 2 == data.count ? true : false}
                      onClick={() => setPageIndex(pageIndex + 1)}>
                      Next
                    </button>
                  </div>
                </div>

              </div>
              <div className="hidden w-4/12 -mx-8 lg:block">
                <Tags onTagChange={handleTagChange}/>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  )
}