export async function sendOTP(phone, otp) {
    // Mock OTP implementation
    console.log(`[MOCK OTP] Sending OTP ${otp} to ${phone}`);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return { success: true, message: 'Mock OTP sent successfully' };
}
