import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import StudentDetailScreen from "./screens/StudentDetailScreen";
import StudentListScreen from "./screens/StudentListScreen";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Students" component={StudentListScreen} options={{ title: "Danh sách sinh viên" }} />
        <Stack.Screen name="Details" component={StudentDetailScreen} options={{ title: "Chi tiết sinh viên" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
