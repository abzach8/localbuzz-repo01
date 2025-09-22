import React, {useState} from 'react';
import {View, Text, StyleSheet, Alert} from 'react-native';
import {TextInput, Button, Surface, RadioButton} from 'react-native-paper';
import {useDispatch} from 'react-redux';
import {registerUser} from '@store/slices/authSlice';
import {theme, spacing} from '@utils/theme';
import {UserRole} from '@types/index';

interface RegisterScreenProps {
  navigation: any;
}

const RegisterScreen: React.FC<RegisterScreenProps> = ({navigation}) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
    role: 'shopper' as UserRole,
  });

  const dispatch = useDispatch();

  const handleRegister = async () => {
    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    try {
      // Remove confirmPassword from the data sent to API
      const {confirmPassword, ...registerData} = formData;
      await dispatch(registerUser(registerData) as any);
      // Navigation will be handled by AppNavigator based on auth state
    } catch (error) {
      Alert.alert('Registration Failed', 'Please try again');
    }
  };

  return (
    <Surface style={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      
      <View style={styles.form}>
        <TextInput
          label="First Name"
          value={formData.firstName}
          onChangeText={(text) => setFormData({...formData, firstName: text})}
          style={styles.input}
          mode="outlined"
        />
        
        <TextInput
          label="Last Name"
          value={formData.lastName}
          onChangeText={(text) => setFormData({...formData, lastName: text})}
          style={styles.input}
          mode="outlined"
        />
        
        <TextInput
          label="Email"
          value={formData.email}
          onChangeText={(text) => setFormData({...formData, email: text})}
          style={styles.input}
          mode="outlined"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        
        <TextInput
          label="Phone"
          value={formData.phone}
          onChangeText={(text) => setFormData({...formData, phone: text})}
          style={styles.input}
          mode="outlined"
          keyboardType="phone-pad"
        />
        
        <TextInput
          label="Password"
          value={formData.password}
          onChangeText={(text) => setFormData({...formData, password: text})}
          style={styles.input}
          mode="outlined"
          secureTextEntry
        />
        
        <TextInput
          label="Confirm Password"
          value={formData.confirmPassword}
          onChangeText={(text) => setFormData({...formData, confirmPassword: text})}
          style={styles.input}
          mode="outlined"
          secureTextEntry
        />

        <Text style={styles.roleTitle}>I want to:</Text>
        <RadioButton.Group
          onValueChange={(value) => setFormData({...formData, role: value as UserRole})}
          value={formData.role}>
          <View style={styles.radioOption}>
            <RadioButton value="shopper" />
            <Text style={styles.radioLabel}>Shop for products</Text>
          </View>
          <View style={styles.radioOption}>
            <RadioButton value="merchant" />
            <Text style={styles.radioLabel}>Sell products</Text>
          </View>
          <View style={styles.radioOption}>
            <RadioButton value="courier" />
            <Text style={styles.radioLabel}>Deliver orders</Text>
          </View>
        </RadioButton.Group>

        <Button
          mode="contained"
          onPress={handleRegister}
          style={styles.button}>
          Create Account
        </Button>

        <Button
          mode="text"
          onPress={() => navigation.navigate('Login')}>
          Already have an account? Sign In
        </Button>
      </View>
    </Surface>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    backgroundColor: theme.colors.background,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.primary,
    textAlign: 'center',
    marginBottom: spacing.xl,
    marginTop: spacing.xxl,
  },
  form: {
    flex: 1,
  },
  input: {
    marginBottom: spacing.md,
  },
  roleTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  radioLabel: {
    marginLeft: spacing.sm,
    fontSize: 16,
    color: theme.colors.text,
  },
  button: {
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
});

export default RegisterScreen;