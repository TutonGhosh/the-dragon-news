'use client';
import Image from "next/image";
import Link from "next/link";
import UserAvatar from "@/assets/user.png"
import { usePathname } from "next/navigation";

const Navbar = () => {
    const pathName = usePathname();
    return (
        <div className="my-5 flex items-center justify-between max-w-3/4 mx-auto">
            <div></div>
            <ul className="flex items-center gap-5 text-gray-700">
                <li>
                    <Link className={pathName === "/" ? "font-semibold bg-gray-200 p-2 px-4 rounded-2xl" : ""} href="/">Home</Link>
                </li>
                <li>
                    <Link className={pathName === "/about" ? "font-semibold bg-gray-200 p-2 px-4 rounded-2xl" : ""} href="/about">About</Link>
                </li>
                <li>
                    <Link className={pathName === "/career" ? "font-semibold bg-gray-200 p-2 px-4 rounded-2xl" : ""} href="/career">Career</Link>
                </li>
            </ul>
            <div className="flex items-center gap-2">
                <Image
                src={UserAvatar}
                width={40}
                height={30}
                alt="User Avatar"/>
                <button className="btn text-white bg-[#403F3F] px-10">Login</button>
            </div>
        </div>
    );
};

export default Navbar;