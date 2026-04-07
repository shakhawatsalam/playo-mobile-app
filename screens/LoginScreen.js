/* eslint-disable react-native/no-inline-styles */
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  Text,
  TextInput,
  View,
} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AuthContext} from '../AuthContex';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation();
  const {token, userId, setUserId, setToken} = useContext(AuthContext);
  useEffect(() => {
    if (token) {
      navigation.replace('MainStack', {screen: 'Main'});
    }
  }, [navigation, token]);
  const handleLogin = async () => {
    const user = {
      email: email,
      password: password,
    };

    axios.post('http://192.168.0.102:8000/login', user).then(response => {
      const token = response.data.token;
      AsyncStorage.setItem('token', token);
      setToken(token);
    });
  };
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: 'white',
        // paddingTop: Platform.OS === 'android' ? 35 : 0,
      }}>
      <View style={{padding: 10, alignItems: 'center'}}>
        <KeyboardAvoidingView>
          <View
            style={{
              marginTop: 70,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Text style={{fontSize: 20, fontWeight: '500', color: 'black'}}>
              Log in to your account
            </Text>
          </View>

          <View style={{marginTop: 50}}>
            <View>
              <Text style={{color: 'gray', fontSize: 17, fontWeight: '600'}}>
                Email
              </Text>
              <View>
                <TextInput
                  placeholderTextColor="#BEBEBE"
                  placeholder="Enter your mail"
                  style={{
                    width: 340,
                    marginTop: 15,
                    borderBottomColor: '#BEBEBE',
                    borderBottomWidth: 1,
                    paddingBottom: 10,
                    fontFamily: 'GeezaPro-Bold',
                    fontSize: email ? 15 : 15,
                  }}
                  value={email}
                  onChangeText={setEmail}
                />
              </View>
              <Text
                style={{
                  color: 'gray',
                  fontSize: 17,
                  fontWeight: '600',
                  marginTop: 25,
                }}>
                Password
              </Text>
              <View>
                <TextInput
                  placeholderTextColor="#BEBEBE"
                  placeholder="Enter your password"
                  style={{
                    width: 340,
                    marginTop: 15,
                    borderBottomColor: '#BEBEBE',
                    borderBottomWidth: 1,
                    paddingBottom: 10,
                    fontFamily: 'GeezaPro-Bold',
                    fontSize: password ? 15 : 15,
                  }}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={true}
                />
              </View>
            </View>
            <Pressable
              onPress={handleLogin}
              style={{
                width: 200,
                backgroundColor: 'green',
                padding: 15,
                marginTop: 50,
                marginLeft: 'auto',
                marginRight: 'auto',
                borderRadius: 6,
              }}>
              <Text
                style={{
                  color: 'white',
                  fontSize: 15,
                  fontWeight: 'bold',
                  textAlign: 'center',
                }}>
                Login
              </Text>
            </Pressable>
            <Pressable onPress={() => navigation.navigate('Register')}>
              <Text
                style={{
                  textAlign: 'center',
                  color: 'gray',
                  fontSize: 16,
                  margin: 12,
                }}>
                Don't have an account?{' '}
                <Text style={{color: 'green', fontWeight: 'bold'}}>
                  Sign Up
                </Text>
              </Text>
            </Pressable>
          </View>
          <View
            style={{
              marginTop: 50,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Image
              style={{width: 110, height: 60, resizeMode: 'contain'}}
              source={{
                uri: 'https://playo-website.gumlet.io/playo-website-v2/logos-icons/new-logo-playo.png?q=50',
              }}
            />
          </View>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;
