import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TextInput as RNTextInput,
} from 'react-native';
import {
  Text,
  TextInput,
  Button,
  Card,
  Title,
  Paragraph,
  ActivityIndicator,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { useNavigation, useRoute } from '@react-navigation/native';

const VerifyOTPScreen: React.FC = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  const { verifyOTP, resendOTP } = useAuth();
  const navigation = useNavigation();
  const route = useRoute();

  const tempToken = route.params?.tempToken;
  const inputRefs = useRef<RNTextInput[]>([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(timer - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleOtpChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOTP = async () => {
    const otpCode = otp.join('');
    
    if (otpCode.length !== 6) {
      Alert.alert('Error', 'Please enter the complete 6-digit OTP');
      return;
    }

    if (!tempToken) {
      Alert.alert('Error', 'Invalid verification session');
      return;
    }

    setIsLoading(true);
    try {
      const success = await verifyOTP(tempToken, otpCode);
      if (success) {
        // Navigation will be handled by the auth context
      }
    } catch (error) {
      console.error('OTP verification error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (!tempToken) {
      Alert.alert('Error', 'Invalid verification session');
      return;
    }

    setIsResending(true);
    try {
      const success = await resendOTP(tempToken);
      if (success) {
        setTimer(60);
        setCanResend(false);
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      }
    } catch (error) {
      console.error('Resend OTP error:', error);
    } finally {
      setIsResending(false);
    }
  };

  const handleBackToLogin = () => {
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Title style={styles.title}>Verify OTP</Title>
            <Paragraph style={styles.subtitle}>
              Enter the 6-digit code sent to your email address.
            </Paragraph>
          </View>

          <Card style={styles.card}>
            <Card.Content style={styles.cardContent}>
              <View style={styles.otpContainer}>
                {otp.map((digit, index) => (
                  <TextInput
                    key={index}
                    ref={(ref) => {
                      if (ref) inputRefs.current[index] = ref;
                    }}
                    value={digit}
                    onChangeText={(value) => handleOtpChange(value, index)}
                    onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                    mode="outlined"
                    keyboardType="numeric"
                    maxLength={1}
                    style={styles.otpInput}
                    textAlign="center"
                    selectTextOnFocus
                  />
                ))}
              </View>

              <Button
                mode="contained"
                onPress={handleVerifyOTP}
                style={styles.verifyButton}
                contentStyle={styles.verifyButtonContent}
                disabled={isLoading || otp.join('').length !== 6}
              >
                {isLoading ? (
                  <ActivityIndicator color="#fff" size="small" />
                ) : (
                  'Verify OTP'
                )}
              </Button>

              <View style={styles.resendContainer}>
                <Text style={styles.resendText}>
                  Didn't receive the code?{' '}
                </Text>
                {canResend ? (
                  <Button
                    mode="text"
                    onPress={handleResendOTP}
                    disabled={isResending}
                    labelStyle={styles.resendButtonText}
                  >
                    {isResending ? 'Sending...' : 'Resend'}
                  </Button>
                ) : (
                  <Text style={styles.timerText}>
                    Resend in {timer}s
                  </Text>
                )}
              </View>

              <Button
                mode="text"
                onPress={handleBackToLogin}
                style={styles.backButton}
                labelStyle={styles.backButtonText}
              >
                Back to Login
              </Button>
            </Card.Content>
          </Card>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  card: {
    elevation: 4,
    borderRadius: 12,
  },
  cardContent: {
    padding: 24,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  otpInput: {
    width: 45,
    height: 50,
    fontSize: 20,
    fontWeight: 'bold',
  },
  verifyButton: {
    marginBottom: 16,
    borderRadius: 8,
  },
  verifyButtonContent: {
    paddingVertical: 8,
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  resendText: {
    color: '#666',
  },
  resendButtonText: {
    color: '#1976d2',
  },
  timerText: {
    color: '#999',
    fontSize: 14,
  },
  backButton: {
    alignSelf: 'center',
  },
  backButtonText: {
    color: '#1976d2',
  },
});

export default VerifyOTPScreen;
