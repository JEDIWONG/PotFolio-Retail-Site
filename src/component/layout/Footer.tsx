// import footerImg from "../../assets/footer.jpg";
import { Button, IconButton, InputAdornment, TextField } from "@mui/material";
import expImg from "../../assets/home_hero.jpg";
import { ArrowForwardRounded, FacebookRounded, Instagram, WhatsApp } from "@mui/icons-material";

const Footer = () => {
    return (
        <>
            <div
                className="relative flex flex-col rounded-t-4xl mx-2 mt-20 px-10 py-5"
                style={{
                    backgroundImage: `url(https://images.unsplash.com/photo-1497250681960-ef046c08a56e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D)`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div className="absolute inset-0 bg-black/50 backdrop-blur rounded-t-4xl" />

                <div className="flex-col bg-white rounded-4xl mt-5 px-10 py-10 z-50">

                    <div className="flex justify-between gap-16">

                        <h1 className="font-bold text-2xl">
                            PotFolio
                        </h1>

                        <div className="grid grid-cols-2 gap-x-10 gap-y-4 text-base">
                            <p className="text-sm text-gray-500">Site Map</p>
                            <p></p>

                            <p>Home</p>
                            <p>About Us</p>

                            <p>Shop</p>
                            <p>Blog</p>

                            <p>Contact</p>
                            <p>Privacy</p>
                        </div>

                        <div className="flex flex-col gap-6 max-w-70">

                            <div>
                                <p className="text-sm text-gray-500">
                                    Find us at
                                </p>
                                <p className="text-base leading-relaxed">
                                    28, Jalan Seri Flora, Taman Botani,
                                    31400 Ipoh, Perak, Malaysia
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Operating Hours
                                </p>
                                <p className="text-base">
                                    9:00 AM - 6:00 PM
                                </p>
                            </div>

                        </div>

                        <div className="flex flex-col gap-4">

                            <div className="flex flex-col gap-3 text-right">
                                <Button 
                                    variant="contained"
                                    sx={{
                                        backgroundColor: "black",
                                        color: "white",
                                        borderRadius: "10px",
                                    }}
                                    className="self-end"
                                >
                                    Request a Call
                                </Button>

                                <div className="leading-relaxed font-bold">
                                    <p>+60 12-345 6789</p>
                                    <p>demo@potfolio.my</p>
                                </div>
                            </div>

                        </div>

                    </div>

                    <div className="flex items-center mt-10 pt-6 gap-100">

                        <div className="flex gap-5">
                            <FacebookRounded fontSize="large"/>
                            <WhatsApp fontSize="large"/>
                            <Instagram fontSize="large"/>
                        </div>

                    </div>

                </div>

                <div className="flex mt-10 gap-50 items-center my-5 z-50">
                    <h1 className="text-4xl font-bold text-white text-left max-w-[40%] ">
                        Did not found the product you are interested in or have questions?
                    </h1>

                    <div className="flex flex-col gap-3">
                        <p className="text-white">Just send us your email and we will contact you shortly</p>
                        <div className="flex flex-col gap-3">
                            <p className="text-white font-bold text-sm">Your Email</p>
                            <TextField
                                type="email"
                                // label="Email Address"
                                placeholder="example@gmail.com"
                                variant="outlined"
                                fullWidth
                                slotProps={{
                                    inputLabel: {
                                        shrink: true,
                                        sx: {
                                            color: "white",
                                            zIndex: 999,
                                            fontWeight:"bold",
                                            textShadow:"1px 1px 1px "
                                        },
                                    },
                                    input: {
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    edge="end"
                                                    sx={{
                                                        color: "white",
                                                        backgroundColor: "black",
                                                        borderRadius: "12px",
                                                        "&:hover": {
                                                            backgroundColor: "rgba(0,0,0,0.4)",
                                                        },
                                                    }}
                                                >
                                                    <ArrowForwardRounded />
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                                sx={{
                                    
                                    borderRadius: "20px",
                                    
                                    "& .MuiOutlinedInput-root": {
                                        backgroundColor:"rgba(255,255,255,0.5)",
                                        borderRadius: "20px",
                                        padding:"0px 20px",
                                        color:"white"
                                    },
                                }}
                            />
                        </div>
                    </div>
                </div>

                <p className="text-white mt-10 text-center z-50">Potfolio &copy; 2026. All Right Reserved.</p>

               
            </div>
        </>
    );
};

export default Footer;