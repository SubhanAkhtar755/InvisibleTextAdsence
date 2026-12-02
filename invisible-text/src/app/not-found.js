import Link from "next/link";
import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";

export const metadata = {
  title: "404 - Page Not Found",
  description:
    "Oops! The page you are looking for does not exist on InvisibleMsg.",
};

export default function NotFoundPage() {
  return (
    <>
       <InvisibleHeader />


      <main className=" bg-white flex items-center justify-center py-9 -mt-5">
        <div className="max-w-2xl w-full text-center ">
          <h1 className="text-7xl md:text-8xl font-bold text-blue-600 mb-4">
            404
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold text-green-400 mb-6">
            Oops! That page can’t be found.
          </h2>

          <p className="text-gray-600 mb-8 leading-relaxed">
            The page you are looking for might have been removed, renamed, or is
            temporarily unavailable.
          </p>

          <Link
            href="/"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go Back Home
          </Link>
        </div>
      </main>
      <InvisibleFooter />
    </>
  );
}
