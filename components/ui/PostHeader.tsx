import Link from "next/link";
import React from "react";

const PostHeader = ({
  title,
  date,
  slug,
  tags,
}: {
  title: string;
  date: string;
  slug: string;
  tags: string[];
}) => {
  return (
    <div className="">
      <div className="divide-neutral-600 divide-y">
        <Link href={`/posts/${slug}`} className="">
          <div className="hover:text-white flex flex-col group items-start justify-between py-2 sm:flex-row sm:items-center sm:py-4 sm:text-2xl text-md text-neutral-500 transition-colors gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-white">{title}</span>
              <div className="flex flex-wrap gap-2">
                {tags?.map((tag) => (
                  <span
                    key={tag}
                    className="bg-neutral-800 border border-neutral-700 py-0.5 px-2.5 rounded-full text-neutral-300 text-xs sm:text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <span className="shrink-0">
              {new Date(date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
        </Link>
      </div>
      <div className="border-b border-gray-500 my-3 mx-1"></div>
    </div>
  );
};

export default PostHeader;
