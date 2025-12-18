import React, { useState } from "react";

import Layout from "@/components/layout";
import Category from "./category";
import Posts from "./posts";
import Tags from "./tags";


export default function Home() {
  const [selectedCategory, setCategory] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);

  const handleTagChange = (tag) => {
    setSelectedTags(prevTags => {
      if (prevTags.includes(tag)){
        return prevTags.filter(t => t !== tag)
      } else {
        return [...prevTags, tag]
      } 
    })
    console.log(selectedTags)
  }

  return (
    <>
      <Layout navName="Home">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 flex-grow">
          <div className="px-2 py-2">
            <div className="container flex justify-between mx-auto">
              <div className="w-full lg:w-8/12">
                <Posts category={selectedCategory} tags={selectedTags} />
              </div>
              <div className="hidden w-4/12 -mx-8 lg:block">
                <Category onCategoryClick={(category) => {setCategory(category)}} />
                <Tags onTagChange={handleTagChange}/>
              </div>
            </div>
          </div>
        </div>

      </Layout>
    </>
  );
}
