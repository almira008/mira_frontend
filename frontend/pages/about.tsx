import Layout from "@/components/layout";
import { useEffect, useState } from "react";
import Image from 'next/image';


export default function About() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/account/user/1/`)
        .then(response  => {
          if (!response .ok) {
            throw Error("Could not fetch the data for that resource")
          }
          return response.json();
        })
        .then(data => {
          setIsLoading(false);
          setUser(data);
        })
        .catch(error => {
          setIsLoading(false);
          console.log(error.message);
        })
    }, 1);
  }, []);

  // const signature: string | null = user ? user.first_name : null;
  // const aboutMe: string | null = user? user.about_me: null;

  return (
    <>
      <Layout navName="About Me">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 flex-grow">
          <div className="py-16">
            <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
              <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                <div className="md:5/12 lg:w-5/12">
                  <Image className="rounded-lg border-4 border-relax-green" src="/pic.jpeg" alt="image" loading="lazy" width={450} height={450} />
                </div>
                <div className="md:7/12 lg:w-6/12">
                  {/* <div dangerouslySetInnerHTML={{ __html: aboutMe }} />
                  <p className="text-right">
                    {isLoading && "Loading..."}
                    {signature && "-" + signature}
                  </p> */}
                  <h2>Hi, welcome to my page!</h2>
                  <p className="mt-6 text-gray-600">I&apos;ll be posting random topics here that I know would help anyone, whether coding, traveling or even cooking.</p>
                  <p className="mt-4 text-gray-600">I have not much to say for now, I&apos;ll probably fill this out when I have some free time.</p>
                  <p className="text-right">- Almira</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}

