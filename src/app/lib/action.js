"use server";
import { revalidatePath } from "next/cache";

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export const addDestination = async ({destinationData, token}) => {
    const res = await fetch(`${SERVER_URL}/packages`, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(destinationData)
    });
    const data = await res.json();
    return data;
};

export const addBooking = async (data, token) => {
    const res = await fetch(`${SERVER_URL}/bookings`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)
    });
    const result = await res.json();
    return result;
};

export const deleteBooking = async (id) => {
    const res = await fetch(`${SERVER_URL}/bookings/${id}`, {
        method: 'DELETE'
    });
    const data = await res.json();
    if (data.deletedCount > 0) {
        revalidatePath('/my-bookings');
        revalidatePath(`/my-bookings/${id}`);
    }
    return data;
};