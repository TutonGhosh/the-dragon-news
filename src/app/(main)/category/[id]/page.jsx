import AllCategories from "@/components/homapage/news/AllCategories";
import SocialSide from "@/components/homapage/news/SocialSide";
import { getNewsCategories, getNewsCategoriesByID } from "@/lib/data";

const NewsCategoryPage = async({params}) => {

    const {id} = await params;
    const newsCategories = await getNewsCategories();
    const news = await getNewsCategoriesByID(id);
    return (
      <div>
        <div className="my-10 grid grid-cols-12 gap-1">
          <div className="col-span-3 p-5">
            <AllCategories
              newsCategories={newsCategories}
              activeId={id}
            ></AllCategories>
          </div>

          <div className="col-span-6 p-5">
            <h1 className="text-xl text-gray-700 font-semibold">
              Dragon News Home
            </h1>
            <div className="my-5 space-y-5">
              {news.length > 0 ? news.map((n) => {
                return (
                  <div key={n._id} className="border p-5 rounded-2xl">
                    {n.title}
                  </div>
                );
              }) : <h1 className="my-40 text-5xl font-bold text-center">No News Found</h1>}
            </div>
          </div>

          <div className="col-span-3 p-5">
            <SocialSide></SocialSide>
          </div>
        </div>
      </div>
    );
};

export default NewsCategoryPage;