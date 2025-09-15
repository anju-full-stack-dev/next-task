import React from 'react'
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"

function page() {
    return (
        <>
            <div className="flex items-center justify-center min-h-screen">
                <Card className="w-full max-w-sm mx-auto">
                    <CardHeader>
                        <CardTitle>Register your account</CardTitle>
                        <CardDescription>
                            Enter your email below to register your account
                        </CardDescription>

                    </CardHeader>
                    <CardContent>
                        <form>
                            <div className="flex flex-col gap-6">
                                <div className="grid gap-2">
                                    <Label htmlFor="email">Name</Label>
                                    <Input
                                        id="name"
                                        type="text"
                                        placeholder="Name"
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="m@example.com"
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="password">Set Password</Label>
                                    <Input id="password" type="password" required />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="password">Confirm Password</Label>
                                    <Input id="password" type="password" required />
                                </div>
                            </div>
                        </form>
                    </CardContent>
                    <CardFooter className="flex-col gap-2">
                        <Button type="submit" className="w-full">
                            Sign up
                        </Button>
                        <Button variant="outline" className="w-full">
                            Sign up with Google
                        </Button>
                        <div className="flex justify-center items-center">
                            <CardDescription>
                                Already have an account?
                            </CardDescription>
                            <Link href="/auth/register">
                                <Button variant="link">Sign in</Button>
                            </Link>
                        </div>
                    </CardFooter >

                </Card >
            </div >
        </>
    )
}

export default page