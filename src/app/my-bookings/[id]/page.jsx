import { auth } from "@/app/lib/auth";
import { getBookingDetails } from "@/app/lib/data";
import { headers } from "next/headers";
import { Suspense } from "react";

const BookingDetails = async ({ params }) => {
    const { id } = await params;
    const { token } = await auth.api.getToken({
        headers: await headers()
    })
    if (!token) {
        toast.error("Please login first!");
        return;
    }
    const booking = await getBookingDetails(id, token);

    return (
        <div className="max-w-5xl mx-auto p-10">
            <h1 className="text-3xl font-bold">
                {booking?.destinationName}
            </h1>
            <p>{booking?.country}</p>
            <p>{booking?.departureDate}</p>
            <p>{booking?.duration}</p>
            <p>${booking?.price}</p>
        </div>
    );
};

const BookingDetailsPage = ({ params }) => {
    return (
        <Suspense fallback={<p className="text-center py-20">Loading details...</p>}>
            <BookingDetails params={params} />
        </Suspense>
    );
};

export default BookingDetailsPage;