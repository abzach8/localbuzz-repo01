import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {useSelector} from 'react-redux';

import {RootState} from '@store/store';
import AuthNavigator from './AuthNavigator';
import TabNavigator from './TabNavigator';

// Import individual screen components
import ProductSearchScreen from '../screens/shopper/ProductSearchScreen';
import ProductSearchResultsScreen from '../screens/shopper/ProductSearchResultsScreen';
import ProductDetailsScreen from '../screens/shopper/ProductDetailsScreen';
import PaymentScreen from '../screens/shopper/PaymentScreen';
import OrderDetailsScreen from '../screens/shopper/OrderDetailsScreen';
import OrderConfirmedScreen from '../screens/shopper/OrderConfirmedScreen';

// Merchant screens
import AddProductScreen from '../screens/merchant/AddProductScreen';
import BidsManagementScreen from '../screens/merchant/BidsManagementScreen';
import ViewOrdersScreen from '../screens/merchant/ViewOrdersScreen';
import SalesAnalyticsScreen from '../screens/merchant/SalesAnalyticsScreen';
import StoreSettingsScreen from '../screens/merchant/StoreSettingsScreen';

// Courier screens
import DeliveryRequestsScreen from '../screens/courier/DeliveryRequestsScreen';
import DeliveryHistoryScreen from '../screens/courier/DeliveryHistoryScreen';
import CourierBidsScreen from '../screens/courier/CourierBidsScreen';
import PayoutsScreen from '../screens/courier/PayoutsScreen';

// Chat screens
import ChatScreen from '../screens/common/ChatScreen';
import BidComposerScreen from '../screens/common/BidComposerScreen';

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  ProductSearch: undefined;
  ProductSearchResults: { searchQuery?: string; imageUri?: string };
  ProductDetails: { productId: string };
  Payment: { orderId: string };
  OrderDetails: { orderId: string };
  OrderConfirmed: { orderId: string };
  AddProduct: undefined;
  BidsManagement: undefined;
  ViewOrders: undefined;
  SalesAnalytics: undefined;
  StoreSettings: undefined;
  DeliveryRequests: undefined;
  DeliveryHistory: undefined;
  CourierBids: undefined;
  Payouts: undefined;
  Chat: { conversationId: string; userType: 'shopper' | 'merchant' | 'courier' };
  BidComposer: { requestId: string; userType: 'merchant' | 'courier' };
};

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  const {isAuthenticated} = useSelector((state: RootState) => state.auth);

  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      {isAuthenticated ? (
        <>
          <Stack.Screen name="Main" component={TabNavigator} />
          
          {/* Shopper Screens */}
          <Stack.Screen 
            name="ProductSearch" 
            component={ProductSearchScreen} 
            options={{ headerShown: true, title: 'Search Products' }}
          />
          <Stack.Screen 
            name="ProductSearchResults" 
            component={ProductSearchResultsScreen}
            options={{ headerShown: true, title: 'Search Results' }}
          />
          <Stack.Screen 
            name="ProductDetails" 
            component={ProductDetailsScreen}
            options={{ headerShown: true, title: 'Product Details' }}
          />
          <Stack.Screen 
            name="Payment" 
            component={PaymentScreen}
            options={{ headerShown: true, title: 'Payment' }}
          />
          <Stack.Screen 
            name="OrderDetails" 
            component={OrderDetailsScreen}
            options={{ headerShown: true, title: 'Order Details' }}
          />
          <Stack.Screen 
            name="OrderConfirmed" 
            component={OrderConfirmedScreen}
            options={{ headerShown: true, title: 'Order Confirmed' }}
          />

          {/* Merchant Screens */}
          <Stack.Screen 
            name="AddProduct" 
            component={AddProductScreen}
            options={{ headerShown: true, title: 'Add Product' }}
          />
          <Stack.Screen 
            name="BidsManagement" 
            component={BidsManagementScreen}
            options={{ headerShown: true, title: 'Manage Bids' }}
          />
          <Stack.Screen 
            name="ViewOrders" 
            component={ViewOrdersScreen}
            options={{ headerShown: true, title: 'Orders' }}
          />
          <Stack.Screen 
            name="SalesAnalytics" 
            component={SalesAnalyticsScreen}
            options={{ headerShown: true, title: 'Sales Analytics' }}
          />
          <Stack.Screen 
            name="StoreSettings" 
            component={StoreSettingsScreen}
            options={{ headerShown: true, title: 'Store Settings' }}
          />

          {/* Courier Screens */}
          <Stack.Screen 
            name="DeliveryRequests" 
            component={DeliveryRequestsScreen}
            options={{ headerShown: true, title: 'Available Deliveries' }}
          />
          <Stack.Screen 
            name="DeliveryHistory" 
            component={DeliveryHistoryScreen}
            options={{ headerShown: true, title: 'Delivery History' }}
          />
          <Stack.Screen 
            name="CourierBids" 
            component={CourierBidsScreen}
            options={{ headerShown: true, title: 'My Bids' }}
          />
          <Stack.Screen 
            name="Payouts" 
            component={PayoutsScreen}
            options={{ headerShown: true, title: 'Payouts' }}
          />

          {/* Common Screens */}
          <Stack.Screen 
            name="Chat" 
            component={ChatScreen}
            options={{ headerShown: true, title: 'Chat' }}
          />
          <Stack.Screen 
            name="BidComposer" 
            component={BidComposerScreen}
            options={{ headerShown: true, title: 'Place Bid' }}
          />
        </>
      ) : (
        <Stack.Screen name="Auth" component={AuthNavigator} />
      )}
    </Stack.Navigator>
  );
};

export default AppNavigator;