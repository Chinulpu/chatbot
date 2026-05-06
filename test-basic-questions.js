// Test Gemini API with basic questions
const API_KEY = "AIzaSyBT9wtUBarjj1tsD_FaD5VjIBSyNvh6EWY";

async function testBasicQuestions() {
  console.log("🧪 Testing Gemini with basic questions...\n");
  
  const questions = [
    "What is 2 + 2?",
    "What is the capital of France?",
    "Explain photosynthesis in one sentence",
    "What are the primary colors?",
    "How many days are in a week?"
  ];

  for (let i = 0; i < questions.length; i++) {
    const question = questions[i];
    console.log(`\n❓ Question ${i + 1}: ${question}`);
    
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
              temperature: 0.1,
              maxOutputTokens: 100,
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
      console.log(`💬 Answer: ${answer}`);
      
    } catch (error) {
      console.error(`❌ Request failed: ${error.message}`);
    }
  }
  
  console.log("\n✅ Basic questions test completed!");
}

// Run the test
testBasicQuestions().catch(console.error);
