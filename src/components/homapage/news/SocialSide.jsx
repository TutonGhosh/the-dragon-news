import Link from 'next/link';
import React from 'react';
import { FaFacebook, FaGithub, FaGoogle, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const SocialSide = () => {
    return (
      <div className='space-y-10'>

        <div className='flex flex-col gap-2'>
        <h1 className="text-xl text-gray-700 font-semibold">Login with</h1>
          <button className="btn text-blue-500 bg-white border-blue-500 shadow-none rounded-full">
            <FaGoogle className='text-xl' /> Login with Google
          </button>
          <button className="btn bg-white border-black shadow-none rounded-full">
            <FaGithub className='text-xl' /> Login with Github
          </button>
        </div>

        <div className='flex flex-col gap-2'>
            <h1 className="text-xl text-gray-700 font-semibold">Find Us On</h1>
            <div className='border-2 border-gray-300 rounded-xl'>
                <Link href="facebook" className='text-lg font-semibold text-blue-500 border-b-2 border-gray-300 p-2 flex items-center gap-2'><FaFacebook/>Facebook</Link>
                <Link href="instagram" className='text-lg font-semibold text-[#D62976] border-b-2 border-gray-300 p-2 flex items-center gap-2'><FaInstagram/>Instagram</Link>
                <Link href="twitter-x" className='text-lg font-semibold p-2 flex items-center gap-2'><FaXTwitter/>Twitter / X</Link>
            </div>
        </div>
      </div>
    );
};

export default SocialSide;