import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useSelector} from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';

import {RootState} from '@store/store';
import {UserRole} from '@types/index';

// Shopper screens
import ShopperHomeScreen from '@screens/shopper/HomeScreen';
import ShopperRequestsScreen from '@screens/shopper/RequestsScreen';
import ShopperOrdersScreen from '@screens/shopper/OrdersScreen';
import ProfileScreen from '@screens/common/ProfileScreen';

// Merchant screens
import MerchantHomeScreen from '@screens/merchant/HomeScreen';
import MerchantBidsScreen from '@screens/merchant/BidsScreen';
import MerchantOrdersScreen from '@screens/merchant/OrdersScreen';

// Courier screens
import CourierHomeScreen from '@screens/courier/HomeScreen';
import CourierDeliveriesScreen from '@screens/courier/DeliveriesScreen';

const Tab = createBottomTabNavigator();

const TabNavigator: React.FC = () => {
  const {user} = useSelector((state: RootState) => state.auth);
  const userRole: UserRole = user?.role || 'shopper';

  const getTabScreens = () => {
    switch (userRole) {
      case 'shopper':
        return (
          <>
            <Tab.Screen
              name="Home"
              component={ShopperHomeScreen}
              options={{
                tabBarIcon: ({color, size}) => (
                  <Icon name="home" color={color} size={size} />
                ),
              }}
            />
            <Tab.Screen
              name="Requests"
              component={ShopperRequestsScreen}
              options={{
                tabBarIcon: ({color, size}) => (
                  <Icon name="search" color={color} size={size} />
                ),
              }}
            />
            <Tab.Screen
              name="Orders"
              component={ShopperOrdersScreen}
              options={{
                tabBarIcon: ({color, size}) => (
                  <Icon name="shopping-cart" color={color} size={size} />
                ),
              }}
            />
            <Tab.Screen
              name="Profile"
              component={ProfileScreen}
              options={{
                tabBarIcon: ({color, size}) => (
                  <Icon name="person" color={color} size={size} />
                ),
              }}
            />
          </>
        );

      case 'merchant':
        return (
          <>
            <Tab.Screen
              name="Home"
              component={MerchantHomeScreen}
              options={{
                tabBarIcon: ({color, size}) => (
                  <Icon name="dashboard" color={color} size={size} />
                ),
              }}
            />
            <Tab.Screen
              name="Bids"
              component={MerchantBidsScreen}
              options={{
                tabBarIcon: ({color, size}) => (
                  <Icon name="gavel" color={color} size={size} />
                ),
              }}
            />
            <Tab.Screen
              name="Orders"
              component={MerchantOrdersScreen}
              options={{
                tabBarIcon: ({color, size}) => (
                  <Icon name="receipt" color={color} size={size} />
                ),
              }}
            />
            <Tab.Screen
              name="Profile"
              component={ProfileScreen}
              options={{
                tabBarIcon: ({color, size}) => (
                  <Icon name="person" color={color} size={size} />
                ),
              }}
            />
          </>
        );

      case 'courier':
        return (
          <>
            <Tab.Screen
              name="Home"
              component={CourierHomeScreen}
              options={{
                tabBarIcon: ({color, size}) => (
                  <Icon name="home" color={color} size={size} />
                ),
              }}
            />
            <Tab.Screen
              name="Deliveries"
              component={CourierDeliveriesScreen}
              options={{
                tabBarIcon: ({color, size}) => (
                  <Icon name="local-shipping" color={color} size={size} />
                ),
              }}
            />
            <Tab.Screen
              name="Profile"
              component={ProfileScreen}
              options={{
                tabBarIcon: ({color, size}) => (
                  <Icon name="person" color={color} size={size} />
                ),
              }}
            />
          </>
        );

      default:
        return null;
    }
  };

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#2196F3',
        tabBarInactiveTintColor: '#757575',
      }}>
      {getTabScreens()}
    </Tab.Navigator>
  );
};

export default TabNavigator;