import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      languageLabel: "Language",
      auth: {
        title: "Farmer login / registration",
        subtitle: "Fill your crop details to receive personalised advisory.",
        name: "Farmer name",
        crop: "Crop",
        location: "Village / block / district",
        sowingDate: "Sowing date",
        channel: "Preferred advisory channel",
        channelApp: "In-app",
        channelSms: "SMS",
        channelIvr: "IVR Voice",
        button: "Start my dashboard",
        buttonLoading: "Creating your dashboard...",
        error: "Something went wrong:"
      },
      dashboard: {
        welcome: "Welcome to your AgriSense dashboard,",
        headerHello: "Hello,",
        logout: "Log out",
        tab: {
          advisory: "Advisory",
          smart: "Smart (ML)",
          queries: "My queries",
          profile: "Profile"
        },
        advisoryTitle: "Today's advisory",
        refresh: "Refresh advisory",
        refreshing: "Refreshing...",
        noAdvisory: "No advisory loaded yet. Tap refresh to fetch latest advice.",
        channel: "Primary delivery channel:",
        summaryTitle: "Your crop snapshot",
        summaryCrop: "Crop:",
        summaryLocation: "Location:",
        summarySowing: "Sowing date:",
        queriesTitle: "Ask a question",
        askPlaceholder: "Type your question for the agriculture officer...",
        sendQuestion: "Send question",
        sending: "Sending...",
        myQueries: "My past questions",
        noQueries: "You have not asked any questions yet.",
        statusOpen: "Status: waiting for answer",
        statusAnswered: "Status: answered",
        profileTitle: "Profile details",
        profileName: "Name:",
        profileCrop: "Crop:",
        profileLocation: "Location:",
        profileSowing: "Sowing date:",
        profileNote:
          "For the hackathon prototype this profile is stored only on this device and current server memory."
      }
    }
  },
  ta: {
    translation: {
      languageLabel: "மொழி",
      auth: {
        title: "விவசாயி உள்நுழைவு / பதிவு",
        subtitle: "உங்கள் பயிர் விவரங்களை நிரப்பி தனிப்பட்ட ஆலோசனை பெறுங்கள்.",
        name: "விவசாயி பெயர்",
        crop: "பயிர்",
        location: "கிராமம் / வட்டம் / மாவட்டம்",
        sowingDate: "விதைப்பு தேதி",
        channel: "ஆலோசனை வரும் முறை",
        channelApp: "அப்",
        channelSms: "எஸ்எம்எஸ்",
        channelIvr: "ஐவிஆர் குரல்",
        button: "என் டாஷ்போர்டை தொடங்கு",
        buttonLoading: "உங்கள் டாஷ்போர்டு உருவாக்கப்படுகிறது...",
        error: "ஏதோ பிழை ஏற்பட்டது:"
      },
      dashboard: {
        welcome: "அக்ரி சென்ஸ் டாஷ்போர்டிற்கு வரவேற்கிறோம்,",
        headerHello: "வணக்கம்,",
        logout: "வெளியேறு",
        tab: {
          advisory: "ஆலோசனை",
          smart: "ஸ்மார்ட் (ML)",
          queries: "என் கேள்விகள்",
          profile: "சுயவிவரம்"
        },
        advisoryTitle: "இன்றைய பயிர் ஆலோசனை",
        refresh: "ஆலோசனையை புதுப்பி",
        refreshing: "புதுப்பிக்கிறது...",
        noAdvisory:
          "இன்னும் ஆலோசனை ஏற்றப்படவில்லை. கடைசித் தகவலை பெற புதுப்பி பொத்தானை அழுத்துங்கள்.",
        channel: "முதன்மை விநியோக முறை:",
        summaryTitle: "உங்கள் பயிர் சுருக்கம்",
        summaryCrop: "பயிர்:",
        summaryLocation: "இடம்:",
        summarySowing: "விதைப்பு தேதி:",
        queriesTitle: "கேள்வி கேட்க",
        askPlaceholder: "வேளாண் அலுவலரிடம் கேட்க விரும்பும் கேள்வியை எழுதுங்கள்...",
        sendQuestion: "கேள்வி அனுப்பு",
        sending: "அனுப்புகிறது...",
        myQueries: "முன்னர் கேட்ட கேள்விகள்",
        noQueries: "நீங்கள் இன்னும் கேள்வி ஏதும் கேட்கவில்லை.",
        statusOpen: "நிலை: பதில் காத்திருக்கிறது",
        statusAnswered: "நிலை: பதில் அளிக்கப்பட்டது",
        profileTitle: "சுயவிவர விவரங்கள்",
        profileName: "பெயர்:",
        profileCrop: "பயிர்:",
        profileLocation: "இடம்:",
        profileSowing: "விதைப்பு தேதி:",
        profileNote:
          "இந்த ஹாக்கத்தான் மாதிரியில் உங்கள் சுயவிவரம் இத்தொலைபேசி மற்றும் சர்வரில் தற்காலிகமாகவே சேமிக்கப்படும்."
      }
    }
  },
  hi: {
    translation: {
      languageLabel: "भाषा",
      auth: {
        title: "किसान लॉगिन / पंजीकरण",
        subtitle: "व्यक्तिगत सलाह पाने के लिए फसल की जानकारी भरें।",
        name: "किसान का नाम",
        crop: "फसल",
        location: "गाँव / ब्लॉक / ज़िला",
        sowingDate: "बुवाई की तारीख",
        channel: "सलाह प्राप्त करने का तरीका",
        channelApp: "ऐप",
        channelSms: "एसएमएस",
        channelIvr: "आईवीआर कॉल",
        button: "मेरा डैशबोर्ड शुरू करें",
        buttonLoading: "आपका डैशबोर्ड बनाया जा रहा है...",
        error: "कुछ गड़बड़ हो गई:"
      },
      dashboard: {
        welcome: "AgriSense डैशबोर्ड में आपका स्वागत है,",
        headerHello: "नमस्ते,",
        logout: "लॉग आउट",
        tab: {
          advisory: "सलाह",
          smart: "स्मार्ट (ML)",
          queries: "मेरे प्रश्न",
          profile: "प्रोफाइल"
        },
        advisoryTitle: "आज की फसल सलाह",
        refresh: "सलाह को ताज़ा करें",
        refreshing: "ताज़ा हो रहा है...",
        noAdvisory:
          "अभी तक कोई सलाह लोड नहीं हुई है। नवीनतम जानकारी के लिए ताज़ा करें दबाएँ।",
        channel: "मुख्य माध्यम:",
        summaryTitle: "आपकी फसल की संक्षिप्त जानकारी",
        summaryCrop: "फसल:",
        summaryLocation: "स्थान:",
        summarySowing: "बुवाई की तारीख:",
        queriesTitle: "प्रश्न पूछें",
        askPlaceholder:
          "कृषि अधिकारी से पूछना चाहते हैं वह प्रश्न यहाँ लिखें...",
        sendQuestion: "प्रश्न भेजें",
        sending: "भेजा जा रहा है...",
        myQueries: "मेरे पिछले प्रश्न",
        noQueries: "आपने अभी तक कोई प्रश्न नहीं पूछा है।",
        statusOpen: "स्थिति: उत्तर की प्रतीक्षा",
        statusAnswered: "स्थिति: उत्तर प्राप्त",
        profileTitle: "प्रोफाइल विवरण",
        profileName: "नाम:",
        profileCrop: "फसल:",
        profileLocation: "स्थान:",
        profileSowing: "बुवाई की तारीख:",
        profileNote:
          "हैकाथॉन प्रोटोटाइप के लिए यह प्रोफाइल केवल इस डिवाइस और सर्वर मेमोरी में ही सुरक्षित है।"
      }
    }
  },
  te: {
    translation: {
      languageLabel: "భాష",
      auth: {
        title: "రైతు లాగిన్ / నమోదు",
        subtitle: "వ్యక్తిగత సూచన కోసం మీ పంట వివరాలు నమోదు చేయండి.",
        name: "రైతు పేరు",
        crop: "పంట",
        location: "గ్రామం / మండలం / జిల్లా",
        sowingDate: "విత్తిన తేదీ",
        channel: "సలహా అందుకునే విధానం",
        channelApp: "యాప్",
        channelSms: "SMS",
        channelIvr: "IVR కాల్",
        button: "నా డాష్‌బోర్డ్ ప్రారంభించు",
        buttonLoading: "మీ డాష్‌బోర్డ్ సృష్టిస్తోంది...",
        error: "ఏదో లోపం జరిగింది:"
      },
      dashboard: {
        welcome: "అగ్రిసెన్స్ డాష్‌బోర్డ్‌కు స్వాగతం,",
        headerHello: "నమస్తే,",
        logout: "లాగ్ అవుట్",
        tab: {
          advisory: "సలహా",
          smart: "స్మార్ట్ (ML)",
          queries: "నా ప్రశ్నలు",
          profile: "ప్రొఫైల్"
        },
        advisoryTitle: "ఈరోజు పంట సలహా",
        refresh: "సలహా రీఫ్రెష్ చేయి",
        refreshing: "రిఫ్రెష్ అవుతోంది...",
        noAdvisory:
          "ఇప్పటివరకు ఏ సలహా లోడ్ కాలేదు. తాజా సమాచారం కోసం రీఫ్రెష్ బటన్ నొక్కండి.",
        channel: "ప్రధాన మార్గం:",
        summaryTitle: "మీ పంట సారాంశం",
        summaryCrop: "పంట:",
        summaryLocation: "స్థానం:",
        summarySowing: "విత్తిన తేదీ:",
        queriesTitle: "ప్రశ్న అడగండి",
        askPlaceholder:
          "వ్యవసాయాధికారి‌ను అడగాలనుకుంటున్న ప్రశ్నను ఇక్కడ టైప్ చేయండి...",
        sendQuestion: "ప్రశ్న పంపు",
        sending: "పంపుతోంది...",
        myQueries: "నా పూర్వ ప్రశ్నలు",
        noQueries: "మీరు ఇంకా ఏ ప్రశ్న అడగలేదు.",
        statusOpen: "స్థితి: సమాధానం కోసం ఎదురుచూస్తోంది",
        statusAnswered: "స్థితి: సమాధానం వచ్చింది",
        profileTitle: "ప్రొఫైల్ వివరాలు",
        profileName: "పేరు:",
        profileCrop: "పంట:",
        profileLocation: "స్థానం:",
        profileSowing: "విత్తిన తేదీ:",
        profileNote:
          "హెకథాన్ ప్రోటోటైప్ కోసం మీ ప్రొఫైల్ ఈ పరికరం మరియు సర్వర్ మెమరీలో తాత్కాలికంగా మాత్రమే నిల్వ చేయబడుతుంది."
      }
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;


