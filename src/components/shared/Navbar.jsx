'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaRegUserCircle } from "react-icons/fa";

const Navbar = () => {
    const pathName = usePathname();
    return (
        <div className="relative my-5 flex flex-col-reverse gap-10 md:flex-row items-center justify-center">
            <ul className="flex items-center gap-5 text-gray-700">
                <li>
                    <Link className={pathName === `/category/${0}` ? "font-semibold border-b-2 border-b-gray-400 p-1" : ""} href="/">Home</Link>
                </li>
                <li>
                    <Link className={pathName === "/about" ? "font-semibold border-b-2 border-b-gray-400 p-1" : ""} href="/about">About</Link>
                </li>
                <li>
                    <Link className={pathName === "/career" ? "font-semibold border-b-2 border-b-gray-400 p-1" : ""} href="/career">Career</Link>
                </li>
            </ul>
            <div className="md:absolute md:right-0 flex items-center gap-2">
                <FaRegUserCircle className="text-4xl"/>
                <button className="btn text-white bg-[#403F3F] px-10">Login</button>
            </div>
        </div>
    );
};

export default Navbar;