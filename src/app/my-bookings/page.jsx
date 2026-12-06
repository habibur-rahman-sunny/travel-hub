import Image from "next/image";
import { Suspense } from "react";
import { getBookings } from "../lib/data";
import Link from "next/link";
import DeleteBooking from "@/component/Button/DeleteBtn";
import { auth } from "../lib/auth";
import { headers } from "next/headers";

const BookingList = async () => {
    const { token } = await auth.api.getToken({
        headers: await headers()
    });
    if (!token) {
        return (
            <div className="text-center py-20 border border-dashed rounded-xl">
                <h2 className="text-xl font-semibold text-gray-700">Please Login First!</h2>
            </div>
        );
    }
    const bookings = await getBookings(token);

    if (!Array.isArray(bookings)) {
        return (
            <div className="text-center py-20 border border-dashed rounded-xl">
                <h2 className="text-xl font-semibold text-gray-700">Unable to load bookings. Please login first!</h2>
            </div>
        );
    }
    if (bookings.length === 0) {
        return (
            <div className="text-center py-20 border border-dashed rounded-xl">
                <h2 className="text-xl font-semibold text-gray-700">No Bookings Found!</h2>
                <p className="text-gray-500 mt-2">You have not booked any destinations yet.</p>
            </div>
        );
    }

    return (
        <div className="space-y-5">
            {bookings.map((booking) => {
                const item = booking.item;
                return (
                    <div key={booking._id} className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col md:flex-row gap-6 shadow-sm hover:shadow-md transition">
                        <div className="w-full md:w-64 h-48 relative rounded-lg overflow-hidden shrink-0 bg-gray-100">
                            {item.imageUrl ? (
                                <Image src={item.imageUrl} alt={item.destinationName || "Destination"} fill unoptimized className="object-cover" />
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-400">No Image</div>
                            )}
                        </div>
                        <div className="flex-1 flex flex-col justify-between gap-4">
                            <div>
                                <div className="flex justify-between items-center mb-3">
                                    <span className="badge badge-warning badge-outline">Pending</span>
                                    <span className="text-xs text-gray-400">ID: {booking._id}</span>
                                </div>
                                <h2 className="text-2xl font-bold text-gray-800">{item.destinationName}</h2>
                                <p className="text-sm text-gray-500 mt-2">{item.country} {item.category && `• ${item.category}`}</p>
                                <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-sm text-gray-600">
                                    <p>📅 Departure: {item.departureDate || "Not selected"}</p>
                                    {item.duration && <p>🕒 Duration: {item.duration}</p>}
                                </div>
                            </div>
                            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-t pt-4">
                                <div>
                                    <p className="text-xs text-gray-400">Total Price</p>
                                    <p className="text-2xl font-bold text-cyan-600">${item.price || 0}</p>
                                </div>
                                <div className="flex gap-3">
                                    <DeleteBooking id={booking._id} />
                                    <Link href={`/my-bookings/${booking._id}`} className="...">View Details</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
            {bookings.length === 0 && (
                <div className="text-center py-20 border border-dashed rounded-xl">
                    <h2 className="text-xl font-semibold text-gray-700">No Bookings Found!</h2>
                    <p className="text-gray-500 mt-2">You have not booked any destinations yet.</p>
                </div>
            )}
        </div>
    );
};
const BookingPage = () => {
    return (
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">My Bookings</h1>
                <p className="text-gray-500 mt-2">Manage and view your upcoming travel plans</p>
            </div>
            <Suspense fallback={<p className="text-center py-16 text-gray-500">Loading bookings...</p>}>
                <BookingList />
            </Suspense>
        </div>
    );
};
export default BookingPage;
