import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { NavigationProps, Question } from '../types';
import { getStoredProgress, saveProgress, UserProgress } from '../utils/storage';
import questionsData from '../data/questions.json';

const { width } = Dimensions.get('window');

const QuizScreen: React.FC<NavigationProps<'Quiz'>> = ({ navigation, route }) => {
  const { category, level } = route.params;
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isAnswered, setIsAnswered] = useState(false);
  const [progress, setProgress] = useState<UserProgress>({
    gkProgress: 0,
    kecProgress: 0,
    gkCompletedLevels: [],
    kecCompletedLevels: [],
    gkScores: {},
    kecScores: {},
  });

  useEffect(() => {
    loadQuestionAndProgress();
  }, []);

  const loadQuestionAndProgress = async () => {
    // Load progress
    const storedProgress = await getStoredProgress();
    setProgress(storedProgress);

    // Find question for this level
    const questions = questionsData[category] as Question[];
    const question = questions.find(q => q.level === level);
    
    if (question) {
      setCurrentQuestion(question);
    } else {
      // Generate a dummy question if not found
      const dummyQuestion: Question = {
        id: level,
        level: level,
        question: `Sample question for ${category.toUpperCase()} Level ${level}`,
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        correctAnswer: 0,
        explanation: 'This is a sample explanation for the question.',
        hint: 'This is a sample hint.',
      };
      setCurrentQuestion(dummyQuestion);
    }
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (isAnswered) return;
    
    setSelectedAnswer(answerIndex);
    setIsAnswered(true);
    setShowExplanation(true);
  };

  const calculateScore = () => {
    if (!currentQuestion || selectedAnswer === null) return 0;
    return selectedAnswer === currentQuestion.correctAnswer ? 100 : 0;
  };

  const handleNextQuestion = async () => {
    if (!currentQuestion) return;

    const score = calculateScore();
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

    // Update progress
    const updatedProgress = { ...progress };
    
    if (category === 'gk') {
      if (!updatedProgress.gkCompletedLevels.includes(level)) {
        updatedProgress.gkCompletedLevels.push(level);
      }
      updatedProgress.gkScores[level] = score;
    } else {
      if (!updatedProgress.kecCompletedLevels.includes(level)) {
        updatedProgress.kecCompletedLevels.push(level);
      }
      updatedProgress.kecScores[level] = score;
    }

    await saveProgress(updatedProgress);

    if (isCorrect) {
      Alert.alert(
        '🎉 Correct!',
        `Great job! You scored ${score}%`,
        [
          {
            text: 'Next Level',
            onPress: () => {
              if (level < 500) {
                navigation.replace('Quiz', { category, level: level + 1 });
              } else {
                navigation.navigate('Levels', { category });
              }
            },
          },
          {
            text: 'Back to Levels',
            onPress: () => navigation.navigate('Levels', { category }),
          },
        ]
      );
    } else {
      Alert.alert(
        '❌ Incorrect',
        'Don\'t worry, keep practicing!',
        [
          {
            text: 'Try Again',
            onPress: () => {
              setSelectedAnswer(null);
              setIsAnswered(false);
              setShowExplanation(false);
              setShowHint(false);
            },
          },
          {
            text: 'Next Level',
            onPress: () => {
              if (level < 500) {
                navigation.replace('Quiz', { category, level: level + 1 });
              } else {
                navigation.navigate('Levels', { category });
              }
            },
          },
        ]
      );
    }
  };

  if (!currentQuestion) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading question...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <View style={styles.backButtonRow}>
              <Icon name="arrow-back" size={20} color="#3498db" />
              <Text style={styles.backButtonText}>Back</Text>
            </View>
          </TouchableOpacity>
          <View style={styles.levelInfo}>
            <Text style={styles.categoryText}>
              {category === 'gk' ? 'General Knowledge' : 'KEC'}
            </Text>
            <Text style={styles.levelText}>Level {level}</Text>
          </View>
        </View>

        <View style={styles.questionContainer}>
          <Text style={styles.questionText}>{currentQuestion.question}</Text>
        </View>

        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionButton,
                selectedAnswer === index && styles.selectedOption,
                isAnswered && index === currentQuestion.correctAnswer && styles.correctOption,
                isAnswered && selectedAnswer === index && index !== currentQuestion.correctAnswer && styles.incorrectOption,
              ]}
              onPress={() => handleAnswerSelect(index)}
              disabled={isAnswered}
            >
              <Text
                style={[
                  styles.optionText,
                  selectedAnswer === index && styles.selectedOptionText,
                  isAnswered && index === currentQuestion.correctAnswer && styles.correctOptionText,
                ]}
              >
                {String.fromCharCode(65 + index)}. {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.actionsContainer}>
          {!showHint && !isAnswered && (
            <TouchableOpacity
              style={styles.hintButton}
              onPress={() => setShowHint(true)}
            >
              <View style={styles.hintButtonRow}>
                <Icon name="lightbulb-outline" size={20} color="#856404" />
                <Text style={styles.hintButtonText}>Show Hint</Text>
              </View>
            </TouchableOpacity>
          )}

          {showHint && !isAnswered && (
            <View style={styles.hintContainer}>
              <View style={styles.hintTitleRow}>
                <Icon name="lightbulb-outline" size={18} color="#856404" />
                <Text style={styles.hintTitle}>Hint:</Text>
              </View>
              <Text style={styles.hintText}>{currentQuestion.hint}</Text>
            </View>
          )}

          {showExplanation && (
            <View style={styles.explanationContainer}>
              <Text style={styles.explanationTitle}>
                {isCorrect ? (
                  <View style={styles.resultRow}>
                    <Icon name="check-circle" size={20} color="#4CAF50" />
                    <Text style={styles.correctText}>Correct!</Text>
                  </View>
                ) : (
                  <View style={styles.resultRow}>
                    <Icon name="cancel" size={20} color="#e74c3c" />
                    <Text style={styles.incorrectText}>Incorrect</Text>
                  </View>
                )}
              </Text>
              <Text style={styles.explanationText}>{currentQuestion.explanation}</Text>
            </View>
          )}

          {isAnswered && (
            <TouchableOpacity
              style={styles.nextButton}
              onPress={handleNextQuestion}
            >
              <Text style={styles.nextButtonText}>
                {isCorrect ? 'Next Level →' : 'Continue →'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#7f8c8d',
  },
  header: {
    marginBottom: 30,
  },
  backButton: {
    marginBottom: 15,
  },
  backButtonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  backButtonText: {
    fontSize: 16,
    color: '#3498db',
    fontWeight: '600',
  },
  levelInfo: {
    alignItems: 'center',
  },
  categoryText: {
    fontSize: 18,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  levelText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 5,
  },
  questionContainer: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 25,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  questionText: {
    fontSize: 20,
    color: '#2c3e50',
    lineHeight: 28,
    textAlign: 'center',
    fontWeight: '500',
  },
  optionsContainer: {
    marginBottom: 25,
  },
  optionButton: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#ecf0f1',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  selectedOption: {
    borderColor: '#3498db',
    backgroundColor: '#ebf3fd',
  },
  correctOption: {
    borderColor: '#4CAF50',
    backgroundColor: '#e8f5e8',
  },
  incorrectOption: {
    borderColor: '#e74c3c',
    backgroundColor: '#fdf2f2',
  },
  optionText: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '500',
  },
  selectedOptionText: {
    color: '#3498db',
  },
  correctOptionText: {
    color: '#4CAF50',
  },
  actionsContainer: {
    marginTop: 20,
  },
  hintButton: {
    backgroundColor: '#fff3cd',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ffeaa7',
  },
  hintButtonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  hintButtonText: {
    fontSize: 16,
    color: '#856404',
    fontWeight: '600',
  },
  hintContainer: {
    backgroundColor: '#fff3cd',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ffeaa7',
  },
  hintTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: 8,
  },
  hintTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  hintText: {
    fontSize: 16,
    color: '#856404',
    lineHeight: 22,
  },
  explanationContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  explanationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  correctText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  incorrectText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e74c3c',
  },
  explanationText: {
    fontSize: 16,
    color: '#2c3e50',
    lineHeight: 24,
  },
  nextButton: {
    backgroundColor: '#3498db',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  nextButtonText: {
    fontSize: 18,
    color: 'white',
    fontWeight: 'bold',
  },
});

export default QuizScreen;