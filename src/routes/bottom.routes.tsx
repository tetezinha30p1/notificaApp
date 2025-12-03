import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import List from "../pages/list";

const Tab = createBottomTabNavigator();

export default function BottomRoutes() {
    return (
        <Tab.Navigator>
            <Tab.Screen 
            name="List" 
            component={List}/>
        </Tab.Navigator>
    );
}