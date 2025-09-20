import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Live prices data
const livePrices = {
  'Colombo': {
    'Tomato': { price: 145, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Onion': { price: 115, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Carrot': { price: 150, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Potato': { price: 140, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Cabbage': { price: 85, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Green Beans': { price: 130, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Cucumber': { price: 88, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Brinjal': { price: 123, unit: 'kg', lastUpdated: new Date().toISOString() }
  },
  'Kandy': {
    'Tomato': { price: 140, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Onion': { price: 110, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Carrot': { price: 145, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Potato': { price: 135, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Cabbage': { price: 80, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Green Beans': { price: 125, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Cucumber': { price: 85, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Brinjal': { price: 120, unit: 'kg', lastUpdated: new Date().toISOString() }
  },
  'Galle': {
    'Tomato': { price: 150, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Onion': { price: 120, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Carrot': { price: 155, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Potato': { price: 145, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Cabbage': { price: 90, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Green Beans': { price: 135, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Cucumber': { price: 92, unit: 'kg', lastUpdated: new Date().toISOString() },
    'Brinjal': { price: 128, unit: 'kg', lastUpdated: new Date().toISOString() }
  }
};

// Live prices endpoint
app.get('/api/live-prices', (req, res) => {
  const { region } = req.query;
  
  if (!region) {
    return res.json({ 
      success: true, 
      data: livePrices,
      message: 'All regional prices'
    });
  }
  
  const regionData = livePrices[region];
  if (!regionData) {
    return res.status(404).json({ 
      success: false, 
      message: 'Region not found' 
    });
  }
  
  res.json({ 
    success: true, 
    data: regionData,
    region: region
  });
});

// AI Chat endpoint (without Supabase)
app.post('/api/chat', async (req, res) => {
  try {
    const { message, region = 'Colombo', language = 'en' } = req.body;
    
    if (!message) {
      return res.status(400).json({ 
        success: false, 
        message: 'Message is required' 
      });
    }

    console.log(`Received message: "${message}" for region: ${region}`);

    // Analyze message type
    const lowerMessage = message.toLowerCase();
    let botResponse = '';
    let responseType = 'general';

    // Check if it's a price question
    const priceKeywords = ['price', 'cost', 'rate', 'how much', 'මිල', 'விலை'];
    const isPriceQuestion = priceKeywords.some(keyword => lowerMessage.includes(keyword));

    if (isPriceQuestion) {
      // Handle price questions
      const regionData = livePrices[region] || livePrices['Colombo'];
      const vegetableKeywords = Object.keys(regionData);
      
      const mentionedVegetable = vegetableKeywords.find(veg => 
        lowerMessage.includes(veg.toLowerCase())
      );

      if (mentionedVegetable) {
        const priceInfo = regionData[mentionedVegetable];
        botResponse = `In ${region}, ${mentionedVegetable} is currently priced at Rs. ${priceInfo.price} per ${priceInfo.unit}. Last updated: ${new Date(priceInfo.lastUpdated).toLocaleString()}`;
        responseType = 'price';
      } else {
        // Show all prices for the region
        const priceList = Object.entries(regionData)
          .map(([veg, info]) => `${veg}: Rs. ${info.price}/${info.unit}`)
          .join('\n');
        
        botResponse = `Here are the current vegetable prices in ${region}:\n\n${priceList}\n\nLast updated: ${new Date().toLocaleString()}`;
        responseType = 'price';
      }
    } else {
      // Handle farming advice questions
      const farmingAdvice = getFarmingAdvice(lowerMessage, language);
      botResponse = farmingAdvice;
      responseType = 'advice';
    }

    console.log(`Bot response: ${botResponse}`);

    res.json({
      success: true,
      response: botResponse,
      type: responseType,
      region: region
    });

  } catch (error) {
    console.error('Chat API error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
});

// Function to get farming advice
function getFarmingAdvice(message, language = 'en') {
  const advice = {
    // English advice
    en: {
      'water': 'Water your plants in the early morning or evening. Water at the base of the plant. Avoid overwatering.',
      'watering': 'Water your plants in the early morning or evening. Water at the base of the plant. Avoid overwatering.',
      'pest': 'Use natural methods for pest control. Use neem, chili, and garlic water. Use chemical pesticides only when necessary and in low concentrations.',
      'pests': 'Use natural methods for pest control. Use neem, chili, and garlic water. Use chemical pesticides only when necessary and in low concentrations.',
      'fertilizer': 'Use natural fertilizers. Use compost, manure, and leaf mulch. Use chemical fertilizers only when necessary and in small amounts.',
      'fertilizers': 'Use natural fertilizers. Use compost, manure, and leaf mulch. Use chemical fertilizers only when necessary and in small amounts.',
      'soil': 'Soil health is important. Keep soil pH between 6.0-7.0. Add organic matter.',
      'planting': 'Use good quality seeds for better yield. Plant at the right time.',
      'harvest': 'Harvest at the right time. Avoid over-ripening.'
    },
    
    // Sinhala advice
    si: {
      'water': 'ජලය සාමාන්‍යයෙන් උදෑසන හෝ සවස ලබා දෙන්න. ගසේ මුල් කලාපයට ජලය ලබා දෙන්න. අධික ජලය ලබා දීමෙන් වළකින්න.',
      'watering': 'ජලය සාමාන්‍යයෙන් උදෑසන හෝ සවස ලබා දෙන්න. ගසේ මුල් කලාපයට ජලය ලබා දෙන්න. අධික ජලය ලබා දීමෙන් වළකින්න.',
      'ජලය': 'ජලය සාමාන්‍යයෙන් උදෑසන හෝ සවස ලබා දෙන්න. ගසේ මුල් කලාපයට ජලය ලබා දෙන්න. අධික ජලය ලබා දීමෙන් වළකින්න.',
      'pest': 'කෘමි පාලනය සඳහා ස්වභාවික ක්‍රම භාවිතා කරන්න. නීම්, ගම්මිරිස්, සුදුලුනු ජලය භාවිතා කරන්න. රසායනික ද්‍රව්‍ය අවශ්‍ය නම් අඩු සාන්ද්‍රණයකින් භාවිතා කරන්න.',
      'pests': 'කෘමි පාලනය සඳහා ස්වභාවික ක්‍රම භාවිතා කරන්න. නීම්, ගම්මිරිස්, සුදුලුනු ජලය භාවිතා කරන්න. රසායනික ද්‍රව්‍ය අවශ්‍ය නම් අඩු සාන්ද්‍රණයකින් භාවිතා කරන්න.',
      'කෘමි': 'කෘමි පාලනය සඳහා ස්වභාවික ක්‍රම භාවිතා කරන්න. නීම්, ගම්මිරිස්, සුදුලුනු ජලය භාවිතා කරන්න. රසායනික ද්‍රව්‍ය අවශ්‍ය නම් අඩු සාන්ද්‍රණයකින් භාවිතා කරන්න.',
      'fertilizer': 'ස්වභාවික පොහොර භාවිතා කරන්න. කොම්පෝස්ට්, ගොම් පොහොර, කොළ පොහොර භාවිතා කරන්න. රසායනික පොහොර අවශ්‍ය නම් අඩු ප්‍රමාණයකින් භාවිතා කරන්න.',
      'fertilizers': 'ස්වභාවික පොහොර භාවිතා කරන්න. කොම්පෝස්ට්, ගොම් පොහොර, කොළ පොහොර භාවිතා කරන්න. රසායනික පොහොර අවශ්‍ය නම් අඩු ප්‍රමාණයකින් භාවිතා කරන්න.',
      'පොහොර': 'ස්වභාවික පොහොර භාවිතා කරන්න. කොම්පෝස්ට්, ගොම් පොහොර, කොළ පොහොර භාවිතා කරන්න. රසායනික පොහොර අවශ්‍ය නම් අඩු ප්‍රමාණයකින් භාවිතා කරන්න.',
      'soil': 'පස සෞඛ්‍යය වැදගත්ය. පසේ pH මට්ටම 6.0-7.0 අතර තබා ගන්න. කාබනික ද්‍රව්‍ය එකතු කරන්න.',
      'planting': 'වැඩිදුර අභිජනනය සඳහා හොඳ බීජ භාවිතා කරන්න. සුදුසු කාලයේ රෝපණය කරන්න.',
      'harvest': 'සුදුසු කාලයේ අස්වනු ගන්න. අධික පරිණත වීමෙන් වළකින්න.'
    },
    
    // Tamil advice
    ta: {
      'water': 'உங்கள் செடிகளுக்கு காலையில் அல்லது மாலையில் தண்ணீர் கொடுங்கள். செடியின் அடிப்பகுதியில் தண்ணீர் கொடுங்கள். அதிக தண்ணீர் கொடுப்பதை தவிர்க்கவும்.',
      'watering': 'உங்கள் செடிகளுக்கு காலையில் அல்லது மாலையில் தண்ணீர் கொடுங்கள். செடியின் அடிப்பகுதியில் தண்ணீர் கொடுங்கள். அதிக தண்ணீர் கொடுப்பதை தவிர்க்கவும்.',
      'தண்ணீர்': 'உங்கள் செடிகளுக்கு காலையில் அல்லது மாலையில் தண்ணீர் கொடுங்கள். செடியின் அடிப்பகுதியில் தண்ணீர் கொடுங்கள். அதிக தண்ணீர் கொடுப்பதை தவிர்க்கவும்.',
      'pest': 'பூச்சி கட்டுப்பாட்டிற்கு இயற்கை முறைகளை பயன்படுத்துங்கள். வேப்பிலை, மிளகாய், பூண்டு தண்ணீர் பயன்படுத்துங்கள். வேதியியல் பூச்சிக்கொல்லிகள் தேவையானால் மட்டும் குறைந்த செறிவில் பயன்படுத்துங்கள்.',
      'pests': 'பூச்சி கட்டுப்பாட்டிற்கு இயற்கை முறைகளை பயன்படுத்துங்கள். வேப்பிலை, மிளகாய், பூண்டு தண்ணீர் பயன்படுத்துங்கள். வேதியியல் பூச்சிக்கொல்லிகள் தேவையானால் மட்டும் குறைந்த செறிவில் பயன்படுத்துங்கள்.',
      'பூச்சி': 'பூச்சி கட்டுப்பாட்டிற்கு இயற்கை முறைகளை பயன்படுத்துங்கள். வேப்பிலை, மிளகாய், பூண்டு தண்ணீர் பயன்படுத்துங்கள். வேதியியல் பூச்சிக்கொல்லிகள் தேவையானால் மட்டும் குறைந்த செறிவில் பயன்படுத்துங்கள்.',
      'fertilizer': 'இயற்கை உரங்களை பயன்படுத்துங்கள். குப்பை உரம், சாண உரம், இலை உரம் பயன்படுத்துங்கள். வேதியியல் உரங்கள் தேவையானால் மட்டும் குறைந்த அளவில் பயன்படுத்துங்கள்.',
      'fertilizers': 'இயற்கை உரங்களை பயன்படுத்துங்கள். குப்பை உரம், சாண உரம், இலை உரம் பயன்படுத்துங்கள். வேதியியல் உரங்கள் தேவையானால் மட்டும் குறைந்த அளவில் பயன்படுத்துங்கள்.',
      'உரம்': 'இயற்கை உரங்களை பயன்படுத்துங்கள். குப்பை உரம், சாண உரம், இலை உரம் பயன்படுத்துங்கள். வேதியியல் உரங்கள் தேவையானால் மட்டும் குறைந்த அளவில் பயன்படுத்துங்கள்.',
      'soil': 'மண்ணின் ஆரோக்கியம் முக்கியம். மண்ணின் pH 6.0-7.0 க்கு இடையில் வைத்திருங்கள். கரிமப் பொருட்களை சேர்க்கவும்.',
      'planting': 'நல்ல விளைச்சலுக்கு நல்ல விதைகளை பயன்படுத்துங்கள். சரியான நேரத்தில் நடவு செய்யுங்கள்.',
      'harvest': 'சரியான நேரத்தில் அறுவடை செய்யுங்கள். அதிக பழுக்காமல் தவிர்க்கவும்.'
    }
  };

  const languageAdvice = advice[language] || advice['en'];

  // Find matching advice
  for (const [keyword, adviceText] of Object.entries(languageAdvice)) {
    if (message.includes(keyword)) {
      return adviceText;
    }
  }

  // Default farming advice based on language
  const defaultAdvice = {
    en: 'General farming advice:\n\n1. Water regularly\n2. Use natural fertilizers\n3. Use natural pest control methods\n4. Maintain soil health\n5. Plant and harvest at the right time',
    si: 'කෘමි වගාව සඳහා සාමාන්‍ය උපදෙස්:\n\n1. ජලය සාමාන්‍යයෙන් ලබා දෙන්න\n2. ස්වභාවික පොහොර භාවිතා කරන්න\n3. කෘමි පාලනය සඳහා ස්වභාවික ක්‍රම භාවිතා කරන්න\n4. පසේ සෞඛ්‍යය පවත්වා ගන්න\n5. සුදුසු කාලයේ රෝපණය හා අස්වනු ගැනීම කරන්න',
    ta: 'பொதுவான விவசாய ஆலோசனைகள்:\n\n1. தவறாமல் தண்ணீர் கொடுங்கள்\n2. இயற்கை உரங்களை பயன்படுத்துங்கள்\n3. பூச்சி கட்டுப்பாட்டிற்கு இயற்கை முறைகளை பயன்படுத்துங்கள்\n4. மண்ணின் ஆரோக்கியத்தை பராமரிக்கவும்\n5. சரியான நேரத்தில் நடவு மற்றும் அறுவடை செய்யுங்கள்'
  };

  return defaultAdvice[language] || defaultAdvice['en'];
}

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
});
