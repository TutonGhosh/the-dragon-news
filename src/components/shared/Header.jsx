import Image from "next/image";
import Logo from "@/assets/logo.png"
import { format } from "date-fns";

const Header = () => {
    return (
        <div className="text-center space-y-2 md:space-y-3">
            <Image
            src={Logo}
            width={500}
            height={200}
            alt="The Dragon News"
            className="mx-auto"/>
            <p className="md:text-xl text-[#424242] font-normal">Journalism Without Fear or Favour</p>
            <div className="">
                <button className="bg-gray-100 px-3 rounded-3xl text-[14px] font-semibold md:text-lg">{format(new Date(),  "EEEE, MMMM dd, yyyy")}</button>
            </div>
        </div>
    );
};

export default Header;