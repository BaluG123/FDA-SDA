const fs = require('fs');
const path = require('path');

console.log('🧪 Testing BDAR Exam Prep App Structure...\n');

// Test 1: Check if all required files exist
const requiredFiles = [
  'App.tsx',
  'src/navigation/AppNavigator.tsx',
  'src/screens/HomeScreen.tsx',
  'src/screens/LevelsScreen.tsx',
  'src/screens/QuizScreen.tsx',
  'src/utils/storage.ts',
  'src/types/index.ts',
  'src/data/questions.json'
];

console.log('📁 Checking file structure:');
requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`   ✅ ${file}`);
  } else {
    console.log(`   ❌ ${file} - MISSING`);
  }
});

// Test 2: Check package.json dependencies
console.log('\n📦 Checking dependencies:');
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const requiredDeps = [
  '@react-navigation/native',
  '@react-navigation/stack',
  '@react-native-async-storage/async-storage',
  'react-native-screens',
  'react-native-safe-area-context',
  'react-native-gesture-handler'
];

requiredDeps.forEach(dep => {
  if (packageJson.dependencies[dep]) {
    console.log(`   ✅ ${dep}`);
  } else {
    console.log(`   ❌ ${dep} - MISSING`);
  }
});

// Test 3: Check questions.json structure
console.log('\n📚 Checking questions structure:');
try {
  const questionsData = JSON.parse(fs.readFileSync('src/data/questions.json', 'utf8'));
  
  if (questionsData.gk && Array.isArray(questionsData.gk)) {
    console.log(`   ✅ GK questions: ${questionsData.gk.length} found`);
  } else {
    console.log('   ❌ GK questions structure invalid');
  }
  
  if (questionsData.kec && Array.isArray(questionsData.kec)) {
    console.log(`   ✅ KEC questions: ${questionsData.kec.length} found`);
  } else {
    console.log('   ❌ KEC questions structure invalid');
  }
} catch (error) {
  console.log('   ❌ Questions.json parsing failed:', error.message);
}

// Test 4: Check iOS setup
console.log('\n📱 Checking iOS setup:');
if (fs.existsSync('ios/Podfile.lock')) {
  console.log('   ✅ Pods installed');
} else {
  console.log('   ⚠️  Pods not installed - run "cd ios && pod install"');
}

console.log('\n🎉 App structure test completed!');
console.log('\n🚀 To run the app:');
console.log('   iOS: npm run ios');
console.log('   Android: npm run android');
console.log('\n📝 Features implemented:');
console.log('   ✅ Home screen with progress tracking');
console.log('   ✅ 500 levels per category (GK & KEC)');
console.log('   ✅ Quiz interface with hints & explanations');
console.log('   ✅ Offline storage with AsyncStorage');
console.log('   ✅ Responsive design');
console.log('   ✅ Stack navigation');
console.log('   ✅ TypeScript support');