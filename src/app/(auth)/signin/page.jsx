"use client";

import Link from "next/link";
import { Check } from "@gravity-ui/icons";
import { Button, Description, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { authClient } from "@/app/lib/auth-client";
import { toast } from "react-toastify";

const SignInPage = () => {
    const onSubmit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        const userData = Object.fromEntries(formData.entries());

        try {
            const { data, error } = await authClient.signIn.email({
                email: userData.email,
                password: userData.password,
                rememberMe: true,
                callbackURL: "/"
            });

            if (error) {
                toast.error(error.message);
                return;
            }

            if (data) {
                toast.success("Login successful!");
                form.reset();
            }
        } catch (error) {
            toast.error("Something went wrong!");
            console.error(error);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
            <div className="w-96 rounded-xl border-2 bg-white p-6 shadow-md">
                <h1 className="mb-6 text-center text-2xl font-bold">Login</h1>

                <Form className="flex flex-col gap-4" onSubmit={onSubmit}>
                    <TextField
                        aria-label="Email"
                        isRequired
                        name="email"
                        type="email"
                        validate={(value) => {
                            if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                                return "Please enter a valid email address";
                            }
                            return null;
                        }}
                    >
                        <Label>Email</Label>
                        <Input placeholder="Enter your email" />
                        <FieldError />
                    </TextField>

                    <TextField aria-label="Password" isRequired minLength={8} name="password" type="password">
                        <Label>Password</Label>
                        <Input placeholder="Enter your password" />
                        <Description>Enter your account password</Description>
                        <FieldError />
                    </TextField>

                    <div className="flex justify-center gap-2">
                        <Button type="reset" variant="secondary">Reset</Button>
                        <Button className="bg-green-800" type="submit"><Check /> Submit</Button>
                    </div>

                    <div className="text-center text-sm">
                        Do not have an account?{" "}
                        <Link href="/signup" className="font-medium text-green-800 hover:underline">Register</Link>
                    </div>
                </Form>
            </div>
        </div>
    );
};

export default SignInPage;