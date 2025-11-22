import { NextResponse } from 'next/server';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const latitude = searchParams.get('latitude') || '18.5204'; // Default: Pune
        const longitude = searchParams.get('longitude') || '73.8567';

        const response = await fetch(
            `https://open-weather13.p.rapidapi.com/fivedaysforcast?latitude=${latitude}&longitude=${longitude}&lang=EN`,
            {
                method: 'GET',
                headers: {
                    'x-rapidapi-host': 'open-weather13.p.rapidapi.com',
                    'x-rapidapi-key': 'c2fbdd118emsh4a3e1a41c52cd26p197d1bjsn1f97cbe63fc6'
                }
            }
        );

        if (!response.ok) {
            throw new Error('Weather API request failed');
        }

        const data = await response.json();
        return NextResponse.json({ success: true, data });
    } catch (error) {
        console.error('Weather API Error:', error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}
