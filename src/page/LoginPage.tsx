import expImg from "../assets/home_hero.jpg";
import {
    TextField,
    Button,
    InputAdornment,
    IconButton
} from "@mui/material";

import { useState } from "react";
import { VisibilityRounded, VisibilityOffRounded } from "@mui/icons-material";
import { Link } from "react-router";

const LoginPage = () => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-5 p-4 gap-6">

            <div
                className="col-span-3 relative rounded-4xl overflow-hidden mx-5 bg-cover bg-center lg:min-h-0"
                style={{ backgroundImage: `url(${expImg})` }}
            >
                {/* Black Overlay */}
                <div className="absolute inset-0 bg-black/40"></div>

                {/* Image Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 text-white">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Welcome Back.
                    </h1>

                    <p className="text-gray-200 max-w-md">
                        Bring more greenery into your space. Sign in to continue
                        exploring our collection.
                    </p>
                </div>
            </div>

            {/* Right Section - Login Form */}
            <div className="col-span-2 flex items-center justify-center px-6 py-12 lg:px-16">
                <div className="w-full px-10 flex flex-col gap-8">
                    
                    {/* Heading */}
                    <div className="flex flex-col gap-10">
                        <h1 className="text-4xl font-bold text-gray-900">
                            Sign In
                        </h1>

                        <div className="flex flex-col">
                            <p className="text-gray-500 text-lg">
                                If you don’t have a account registered. 
                            </p>

                            <p className="text-gray-500 text-lg">
                                You Can {" "} 
                                <Link to={'/auth/register'} className="font-bold text-black cursor-pointer hover:underline">
                                    Register
                                </Link>
                                {" "} Here.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col gap-5">

                        <TextField
                            fullWidth
                            label="Email Address"
                            type="email"
                            placeholder="example@email.com"
                            variant="outlined"
                        />

                        <TextField
                            fullWidth
                            label="Password"
                            type={showPassword ? "text" : "password"}
                            variant="outlined"
                            slotProps={{
                                input: {
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                onClick={() => setShowPassword(!showPassword)}
                                                edge="end"
                                            >
                                                {showPassword
                                                    ? <VisibilityOffRounded />
                                                    : <VisibilityRounded />
                                                }
                                            </IconButton>
                                        </InputAdornment>
                                    )
                                }
                            }}
                        />

                        <div className="flex justify-end">
                            <button
                                type="button"
                                className="text-sm font-semibold text-gray-700 hover:text-black"
                            >
                                Forgot Password?
                            </button>
                        </div>

                        <Button
                            fullWidth
                            type="submit"
                            variant="contained"
                            sx={{
                                backgroundColor: "black",
                                color: "white",
                                paddingY: "12px",
                                borderRadius: "8px",
                                textTransform: "none",
                                fontSize: "16px",
                                fontWeight: 600,
                                "&:hover": {
                                    backgroundColor: "#333"
                                }
                            }}
                        >
                            Login
                        </Button>

                    </div>

                </div>
            </div>

        </div>
    );
};

export default LoginPage;