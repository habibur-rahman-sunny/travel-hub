"use client";

import Link from "next/link";
import { Check } from "@gravity-ui/icons";
import { Button, Description, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { authClient } from "@/app/lib/auth-client";

const SignUpPage = () => {
    const router = useRouter();

    const onSubmit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        const userData = Object.fromEntries(formData.entries());

        try {
            const { data, error } = await authClient.signUp.email({
                name: userData.name,
                email: userData.email,
                password: userData.password,
                image: userData.image || undefined
            });

            if (error) {
                toast.error(error.message);
                return;
            }

            if (data) {
                toast.success("Registration successful!");
                form.reset();
                router.push("/");
            }
        } catch (error) {
            toast.error("Something went wrong!");
            console.error(error);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
            <div className="w-96 rounded-xl border-2 bg-white p-6 shadow-md">
                <h1 className="mb-6 text-center text-2xl font-bold">Register</h1>

                <Form className="flex flex-col gap-4" onSubmit={onSubmit}>
                    <TextField aria-label="Name" isRequired name="name">
                        <Label>Name</Label>
                        <Input placeholder="Enter your name" />
                        <FieldError />
                    </TextField>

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

                    <TextField
                        aria-label="Password"
                        isRequired
                        minLength={8}
                        name="password"
                        type="password"
                        validate={(value) => {
                            if (value.length < 8) {
                                return "Password must be at least 8 characters";
                            }
                            if (!/[A-Z]/.test(value)) {
                                return "Password must contain at least one uppercase letter";
                            }
                            if (!/[0-9]/.test(value)) {
                                return "Password must contain at least one number";
                            }
                            return null;
                        }}
                    >
                        <Label>Password</Label>
                        <Input placeholder="Enter your password" />
                        <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description>
                        <FieldError />
                    </TextField>

                    <TextField aria-label="Photo URL" name="image">
                        <Label>Photo URL</Label>
                        <Input placeholder="Enter your photo URL" />
                        <FieldError />
                    </TextField>

                    <div className="flex justify-center gap-2">
                        <Button type="reset" variant="secondary">Reset</Button>
                        <Button className="bg-green-800" type="submit"><Check /> Submit</Button>
                    </div>

                    <div className="text-center text-sm">
                        Do you have an account?{" "}
                        <Link href="/signin" className="font-medium text-green-800 hover:underline">Login</Link>
                    </div>
                </Form>
            </div>
        </div>
    );
};

export default SignUpPage;