import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";

function HomeBanner() {
    return (
        <>
            <Card className="2xl:min-h-[700px] grid grid-cols-1 md:grid-cols-2 gap-8 !rounded-[2.5rem] md:items-center justify-around bg-blue-200 border-0 ">
                {/* Left Column - Text Content */}
                <div className="space-y-2 md:space-y-5 lg:p-12 2xl:p-16 p-4 text-center text-black md:text-start">
                    <h1 className="text-2xl lg:text-3xl xl:text-4xl 2xl:text-6xl font-bold leading-tight text-nowrap">
                        Simple <br />
                        Fast Secure.
                    </h1>
                    <p className="text-base lg:text-lg xl:text-xl 2xl:text-2xl text-black font-medium">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                    </p>
                    <button className="bg-primary-red text-white font-semibold px-6 lg:px-10 lg:py-3 py-2 rounded-full w-fit transition">
                        <Link href="/destinations"> Explore Now</Link>
                    </button>
                </div>
                {/* Right Column - Image */}
                <div className="flex justify-center md:justify-end items-center p-4 md:p-0">
                    <Image
                        src="/banner-image.png"
                        alt="Banner Image"
                        width={500}
                        height={500}
                        className="w-full h-auto max-w-md md:max-w-none"
                    />
                </div>
            </Card>
        </>
    );
}

export default HomeBanner;
