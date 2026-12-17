import type { Locale } from "./routes";

export interface Verse {
  reference: string;
  sanskrit: readonly [string, string];
  meaning: Record<Locale, string>;
}

/**
 * Verses shown after a letter is offered. The Sanskrit has been checked against
 * the published text at vedabase.io; the meanings are plain-language renderings.
 * One is picked at random and never in response to what was written.
 */
export const verses: readonly Verse[] = [
  {
    reference: "2.14",
    sanskrit: [
      "मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः।",
      "आगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत॥",
    ],
    meaning: {
      en: "Cold and heat, joy and sorrow arise when the senses meet the world. They come and go and do not last. Bear them patiently, Arjuna.",
      hi: "हे अर्जुन, इन्द्रियों और विषयों के संयोग से सर्दी-गर्मी और सुख-दुःख होते हैं। वे आते-जाते रहते हैं, टिकते नहीं। उन्हें धैर्य से सहो।",
    },
  },
  {
    reference: "2.47",
    sanskrit: [
      "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।",
      "मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥",
    ],
    meaning: {
      en: "Your right is to the action alone, never to its fruits. Do not act for the sake of the reward, and do not cling to inaction.",
      hi: "तुम्हारा अधिकार केवल कर्म पर है, उसके फल पर कभी नहीं। फल को अपने कर्म का कारण मत बनाओ, और कर्म न करने में भी आसक्त मत हो।",
    },
  },
  {
    reference: "5.29",
    sanskrit: [
      "भोक्तारं यज्ञतपसां सर्वलोकमहेश्वरम्।",
      "सुहृदं सर्वभूतानां ज्ञात्वा मां शान्तिमृच्छति॥",
    ],
    meaning: {
      en: "Knowing Me as the receiver of every sacrifice and austerity, the Lord of all the worlds and the friend of every being, one finds peace.",
      hi: "मुझे सब यज्ञों और तपों का भोक्ता, समस्त लोकों का महान ईश्वर और सभी प्राणियों का सुहृद जानकर मनुष्य शान्ति पाता है।",
    },
  },
  {
    reference: "6.30",
    sanskrit: [
      "यो मां पश्यति सर्वत्र सर्वं च मयि पश्यति।",
      "तस्याहं न प्रणश्यामि स च मे न प्रणश्यति॥",
    ],
    meaning: {
      en: "One who sees Me everywhere, and sees everything in Me, is never lost to Me, nor am I ever lost to them.",
      hi: "जो मुझे सर्वत्र देखता है और सब कुछ मुझमें देखता है, उसके लिए मैं कभी ओझल नहीं होता और वह मेरे लिए कभी ओझल नहीं होता।",
    },
  },
  {
    reference: "6.35",
    sanskrit: [
      "असंशयं महाबाहो मनो दुर्निग्रहं चलम्।",
      "अभ्यासेन तु कौन्तेय वैराग्येण च गृह्यते॥",
    ],
    meaning: {
      en: "Without doubt, Arjuna, the mind is restless and hard to hold. Yet through practice and detachment it can be steadied.",
      hi: "हे महाबाहो, निःसंदेह मन चंचल है और उसे वश में करना कठिन है। परंतु हे कुन्तीपुत्र, अभ्यास और वैराग्य से वह वश में हो जाता है।",
    },
  },
  {
    reference: "9.22",
    sanskrit: [
      "अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते।",
      "तेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम्॥",
    ],
    meaning: {
      en: "For those who worship Me with undivided thought, ever devoted, I bring what they lack and protect what they have.",
      hi: "जो लोग अनन्य भाव से मेरा चिन्तन करते हुए मेरी उपासना करते हैं, उन नित्य भक्तों का योगक्षेम मैं स्वयं वहन करता हूँ।",
    },
  },
  {
    reference: "18.66",
    sanskrit: [
      "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज।",
      "अहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः॥",
    ],
    meaning: {
      en: "Letting go of every other duty, take refuge in Me alone. I will free you from all sins. Do not grieve.",
      hi: "सब धर्मों को छोड़कर केवल मेरी शरण में आ जाओ। मैं तुम्हें समस्त पापों से मुक्त कर दूँगा, शोक मत करो।",
    },
  },
];
