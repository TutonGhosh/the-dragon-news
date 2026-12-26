import React from 'react';
import Marquee from 'react-fast-marquee';

const news = [
  {
    "id": 1,
    "title": "Global Leaders Gather for Major Climate Summit"
  },
  {
    "id": 2,
    "title": "Bangladesh Announces New Economic Development Plan"
  },
  {
    "id": 3,
    "title": "Technology Companies Introduce Next Generation AI Tools"
  },
  {
    "id": 4,
    "title": "International Cricket Tournament Enters Exciting Final Stage"
  },
  {
    "id": 5,
    "title": "Global Markets Show Positive Signs Amid Economic Changes"
  }
]

const BreakingNews = () => {
    return (
        <div className='my-10 bg-gray-200 rounded-xl p-5 flex flex-col-reverse md:flex-row items-center justify-center gap-5 md:max-w-3/4 mx-auto'>
            <button className='btn border-none shadow-none text-white bg-[#D72050]'>Latest News</button>
            <Marquee pauseOnHover={true}>
                <div className='flex space-x-10'>
                    {
                        news.map((n) => <p key={n.id}>{n.title}</p>)
                    }
                </div>
            </Marquee>
        </div>
    );
};

export default BreakingNews;