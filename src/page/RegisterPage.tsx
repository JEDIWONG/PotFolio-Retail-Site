import expImg from "../assets/home_hero.jpg";
import {
    TextField,
    Button,
    InputAdornment,
    IconButton
} from "@mui/material";

import { useState } from "react";
import {
    VisibilityRounded,
    VisibilityOffRounded
} from "@mui/icons-material";
import { Link } from "react-router";

const RegisterPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-5 p-4 gap-6">

            {/* Left Section - Image */}
            <div
                className="col-span-3 relative rounded-4xl overflow-hidden mx-5 bg-cover bg-center lg:min-h-0"
                style={{ backgroundImage: `url(${expImg})` }}
            >
                {/* Black Overlay */}
                <div className="absolute inset-0 bg-black/40"></div>

                {/* Image Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 text-white">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Grow With Us.
                    </h1>

                    <p className="text-gray-200 max-w-md">
                        Create your account and discover a greener way to
                        transform your living space.
                    </p>
                </div>
            </div>

            {/* Right Section - Register Form */}
            <div className="col-span-2 flex items-center justify-center px-6 py-12 lg:px-16">
                <div className="w-full max-w-md flex flex-col gap-8">

                    {/* Heading */}
                    <div className="flex flex-col gap-10">
                        <h1 className="text-3xl font-bold text-gray-900">
                            Create Account
                        </h1>

                        <div className="flex flex-col">
                            <p className="text-gray-500 text-lg">
                                Fill in your details to get started with PotFolio. Already have an account? You Can {" "} 
                                <Link to={'/auth/login'} className="font-bold text-black cursor-pointer hover:underline">
                                    Login
                                </Link>
                                {" "} Here.
                            </p>
                        </div>
                    </div>

                    {/* Form */}
                    <form className="flex flex-col gap-5">

                        {/* Email */}
                        <TextField
                            fullWidth
                            label="Email Address"
                            type="email"
                            placeholder="example@email.com"
                            variant="outlined"
                        />

                        {/* First Name + Last Name */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <TextField
                                fullWidth
                                label="First Name"
                                placeholder="First Name"
                                variant="outlined"
                            />

                            <TextField
                                fullWidth
                                label="Last Name"
                                placeholder="Last Name"
                                variant="outlined"
                            />
                        </div>

                        {/* Password */}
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

                        {/* Confirm Password */}
                        <TextField
                            fullWidth
                            label="Confirm Password"
                            type={showConfirmPassword ? "text" : "password"}
                            variant="outlined"
                            slotProps={{
                                input: {
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                edge="end"
                                            >
                                                {showConfirmPassword
                                                    ? <VisibilityOffRounded />
                                                    : <VisibilityRounded />
                                                }
                                            </IconButton>
                                        </InputAdornment>
                                    )
                                }
                            }}
                        />

                        {/* Register Button */}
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
                            Create Account
                        </Button>

                    </form>

                </div>
            </div>

        </div>
    );
};

export default RegisterPage;