import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { NavigationProps } from '../types';
import { getStoredProgress, UserProgress } from '../utils/storage';

const { width, height } = Dimensions.get('window');

const HomeScreen: React.FC<NavigationProps<'Home'>> = ({ navigation }) => {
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

  const navigateToCategory = (category: 'gk' | 'kec') => {
    navigation.navigate('Levels', { category });
  };

  const getProgressPercentage = (completedLevels: number[], totalLevels: number = 500) => {
    return Math.round((completedLevels.length / totalLevels) * 100);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Icon name="school" size={40} color="#3498db" style={styles.headerIcon} />
          <Text style={styles.title}>BDAR Exam Prep</Text>
          <Text style={styles.subtitle}>5 Days to Go! 💪</Text>
          <Text style={styles.examDate}>Exam: 11-JAN-2026</Text>
        </View>

        <View style={styles.progressContainer}>
          <Text style={styles.progressTitle}>Your Progress</Text>
          <View style={styles.progressStats}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{progress.gkCompletedLevels.length}</Text>
              <Text style={styles.statLabel}>GK Levels</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{progress.kecCompletedLevels.length}</Text>
              <Text style={styles.statLabel}>KEC Levels</Text>
            </View>
          </View>
        </View>

        <View style={styles.categoriesContainer}>
          <TouchableOpacity
            style={[styles.categoryCard, styles.gkCard]}
            onPress={() => navigateToCategory('gk')}
            activeOpacity={0.8}
          >
            <View style={styles.cardHeader}>
              <View style={styles.cardTitleRow}>
                <Icon name="quiz" size={24} color="#4CAF50" />
                <Text style={styles.cardTitle}>Paper 1</Text>
              </View>
              <Text style={styles.cardSubtitle}>General Knowledge</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardDescription}>
                Test your general knowledge with comprehensive questions
              </Text>
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${getProgressPercentage(progress.gkCompletedLevels)}%`,
                      backgroundColor: '#4CAF50',
                    },
                  ]}
                />
              </View>
              <Text style={styles.progressText}>
                {getProgressPercentage(progress.gkCompletedLevels)}% Complete
              </Text>
            </View>
            <View style={styles.cardFooter}>
              <View style={styles.startRow}>
                <Text style={styles.startText}>Tap to Start</Text>
                <Icon name="arrow-forward" size={20} color="#3498db" />
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.categoryCard, styles.kecCard]}
            onPress={() => navigateToCategory('kec')}
            activeOpacity={0.8}
          >
            <View style={styles.cardHeader}>
              <View style={styles.cardTitleRow}>
                <Icon name="computer" size={24} color="#2196F3" />
                <Text style={styles.cardTitle}>Paper 2</Text>
              </View>
              <Text style={styles.cardSubtitle}>KEC (Kannada, English, CS)</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardDescription}>
                Kannada, English & Computer Science questions
              </Text>
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${getProgressPercentage(progress.kecCompletedLevels)}%`,
                      backgroundColor: '#2196F3',
                    },
                  ]}
                />
              </View>
              <Text style={styles.progressText}>
                {getProgressPercentage(progress.kecCompletedLevels)}% Complete
              </Text>
            </View>
            <View style={styles.cardFooter}>
              <View style={styles.startRow}>
                <Text style={styles.startText}>Tap to Start</Text>
                <Icon name="arrow-forward" size={20} color="#3498db" />
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.motivationContainer}>
          <Text style={styles.motivationText}>
            "Success is the sum of small efforts repeated day in and day out."
          </Text>
          <Text style={styles.motivationAuthor}>- Robert Collier</Text>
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
  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingTop: 20,
  },
  headerIcon: {
    marginBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#e74c3c',
    fontWeight: '600',
    marginBottom: 5,
  },
  examDate: {
    fontSize: 16,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  progressContainer: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  progressTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
    textAlign: 'center',
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#3498db',
  },
  statLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 5,
  },
  categoriesContainer: {
    gap: 20,
  },
  categoryCard: {
    borderRadius: 20,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    minHeight: 180,
  },
  gkCard: {
    backgroundColor: '#e8f5e8',
    borderLeftWidth: 5,
    borderLeftColor: '#4CAF50',
  },
  kecCard: {
    backgroundColor: '#e3f2fd',
    borderLeftWidth: 5,
    borderLeftColor: '#2196F3',
  },
  cardHeader: {
    marginBottom: 15,
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  cardSubtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    marginTop: 5,
  },
  cardContent: {
    flex: 1,
  },
  cardDescription: {
    fontSize: 16,
    color: '#34495e',
    lineHeight: 22,
    marginBottom: 15,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#ecf0f1',
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'right',
  },
  cardFooter: {
    marginTop: 15,
    alignItems: 'flex-end',
  },
  startRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  startText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3498db',
  },
  motivationContainer: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginTop: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  motivationText: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#2c3e50',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 10,
  },
  motivationAuthor: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
  },
});

export default HomeScreen;