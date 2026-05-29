import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { NavigationProps } from '../types';
import { getStoredProgress, UserProgress } from '../utils/storage';

const { width } = Dimensions.get('window');
const ITEM_SIZE = (width - 60) / 5; // 5 items per row with margins

const LevelsScreen: React.FC<NavigationProps<'Levels'>> = ({ navigation, route }) => {
  const { category } = route.params;
  const [progress, setProgress] = useState<UserProgress>({
    gkProgress: 0,
    kecProgress: 0,
    gkCompletedLevels: [],
    kecCompletedLevels: [],
    gkScores: {},
    kecScores: {},
  });

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    const storedProgress = await getStoredProgress();
    setProgress(storedProgress);
  };

  const navigateToQuiz = (level: number) => {
    navigation.navigate('Quiz', { category, level });
  };

  const getLevelStatus = (level: number) => {
    const completedLevels = category === 'gk' ? progress.gkCompletedLevels : progress.kecCompletedLevels;
    const scores = category === 'gk' ? progress.gkScores : progress.kecScores;
    
    if (completedLevels.includes(level)) {
      return {
        status: 'completed',
        score: scores[level] || 0,
      };
    }
    
    if (level === 1 || completedLevels.includes(level - 1)) {
      return { status: 'available', score: 0 };
    }
    
    return { status: 'locked', score: 0 };
  };

  const renderLevelItem = ({ item }: { item: number }) => {
    const levelStatus = getLevelStatus(item);
    
    return (
      <TouchableOpacity
        style={[
          styles.levelItem,
          levelStatus.status === 'completed' && styles.completedLevel,
          levelStatus.status === 'locked' && styles.lockedLevel,
        ]}
        onPress={() => levelStatus.status !== 'locked' && navigateToQuiz(item)}
        disabled={levelStatus.status === 'locked'}
        activeOpacity={0.7}
      >
        <Text
          style={[
            styles.levelNumber,
            levelStatus.status === 'completed' && styles.completedText,
            levelStatus.status === 'locked' && styles.lockedText,
          ]}
        >
          {item}
        </Text>
        {levelStatus.status === 'completed' && (
          <Text style={styles.scoreText}>{levelStatus.score}%</Text>
        )}
        {levelStatus.status === 'locked' && (
          <Icon name="lock" size={16} color="#adb5bd" />
        )}
      </TouchableOpacity>
    );
  };

  const levels = Array.from({ length: 500 }, (_, i) => i + 1);
  const categoryTitle = category === 'gk' ? 'General Knowledge' : 'KEC (Kannada, English, CS)';
  const completedCount = category === 'gk' ? progress.gkCompletedLevels.length : progress.kecCompletedLevels.length;

  return (
    <SafeAreaView style={styles.container}>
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
        <View style={styles.headerContent}>
          <Text style={styles.title}>{categoryTitle}</Text>
          <Text style={styles.progressText}>
            {completedCount}/500 Levels Completed
          </Text>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{completedCount}</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{500 - completedCount}</Text>
          <Text style={styles.statLabel}>Remaining</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{Math.round((completedCount / 500) * 100)}%</Text>
          <Text style={styles.statLabel}>Progress</Text>
        </View>
      </View>

      <FlatList
        data={levels}
        renderItem={renderLevelItem}
        keyExtractor={(item) => item.toString()}
        numColumns={5}
        contentContainerStyle={styles.levelsContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  header: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backButton: {
    marginBottom: 10,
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
  headerContent: {
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  progressText: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginVertical: 15,
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3498db',
  },
  statLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 5,
  },
  levelsContainer: {
    padding: 20,
    paddingTop: 10,
  },
  levelItem: {
    width: ITEM_SIZE,
    height: ITEM_SIZE,
    backgroundColor: 'white',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 2,
    borderColor: '#ecf0f1',
  },
  completedLevel: {
    backgroundColor: '#e8f5e8',
    borderColor: '#4CAF50',
  },
  lockedLevel: {
    backgroundColor: '#f8f9fa',
    borderColor: '#dee2e6',
  },
  levelNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  completedText: {
    color: '#4CAF50',
  },
  lockedText: {
    color: '#adb5bd',
  },
  scoreText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
    marginTop: 2,
  },
});

export default LevelsScreen;