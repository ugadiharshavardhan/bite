import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { authHelper } from '@/lib/auth';

import Constants from 'expo-constants';

interface SignupScreenProps {
  onNavigateToLogin: () => void;
}

export default function SignupScreen({ onNavigateToLogin }: SignupScreenProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSendOtp = async () => {
    if (!email || !username || !phoneNumber) {
      setError('Please fill in all fields (Email, User Name, and Phone).');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    // 1. Generate 6 digit random number
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);

    try {
      // Get the correct local IP for the backend server
      const hostUri = Constants.expoConfig?.hostUri;
      const hostname = hostUri ? hostUri.split(':')[0] : (Platform.OS === 'android' ? '10.0.2.2' : 'localhost');
      const baseUrl = `http://${hostname}:3000`;
      
      const response = await fetch(`${baseUrl}/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: code }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send OTP email');
      }

      setSuccess('OTP sent! Please check your email.');
      setStep(2);
    } catch (err: any) {
      setError(err.message || 'Network error while sending OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = () => {
    if (!otp || otp.length !== 6) {
      setError('Please enter a valid 6-digit code.');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    // 2. Verify against the locally generated OTP
    if (otp !== generatedOtp) {
      setError('Invalid OTP code. Please try again.');
      setLoading(false);
      return;
    }

    setSuccess('OTP Verified! Please create a password.');
    setStep(3);
    setLoading(false);
  };

  const handleCreatePassword = async () => {
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    // 3. Create the actual account using our custom backend (direct database insert)
    try {
      const hostUri = Constants.expoConfig?.hostUri;
      const hostname = hostUri ? hostUri.split(':')[0] : (Platform.OS === 'android' ? '10.0.2.2' : 'localhost');
      const baseUrl = `http://${hostname}:3000`;
      
      const response = await fetch(`${baseUrl}/custom-signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, username, phone_number: phoneNumber }),
      });

      const signUpData = await response.json();

      if (!response.ok) {
        throw new Error(signUpData.error || 'Failed to create account');
      }
      
      setSuccess('Account created! Logging you in...');
      
      // 4. Automatically log them in by setting custom session
      await authHelper.setSession(signUpData.user);
    } catch (err: any) {
      setError(err.message || 'Network error while creating account');
      setLoading(false);
      return;
    }

    setLoading(false);
  };

  const handleGoogleSignIn = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
    });
    if (error) {
      setError(error.message);
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Header Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000' }}
          style={styles.headerImage}
          resizeMode="cover"
        />
        {/* Orange Overlay for styling */}
        <View style={styles.imageOverlay} />
      </View>

      {/* Bottom White Card */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}>
        <View style={styles.bottomCard}>
          <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
            
            <Text style={styles.title}>
              {step === 1 && 'Enter your email to get OTP'}
              {step === 2 && 'Enter the 6-digit OTP'}
              {step === 3 && 'Create your password'}
            </Text>

            {step === 1 && (
              <View style={styles.inputSection}>
                <Text style={styles.label}>User Name</Text>
                <TextInput
                  style={[styles.textInputFull, { marginBottom: 15 }]}
                  placeholder="Enter User Name"
                  placeholderTextColor="#999"
                  value={username}
                  onChangeText={setUsername}
                />

                <Text style={styles.label}>Phone Number</Text>
                <TextInput
                  style={[styles.textInputFull, { marginBottom: 15 }]}
                  placeholder="Enter Phone Number"
                  placeholderTextColor="#999"
                  keyboardType="phone-pad"
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                />

                <Text style={styles.label}>Email Address</Text>
                <View style={styles.inputContainerRow}>
                  {/* Indian Flag Dropdown Placeholder as requested */}
                  <TouchableOpacity style={styles.countryCodeSelector}>
                    <Text style={styles.flagEmoji}>🇮🇳</Text>
                    <Text style={styles.dropdownIcon}>v</Text>
                  </TouchableOpacity>
                  
                  <TextInput
                    style={styles.textInputFull}
                    placeholder="name@example.com"
                    placeholderTextColor="#999"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    value={email}
                    onChangeText={setEmail}
                  />
                </View>
              </View>
            )}

            {step === 2 && (
              <View style={styles.inputSection}>
                <Text style={styles.label}>OTP Code</Text>
                <TextInput
                  style={[styles.textInputFull, { textAlign: 'center', letterSpacing: 8, fontSize: 24 }]}
                  placeholder="000000"
                  placeholderTextColor="#999"
                  keyboardType="number-pad"
                  maxLength={6}
                  value={otp}
                  onChangeText={setOtp}
                />
              </View>
            )}

            {step === 3 && (
              <View style={styles.inputSection}>
                <Text style={styles.label}>Secure Password</Text>
                <TextInput
                  style={styles.textInputFull}
                  placeholder="Enter Password"
                  placeholderTextColor="#999"
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                />
              </View>
            )}

            {error ? <Text style={styles.errorText}>{error}</Text> : null}
            {success ? <Text style={styles.successText}>{success}</Text> : null}

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={step === 1 ? handleSendOtp : step === 2 ? handleVerifyOtp : handleCreatePassword}
              disabled={loading}>
              {loading ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={styles.primaryButtonText}>
                  {step === 1 ? 'Send OTP' : step === 2 ? 'Verify OTP' : 'Create Account'}
                </Text>
              )}
            </TouchableOpacity>

            {step === 1 && (
              <>
                <View style={styles.dividerContainer}>
                  <View style={styles.dividerLine} />
                  <Text style={styles.dividerText}>OR</Text>
                  <View style={styles.dividerLine} />
                </View>

                <TouchableOpacity style={styles.googleButton} onPress={handleGoogleSignIn}>
                  <Text style={styles.googleIcon}>G</Text>
                  <Text style={styles.googleButtonText}>Continue with Google</Text>
                </TouchableOpacity>
              </>
            )}

            {step === 2 && (
              <TouchableOpacity style={styles.backButton} onPress={() => setStep(1)}>
                <Text style={styles.backButtonText}>← Go Back to Email</Text>
              </TouchableOpacity>
            )}

            {step === 3 && (
              <TouchableOpacity style={styles.backButton} onPress={() => setStep(2)}>
                <Text style={styles.backButtonText}>← Go Back to OTP</Text>
              </TouchableOpacity>
            )}

            <View style={styles.footer}>
              {step === 1 && (
                <Text style={styles.footerText}>
                  By continuing, you agree to our{'\n'}
                  <Text style={{ fontWeight: 'bold' }}>Terms of service</Text> and{' '}
                  <Text style={{ fontWeight: 'bold' }}>Privacy Policy</Text>
                </Text>
              )}
              
              <TouchableOpacity style={{ marginTop: step === 1 ? 20 : 10 }} onPress={onNavigateToLogin}>
                 <Text style={styles.backButtonText}>Already have an account? Log In</Text>
              </TouchableOpacity>
            </View>

          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  imageContainer: {
    height: '40%',
    width: '100%',
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(255, 138, 0, 0.4)',
  },
  keyboardAvoid: {
    flex: 1,
    marginTop: -30,
  },
  bottomCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
    lineHeight: 32,
  },
  inputSection: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  inputContainerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  countryCodeSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderRadius: 8,
    gap: 8,
  },
  flagEmoji: {
    fontSize: 18,
  },
  dropdownIcon: {
    fontSize: 12,
    color: '#666',
  },
  textInputFull: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 8,
    fontSize: 16,
    color: '#333',
  },
  errorText: {
    color: '#ff4d4f',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 10,
    textAlign: 'center',
  },
  successText: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 10,
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: '#FF8A00',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#FF8A00',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  dividerText: {
    paddingHorizontal: 16,
    color: '#999',
    fontSize: 14,
    fontWeight: '600',
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F5',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 12,
  },
  googleIcon: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4285F4',
  },
  googleButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
  },
  footer: {
    marginTop: 30,
    alignItems: 'center',
  },
  footerText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 12,
    lineHeight: 18,
  },
  backButton: {
    alignItems: 'center',
    marginTop: 20,
  },
  backButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FF8A00',
  },
});
