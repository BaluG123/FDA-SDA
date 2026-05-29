# BDAR Exam Prep App 📚

A comprehensive React Native quiz application designed to help you prepare for your BDAR exam with offline capability and progress tracking.

## 🎯 Features

- **Two Paper Categories**: 
  - Paper 1: General Knowledge (GK)
  - Paper 2: KEC (Kannada, English, Computer Science)
- **500 Levels per Category**: Progressive difficulty with unlockable levels
- **Offline Capability**: All questions stored locally, no internet required
- **Progress Tracking**: AsyncStorage saves your progress and scores
- **Interactive Quiz Interface**: 
  - Multiple choice questions
  - Hints for each question
  - Detailed explanations
  - Score tracking
- **Responsive Design**: Works on all screen sizes
- **Motivational UI**: Clean, modern interface to keep you engaged

## 🚀 Getting Started

### Prerequisites
- Node.js (>= 20)
- React Native development environment
- iOS Simulator or Android Emulator

### Installation

1. Install dependencies:
```bash
npm install
```

2. For iOS (if running on macOS):
```bash
cd ios && pod install && cd ..
```

3. Start the Metro bundler:
```bash
npm start
```

4. Run on your preferred platform:
```bash
# For iOS
npm run ios

# For Android
npm run android
```

## 📱 App Structure

```
src/
├── data/
│   └── questions.json          # Question database
├── navigation/
│   └── AppNavigator.tsx        # Navigation setup
├── screens/
│   ├── HomeScreen.tsx          # Main dashboard
│   ├── LevelsScreen.tsx        # Level selection
│   └── QuizScreen.tsx          # Quiz interface
├── types/
│   └── index.ts               # TypeScript definitions
└── utils/
    └── storage.ts             # AsyncStorage utilities
```

## 🎮 How to Use

1. **Home Screen**: View your progress and select Paper 1 (GK) or Paper 2 (KEC)
2. **Levels Screen**: Choose from 500 levels (levels unlock as you progress)
3. **Quiz Screen**: 
   - Read the question carefully
   - Use hints if needed
   - Select your answer
   - Read the explanation
   - Progress to the next level

## 📊 Progress Tracking

- Completed levels are saved automatically
- Scores are tracked for each level
- Progress persists between app sessions
- Visual progress indicators on home screen

## 🔧 Customization

### Adding Questions

Edit `src/data/questions.json` to add more questions:

```json
{
  "id": 11,
  "level": 11,
  "question": "Your question here?",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "correctAnswer": 0,
  "explanation": "Detailed explanation here.",
  "hint": "Helpful hint here"
}
```

### Modifying Levels

Currently set to 500 levels per category. To change:
1. Update the levels array in `LevelsScreen.tsx`
2. Modify progress calculations in `HomeScreen.tsx`

## 🎨 UI Features

- **Clean Design**: Modern, distraction-free interface
- **Color Coding**: Different colors for GK and KEC categories
- **Progress Bars**: Visual representation of completion
- **Responsive Layout**: Adapts to different screen sizes
- **Smooth Navigation**: Stack navigation with gesture support

## 📝 Exam Information

- **Exam Date**: January 11, 2026
- **Paper 1**: General Knowledge (10:30 AM - 12:30 PM)
- **Paper 2**: KEC - Kannada, English, Computer Science (2:30 PM - 4:30 PM)

## 🏆 Study Tips

1. **Consistent Practice**: Use the app daily for best results
2. **Focus on Weak Areas**: Retry levels where you scored low
3. **Use Hints Wisely**: Try to answer first, then use hints
4. **Read Explanations**: Understanding is more important than memorizing
5. **Track Progress**: Monitor your completion percentage

## 🛠 Technical Details

- **Framework**: React Native 0.83.1
- **Navigation**: React Navigation 6
- **Storage**: AsyncStorage for offline data persistence
- **TypeScript**: Full type safety
- **Platform**: iOS and Android compatible

## 📞 Support

Good luck with your exam preparation! 🍀

---

**Remember**: Success is the sum of small efforts repeated day in and day out. Keep practicing! 💪