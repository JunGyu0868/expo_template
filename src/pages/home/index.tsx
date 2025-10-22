import { Button, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styled, { css } from 'styled-components/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/routers';

type HomePageNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface HomePageProps {
  navigation: HomePageNavigationProp;
}

const HomePage = ({ navigation }: HomePageProps) => {
  return (
    <SafeAreaView>
      <HomeTextWrapper>Home</HomeTextWrapper>
      <Button
        title='Go to Details'
        onPress={() => navigation.navigate('details')}
      />
    </SafeAreaView>
  );
};

export default HomePage;

const HomeTextWrapper = styled.Text`
  font-size: 18px;
  color: blue;
`;
