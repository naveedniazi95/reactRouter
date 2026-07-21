import { Link } from "react-router-dom";

export default function Nav() {
    return (
        <nav className="flex justify-center align-middle gap-2.5 font-medium p-3 bg-black text-white">

            <Link to="/" className=" hover:text-amber-500 transition duration-300">
                Home
            </Link>
            <Link to="/translater" className=" hover:text-amber-500 transition duration-300">
                Translater
            </Link>
            <Link to="/stringGenerater" className=" hover:text-amber-500 transition duration-300">
                StringGenerater
            </Link>
        </nav>
    )
}