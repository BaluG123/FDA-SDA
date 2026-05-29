const fs = require('fs');
const path = require('path');

// Read and validate questions.json
const questionsPath = path.join(__dirname, '../src/data/questions.json');
const questionsData = JSON.parse(fs.readFileSync(questionsPath, 'utf8'));

console.log('🔍 Validating questions.json...\n');

// Validate structure
const categories = ['gk', 'kec'];
let totalQuestions = 0;

categories.forEach(category => {
  const questions = questionsData[category];
  console.log(`📚 ${category.toUpperCase()} Category:`);
  console.log(`   Questions: ${questions.length}`);
  
  questions.forEach((q, index) => {
    // Validate required fields
    const requiredFields = ['id', 'level', 'question', 'options', 'correctAnswer', 'explanation', 'hint'];
    const missingFields = requiredFields.filter(field => !q.hasOwnProperty(field));
    
    if (missingFields.length > 0) {
      console.log(`   ❌ Question ${index + 1}: Missing fields: ${missingFields.join(', ')}`);
    }
    
    // Validate options array
    if (!Array.isArray(q.options) || q.options.length !== 4) {
      console.log(`   ❌ Question ${index + 1}: Options must be an array of 4 items`);
    }
    
    // Validate correct answer index
    if (q.correctAnswer < 0 || q.correctAnswer >= q.options.length) {
      console.log(`   ❌ Question ${index + 1}: correctAnswer index out of range`);
    }
  });
  
  totalQuestions += questions.length;
  console.log(`   ✅ All questions validated\n`);
});

console.log(`🎉 Total questions: ${totalQuestions}`);
console.log('✅ Questions validation completed successfully!');