import Layout from "@/components/layout";
import useSWR from "swr";
import { useRouter } from 'next/router';
import Image from 'next/image';


const fetcher = (...args: [RequestInfo, RequestInit?]) =>
  fetch(...args).then((res: Response) => res.json());


export default function Post() {
  const router = useRouter()
  const { slug } = router.query
  const { data, error } = useSWR(`${process.env.NEXT_PUBLIC_API_URL}/api/post/${slug}`, fetcher);
  const htmlContent: string | null = data ? data.html_content : null;

  if (error) return <div>Failed to load</div>
  if (!data) return <div>Loading...</div>

  return (
    <>
      <Layout navName="Post">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="mb-4 md:mb-0 w-full relative bg-white px-15 py-10 pl-10 pr-10">
            <div className="px-4 lg:px-0">
              <h2 className="text-2xl font-semibold text-gray-800 leading-tight">
                {data && data.title}
              </h2>
              <a
                href="#"
                className="py-2 text-relax-green inline-flex items-center justify-center mb-2"
              >
                {data && data.category.name}
              </a>
              <div className="flex py-2">
                <Image src="/avatar.jpg" alt="" className="h-10 w-10 rounded-full mr-2 object-cover" width={250} height={250} />
                <div>
                  <p className="font-semibold text-gray-700 text-sm"> Almira </p>
                  <p className="font-semibold text-gray-600 text-xs"> Editor </p>
                </div>
              </div>
            </div>
            <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
          </div>
        </div>
      </Layout>
    </>
  );
}