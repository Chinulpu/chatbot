// Test Gemini API with more diverse questions
const API_KEY = "AIzaSyBT9wtUBarjj1tsD_FaD5VjIBSyNvh6EWY";

async function testMoreQuestions() {
  console.log("🧪 Testing Gemini with more diverse questions...\n");
  
  const questions = [
    "Write a short poem about coffee",
    "What is machine learning?",
    "How do you make a sandwich?",
    "Tell me a fun fact",
    "What time is it?" // This should show it doesn't have real-time access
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
              temperature: 0.7,
              maxOutputTokens: 150,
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
  
  console.log("\n✅ More questions test completed!");
}

// Run the test
testMoreQuestions().catch(console.error);
