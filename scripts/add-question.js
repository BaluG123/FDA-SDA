const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('📝 BDAR Question Helper\n');

async function askQuestion(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, (answer) => {
      resolve(answer);
    });
  });
}

async function addQuestion() {
  try {
    // Load existing questions
    const questionsData = JSON.parse(fs.readFileSync('src/data/questions.json', 'utf8'));
    
    console.log('Available categories:');
    console.log('1. GK (General Knowledge)');
    console.log('2. KEC (Kannada, English, Computer Science)');
    
    const categoryChoice = await askQuestion('Choose category (1 or 2): ');
    const category = categoryChoice === '1' ? 'gk' : 'kec';
    
    const currentQuestions = questionsData[category];
    const nextId = Math.max(...currentQuestions.map(q => q.id)) + 1;
    const nextLevel = Math.max(...currentQuestions.map(q => q.level)) + 1;
    
    console.log(`\nAdding question for ${category.toUpperCase()} - ID: ${nextId}, Level: ${nextLevel}\n`);
    
    const question = await askQuestion('Question: ');
    const option1 = await askQuestion('Option A: ');
    const option2 = await askQuestion('Option B: ');
    const option3 = await askQuestion('Option C: ');
    const option4 = await askQuestion('Option D: ');
    
    console.log('\nOptions:');
    console.log('0. A:', option1);
    console.log('1. B:', option2);
    console.log('2. C:', option3);
    console.log('3. D:', option4);
    
    const correctAnswer = parseInt(await askQuestion('Correct answer (0-3): '));
    const explanation = await askQuestion('Explanation: ');
    const hint = await askQuestion('Hint: ');
    
    const newQuestion = {
      id: nextId,
      level: nextLevel,
      question: question,
      options: [option1, option2, option3, option4],
      correctAnswer: correctAnswer,
      explanation: explanation,
      hint: hint
    };
    
    // Add to questions
    questionsData[category].push(newQuestion);
    
    // Save back to file
    fs.writeFileSync('src/data/questions.json', JSON.stringify(questionsData, null, 2));
    
    console.log('\n✅ Question added successfully!');
    console.log(`Total ${category.toUpperCase()} questions: ${questionsData[category].length}`);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    rl.close();
  }
}

addQuestion();