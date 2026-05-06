// Test Gemini API with increased token limit for full responses
const API_KEY = "AIzaSyBT9wtUBarjj1tsD_FaD5VjIBSyNvh6EWY";

async function testFullResponses() {
  console.log("🧪 Testing Gemini with increased token limit...\n");
  
  const questions = [
    "Explain photosynthesis in detail",
    "Write a comprehensive guide to healthy eating",
    "What are the main causes of climate change and how can we address them?"
  ];

  for (let i = 0; i < questions.length; i++) {
    const question = questions[i];
    console.log(`\n❓ Question ${i + 1}: ${question}`);
    console.log("─".repeat(50));
    
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [{
              parts: [{ text: question }]
            }],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 2048, 
            }
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`❌ Error: ${response.status} - ${errorText}`);
        continue;
      }

      const data = await response.json();
      const answer = data.candidates?.[0]?.content?.parts?.[0]?.text;
      console.log(`💬 Full Answer (${answer.length} chars):`);
      console.log(answer);
      console.log("─".repeat(50));
      
    } catch (error) {
      console.error(`❌ Request failed: ${error.message}`);
    }
  }
  
  console.log("\n✅ Full response test completed!");
}

// Run the test
testFullResponses().catch(console.error);
