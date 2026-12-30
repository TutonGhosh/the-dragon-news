import Link from 'next/link';
import React from 'react';

const AllCategories = ({newsCategories, activeId}) => {
    return (
        <div>
        <h1 className="text-xl text-gray-700 font-semibold">All Categories</h1>
          <ul className="mt-5 flex flex-col gap-2">
            {
              newsCategories.news_category.map((category) => {
                return(
                  <li className={`${activeId === category.category_id && "bg-gray-200"} text-lg font-medium p-2 rounded-xl`} key={category.category_id}><Link href={`/category/${category.category_id}`}>{category.category_name}</Link></li>
                )
              })
            }
          </ul>
        </div>
    );
};

export default AllCategories;