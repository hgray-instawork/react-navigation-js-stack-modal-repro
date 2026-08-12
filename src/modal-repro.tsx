import { NavigationContainer } from '@react-navigation/native';
import {
  CardStyleInterpolators,
  createStackNavigator,
  type StackScreenProps,
} from '@react-navigation/stack';
import { Button, StyleSheet, Text, View } from 'react-native';

type ParamList = {
  Home: undefined;
  Modal: { id: string };
};

const Stack = createStackNavigator<ParamList>();

function Home({
  navigation,
}: Readonly<StackScreenProps<ParamList, 'Home'>>) {
  return (
    <View style={[styles.screen, styles.home]}>
      <Text style={styles.title}>Home</Text>
      <Button
        onPress={() => navigation.navigate('Modal', { id: 'modal-1' })}
        title="Open modal 1"
      />
    </View>
  );
}

function Modal({
  navigation,
  route,
}: Readonly<StackScreenProps<ParamList, 'Modal'>>) {
  const isFirstModal = route.params.id === 'modal-1';

  return (
    <View
      style={[
        styles.screen,
        isFirstModal ? styles.firstModal : styles.secondModal,
      ]}
    >
      <Text style={styles.title}>{route.params.id}</Text>
      {isFirstModal ? (
        <Button
          onPress={() => navigation.navigate('Modal', { id: 'modal-2' })}
          title="Open modal 2"
        />
      ) : null}
      <Button onPress={() => navigation.goBack()} title="Close" />
    </View>
  );
}

export default function ModalRepro() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen component={Home} name="Home" />
        <Stack.Screen
          component={Modal}
          getId={({ params }) => params.id}
          name="Modal"
          options={{
            animation: 'default',
            cardStyleInterpolator:
              CardStyleInterpolators.forBottomSheetAndroid,
            gestureEnabled: false,
            presentation: 'modal',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  firstModal: {
    backgroundColor: '#f7c6c7',
  },
  home: {
    backgroundColor: '#ffffff',
  },
  screen: {
    alignItems: 'center',
    flex: 1,
    gap: 24,
    justifyContent: 'center',
  },
  secondModal: {
    backgroundColor: '#b9ddff',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
  },
});
