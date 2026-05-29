import AsyncStorage from '@react-native-async-storage/async-storage';

export interface UserProgress {
  gkProgress: number;
  kecProgress: number;
  gkCompletedLevels: number[];
  kecCompletedLevels: number[];
  gkScores: { [level: number]: number };
  kecScores: { [level: number]: number };
}

const STORAGE_KEYS = {
  USER_PROGRESS: 'user_progress',
  CURRENT_LEVEL: 'current_level',
};

export const getStoredProgress = async (): Promise<UserProgress> => {
  try {
    const progressData = await AsyncStorage.getItem(STORAGE_KEYS.USER_PROGRESS);
    if (progressData) {
      return JSON.parse(progressData);
    }
    return {
      gkProgress: 0,
      kecProgress: 0,
      gkCompletedLevels: [],
      kecCompletedLevels: [],
      gkScores: {},
      kecScores: {},
    };
  } catch (error) {
    console.error('Error getting stored progress:', error);
    return {
      gkProgress: 0,
      kecProgress: 0,
      gkCompletedLevels: [],
      kecCompletedLevels: [],
      gkScores: {},
      kecScores: {},
    };
  }
};

export const saveProgress = async (progress: UserProgress): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_PROGRESS, JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving progress:', error);
  }
};

export const saveCurrentLevel = async (category: string, level: number): Promise<void> => {
  try {
    await AsyncStorage.setItem(`${STORAGE_KEYS.CURRENT_LEVEL}_${category}`, level.toString());
  } catch (error) {
    console.error('Error saving current level:', error);
  }
};

export const getCurrentLevel = async (category: string): Promise<number> => {
  try {
    const level = await AsyncStorage.getItem(`${STORAGE_KEYS.CURRENT_LEVEL}_${category}`);
    return level ? parseInt(level, 10) : 1;
  } catch (error) {
    console.error('Error getting current level:', error);
    return 1;
  }
};