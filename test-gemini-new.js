// Test Gemini API with correct model and new API key setup
// Replace YOUR_API_KEY_HERE with a valid Gemini API key

const API_KEY = "AIzaSyBT9wtUBarjj1tsD_FaD5VjIBSyNvh6EWY"; // <-- REPLACE THIS

// Test 1: List available models
async function listModels() {
  console.log("🔍 Checking available models...");
  
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}` 
  );

  const data = await res.json();
  
  if (!res.ok) {
    console.error("❌ API Key Error:", data.error?.message || "Unknown error");
    return false;
  }
  
  console.log("✅ Available models:");
  data.models?.forEach(model => {
    console.log(`  - ${model.name} (${model.displayName})`);
  });
  return true;
}

// Test 2: Simple API call with working model
async function testGeminiChat() {
  console.log("\n🧪 Testing Gemini API call...");
  
  const MODEL = "gemini-2.5-flash"; // Use working model

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: "Hello! Please respond with 'Gemini is working!' in exactly one line." }],
          },
        ],
      }),
    }
  );

  const text = await res.text();
  console.log("📄 Raw response:", text);

  if (!res.ok) {
    console.error("❌ API call failed:", text);
    return false;
  }

  try {
    const data = JSON.parse(text);
    const response = data.candidates?.[0]?.content?.parts?.[0]?.text;
    console.log("✅ Gemini Response:", response);
    return true;
  } catch (parseError) {
    console.error("❌ Failed to parse response:", parseError);
    return false;
  }
}

// Test 3: Food analysis (like your app uses)
async function testFoodAnalysis() {
  console.log("\n🍎 Testing food analysis...");
  
  const MODEL = "gemini-2.5-flash";
  const userProfile = {
    allergies: ["peanuts", "milk"],
    severity: { peanuts: "high", milk: "medium" }
  };

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Analyze this food for allergens: "peanut butter sandwich with milk"
            
User allergies: ${userProfile.allergies.join(', ')}
Severity: ${JSON.stringify(userProfile.severity)}

Respond with JSON:
{
  "detected_allergens": ["allergen1", "allergen2"],
  "risk_level": "low|medium|high",
  "explanation": "safety explanation"
}`
          }]
        }],
        generationConfig: {
          temperature: 0.1,
          maxOutputTokens: 500,
        }
      }),
    }
  );

  const text = await res.text();
  console.log("📄 Food analysis response:", text);

  if (!res.ok) {
    console.error("❌ Food analysis failed:", text);
    return false;
  }

  try {
    const data = JSON.parse(text);
    const response = data.candidates?.[0]?.content?.parts?.[0]?.text;
    console.log("✅ Food Analysis Result:", response);
    return true;
  } catch (parseError) {
    console.error("❌ Failed to parse food analysis:", parseError);
    return false;
  }
}

// Main test runner
async function runTests() {
  console.log("🚀 Starting Gemini API Tests\n");
  console.log("⚠️  Make sure to replace YOUR_API_KEY_HERE with a valid Gemini API key!");
  console.log("📝 Get your key at: https://aistudio.google.com/app/apikey\n");
  
  if (API_KEY === "YOUR_API_KEY_HERE") {
    console.log("❌ Please update the API_KEY variable with your actual Gemini API key");
    return;
  }

  const modelsWork = await listModels();
  if (!modelsWork) return;

  const chatWorks = await testGeminiChat();
  if (!chatWorks) return;

  await testFoodAnalysis();
  
  console.log("\n🎉 All tests completed!");
}

// Run the tests
runTests().catch(console.error);
