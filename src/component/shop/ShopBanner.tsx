import { Button } from "@mui/material";
import shop_banner_1 from "../../assets/shop/shop_banner_1.jpg"; 

const ShopBanner = () =>{

    return(
        <>
            <section
                className="relative flex flex-col justify-center min-h-[38vh] bg-cover bg-center px-20 "
                style={{ backgroundImage: `url(${shop_banner_1})` }}
            >
                <div className="absolute inset-0 bg-black/20"/>

                <div className="flex flex-col text-left z-10 gap-10">
                    <h1 className="text-white font-bold text-[40px] max-w-150 text-shadow-xl">
                        Grab Your Seed Today With Buy 10 Free 1 Discount. 
                    </h1>

                    <Button
                        variant="contained"
                        sx={{
                            backgroundColor:"goldenrod",
                            color:"black", 
                            borderRadius:"20px",
                            width:"200px"
                        }}
                    >
                        Buy Now
                    </Button>
                </div>
            </section>
        </>
    ); 
}

export default ShopBanner; 