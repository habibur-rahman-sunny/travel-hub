const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;
// For get destination packages
export const getDestinations = async (token) => {
    const res = await fetch(`${SERVER_URL}/packages`, {
        cache: 'no-store',
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    const data = await res.json();
    return data;
};
// For get booking data
export const getBookings = async (token) => {
    const res = await fetch(`${SERVER_URL}/bookings`, {
        cache: "no-store",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return res.json();
};
export const getBookingDetails = async (id, token) => {
    const res = await fetch(`${SERVER_URL}/bookings/${id}`, {
        cache: 'no-store',
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return res.json();
};