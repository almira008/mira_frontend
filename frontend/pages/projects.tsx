import React from "react";
import Layout from "@/components/layout";

import useSWR from "swr";
import Link from "next/link";


const fetcher = (...args: [RequestInfo, RequestInit?]) =>
  fetch(...args).then((res: Response) => res.json());


export default function Projects() {
  const { data, error } = useSWR(`${process.env.NEXT_PUBLIC_API_URL}/api/projects/`, fetcher);

  if (error) return <div>Failed to load</div>
  if (!data) return <div>Loading...</div>

  return (
    <>
      <Layout navName="Projects">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 flex-grow">
          {data.length === 0 &&
            <div className="max-w-4xl px-10 py-6 mx-auto bg-white rounded-lg shadow-md">
              No projects found
            </div>
          }

          <div className="max-w-5xl mx-auto">
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-3 sm:gap-5 not-prose">
              {data.map((item, index) => (
                <Link href={item.link} target="_blank" key={index} passHref={true}
                  className="relative flex flex-col items-start justify-between p-6 rounded-xl border border-gray-200 dark:border-gray-800 dark:bg-black bg-white group">
                  
                  <div className="flex items-center justify-between w-full mb-4 ">
                    <h3 className="relative h-5 md:h-6">{item.title}</h3>
                    {item.link && 
                      <span className="opacity-0 -translate-x-2 flex-shrink-0 group-hover:translate-x-0 py-1 px-2.5 text-[0.6rem] group-hover:opacity-100 transition-all ease-out duration-200 rounded-full bg-relax-green dark:bg-relax-green dark:text-white text-gray-50 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"
                          className="w-3 translate-x-0.5 h-3">
                          <path fill-rule="evenodd"
                            d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                            clip-rule="evenodd"></path>
                        </svg>
                      </span>
                    }
                  </div>
                  <span className="relative text-xs md:text-sm text-gray-600 dark:text-gray-400">{item.description}</span>
                  <div className="flex flex-wrap justify-left gap-2 pt-3">
                    {item.tags.map((tag, i) => {
                      return (
                        <span key={i}
                          className="bg-gray-100 rounded-full px-3 py-1 text-sm font-semibold text-gray-600">{tag}</span>
                      )
                    })}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}
