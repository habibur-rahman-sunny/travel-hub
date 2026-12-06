"use client"
import { addBooking } from "@/app/lib/action";
import { authClient } from "@/app/lib/auth-client";
import { Button } from "@heroui/react";
import Image from "next/image";
import { toast } from "react-toastify";

const DestinationCard = ({ item }) => {

    const handleBooking = async (bookingData) => {
        const { data, error } = await authClient.token();

        if (error || !data?.token) {
            toast.error("Please login first!");
            return;
        }

        const result = await addBooking(bookingData, data.token);

        if (result.insertedId) {
            toast.success("Booking successful!");
        }
    };

    return (
        <div className="group">
            <div className="relative h-48 overflow-hidden bg-gray-100">
                {item.imageUrl ? (
                    <Image
                        src={item.imageUrl}
                        alt={item.destinationName || "Destination"}
                        fill
                        unoptimized
                        className="object-cover group-hover:scale-105 transition duration-300"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gray-200">
                        No Image
                    </div>
                )}
            </div>

            <div className="pt-3">
                <p className="text-sm text-gray-500">
                    {item.country}
                </p>

                <div className="flex justify-between items-center mt-1">
                    <h2 className="text-lg font-medium capitalize">
                        {item.destinationName}
                    </h2>
                    <p className="text-base">
                        {item.price && `$${item.price}`}
                        <span className="text-xs text-gray-500">/Person</span>
                    </p>
                </div>

                <p className="text-xs text-gray-500 mt-1">
                    {item.duration}
                </p>

                <Button onClick={() => handleBooking({ item })} className="text-sm text-white mt-3">
                    BOOK NOW ↗
                </Button>
            </div>
        </div>
    );
};

export default DestinationCard;