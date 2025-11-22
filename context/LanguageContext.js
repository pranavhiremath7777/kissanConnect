"use client";
import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
    en: {
        // Navbar
        home: "Home",
        marketplace: "Marketplace",
        mandi: "Mandi Prices",
        weather: "Weather",
        transport: "Transport",
        login: "Login",
        logout: "Logout",

        // Home Page
        hero_title: "Connecting Farmers and Buyers",
        hero_title_highlight: "Directly",
        hero_subtitle: "Sell your crops at best prices. Buy fresh produce directly from farms. No middlemen.",
        farmer_login: "Farmer Login",
        buyer_login: "Buyer Login",
        explore_marketplace: "Explore Marketplace",
        how_it_works: "How It Works",
        list_crop: "List Your Crop",
        list_crop_desc: "Farmers upload crop details, photos, and expected price.",
        connect_directly: "Connect Directly",
        connect_desc: "Buyers contact farmers via chat or phone to negotiate.",
        secure_deal: "Secure Deal",
        secure_deal_desc: "Finalize the deal and arrange transport easily.",

        // Marketplace
        search_crops: "Search crops...",
        all_categories: "All Categories",
        all_locations: "All Locations",
        results_found: "results found",
        buy_now: "Buy Now",
        contact_farmer: "Contact Farmer",
        available: "Available",
        price: "Price",

        // Weather
        weather_forecast: "Weather Forecast",
        select_location: "Select Location",
        current_weather: "Current Weather",
        day_forecast: "5-Day Forecast",
        humidity: "Humidity",
        wind_speed: "Wind Speed",
        feels_like: "Feels Like",
        pressure: "Pressure",

        // Transport
        transport_helper: "Transport Helper",
        find_drivers: "Find Drivers",
        vehicle_type: "Vehicle Type",
        distance: "Distance",
        calculate_cost: "Calculate Cost",

        // Login
        select_role: "Select your role to continue",
        farmer: "Farmer",
        buyer: "Buyer",
        admin: "Admin",
        full_name: "Full Name",
        phone_number: "Phone Number",
        enter_otp: "Enter OTP",
        verify: "Verify",

        // Common
        loading: "Loading...",
        error: "Error",
        success: "Success",
        submit: "Submit",
        cancel: "Cancel",
        save: "Save",
        delete: "Delete",
        edit: "Edit",
        view_details: "View Details",
        back: "Back",
        next: "Next",
    },
    hi: {
        // Navbar
        home: "होम",
        marketplace: "बाज़ार",
        mandi: "मंडी भाव",
        weather: "मौसम",
        transport: "परिवहन",
        login: "लॉग इन",
        logout: "लॉग आउट",

        // Home Page
        hero_title: "किसानों और खरीदारों को जोड़ना",
        hero_title_highlight: "सीधे",
        hero_subtitle: "अपनी फसलें सर्वोत्तम कीमतों पर बेचें। खेतों से सीधे ताजा उपज खरीदें। कोई बिचौलिया नहीं।",
        farmer_login: "किसान लॉगिन",
        buyer_login: "खरीदार लॉगिन",
        explore_marketplace: "बाज़ार देखें",
        how_it_works: "यह कैसे काम करता है",
        list_crop: "अपनी फसल सूचीबद्ध करें",
        list_crop_desc: "किसान फसल विवरण, फोटो और अपेक्षित कीमत अपलोड करते हैं।",
        connect_directly: "सीधे जुड़ें",
        connect_desc: "खरीदार बातचीत के लिए चैट या फोन के माध्यम से किसानों से संपर्क करते हैं।",
        secure_deal: "सुरक्षित सौदा",
        secure_deal_desc: "सौदे को अंतिम रूप दें और आसानी से परिवहन की व्यवस्था करें।",

        // Marketplace
        search_crops: "फसलें खोजें...",
        all_categories: "सभी श्रेणियां",
        all_locations: "सभी स्थान",
        results_found: "परिणाम मिले",
        buy_now: "अभी खरीदें",
        contact_farmer: "किसान से संपर्क करें",
        available: "उपलब्ध",
        price: "कीमत",

        // Weather
        weather_forecast: "मौसम पूर्वानुमान",
        select_location: "स्थान चुनें",
        current_weather: "वर्तमान मौसम",
        day_forecast: "5-दिन का पूर्वानुमान",
        humidity: "आर्द्रता",
        wind_speed: "हवा की गति",
        feels_like: "महसूस होता है",
        pressure: "दबाव",

        // Transport
        transport_helper: "परिवहन सहायक",
        find_drivers: "ड्राइवर खोजें",
        vehicle_type: "वाहन प्रकार",
        distance: "दूरी",
        calculate_cost: "लागत की गणना करें",

        // Login
        select_role: "जारी रखने के लिए अपनी भूमिका चुनें",
        farmer: "किसान",
        buyer: "खरीदार",
        admin: "व्यवस्थापक",
        full_name: "पूरा नाम",
        phone_number: "फोन नंबर",
        enter_otp: "OTP दर्ज करें",
        verify: "सत्यापित करें",

        // Common
        loading: "लोड हो रहा है...",
        error: "त्रुटि",
        success: "सफलता",
        submit: "जमा करें",
        cancel: "रद्द करें",
        save: "सहेजें",
        delete: "हटाएं",
        edit: "संपादित करें",
        view_details: "विवरण देखें",
        back: "पीछे",
        next: "अगला",
    },
    mr: {
        // Navbar
        home: "होम",
        marketplace: "बाजार",
        mandi: "मंडी भाव",
        weather: "हवामान",
        transport: "वाहतूक",
        login: "लॉग इन",
        logout: "लॉग आउट",

        // Home Page
        hero_title: "शेतकरी आणि खरेदीदारांना जोडणे",
        hero_title_highlight: "थेट",
        hero_subtitle: "तुमची पिके सर्वोत्तम किमतीत विका. शेतातून थेट ताजे उत्पादन खरेदी करा. मध्यस्थ नाहीत.",
        farmer_login: "शेतकरी लॉगिन",
        buyer_login: "खरेदीदार लॉगिन",
        explore_marketplace: "बाजार पहा",
        how_it_works: "हे कसे कार्य करते",
        list_crop: "तुमचे पीक सूचीबद्ध करा",
        list_crop_desc: "शेतकरी पीक तपशील, फोटो आणि अपेक्षित किंमत अपलोड करतात.",
        connect_directly: "थेट कनेक्ट करा",
        connect_desc: "खरेदीदार वाटाघाटी करण्यासाठी चॅट किंवा फोनद्वारे शेतकऱ्यांशी संपर्क साधतात.",
        secure_deal: "सुरक्षित करार",
        secure_deal_desc: "करार अंतिम करा आणि सहजपणे वाहतूक व्यवस्था करा.",

        // Marketplace
        search_crops: "पिके शोधा...",
        all_categories: "सर्व श्रेणी",
        all_locations: "सर्व स्थाने",
        results_found: "परिणाम सापडले",
        buy_now: "आता खरेदी करा",
        contact_farmer: "शेतकऱ्याशी संपर्क साधा",
        available: "उपलब्ध",
        price: "किंमत",

        // Weather
        weather_forecast: "हवामान अंदाज",
        select_location: "स्थान निवडा",
        current_weather: "सध्याचे हवामान",
        day_forecast: "5-दिवसांचा अंदाज",
        humidity: "आर्द्रता",
        wind_speed: "वाऱ्याचा वेग",
        feels_like: "असे वाटते",
        pressure: "दाब",

        // Transport
        transport_helper: "वाहतूक मदतनीस",
        find_drivers: "ड्रायव्हर शोधा",
        vehicle_type: "वाहन प्रकार",
        distance: "अंतर",
        calculate_cost: "खर्चाची गणना करा",

        // Login
        select_role: "सुरू ठेवण्यासाठी तुमची भूमिका निवडा",
        farmer: "शेतकरी",
        buyer: "खरेदीदार",
        admin: "प्रशासक",
        full_name: "पूर्ण नाव",
        phone_number: "फोन नंबर",
        enter_otp: "OTP प्रविष्ट करा",
        verify: "सत्यापित करा",

        // Common
        loading: "लोड होत आहे...",
        error: "त्रुटी",
        success: "यश",
        submit: "सबमिट करा",
        cancel: "रद्द करा",
        save: "जतन करा",
        delete: "हटवा",
        edit: "संपादित करा",
        view_details: "तपशील पहा",
        back: "मागे",
        next: "पुढे",
    }
};

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState('en');

    useEffect(() => {
        // Load saved language from localStorage
        const savedLang = localStorage.getItem('preferred_language');
        if (savedLang && translations[savedLang]) {
            setLanguage(savedLang);
        }
    }, []);

    useEffect(() => {
        // Save language preference
        localStorage.setItem('preferred_language', language);
    }, [language]);

    const t = (key) => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    return useContext(LanguageContext);
}
