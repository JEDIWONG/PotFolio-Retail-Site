import { Link } from "react-router";


const AuthHeader = ()=>{
    return(
        <>
            <header className="fixed top-0 left-0 right-0 flex py-5 px-10 items-center justify-end">
                <Link to="/" className="text-lg font-bold text-gray-900 self-end">
                    PotFolio
                </Link>
            </header>
        </>
    ); 
}

export default AuthHeader; 