import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';

export interface Question {
  id: number;
  level: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  hint: string;
}

export interface QuizData {
  gk: Question[];
  kec: Question[];
}

export type CategoryType = 'gk' | 'kec';

export type RootStackParamList = {
  Home: undefined;
  Levels: { category: 'gk' | 'kec' };
  Quiz: { category: 'gk' | 'kec'; level: number };
};

export type NavigationProps<T extends keyof RootStackParamList = keyof RootStackParamList> = {
  navigation: StackNavigationProp<RootStackParamList, T>;
  route: RouteProp<RootStackParamList, T>;
};