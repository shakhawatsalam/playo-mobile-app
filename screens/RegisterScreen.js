/* eslint-disable react-native/no-inline-styles */
import {Text, View, SafeAreaView, TextInput, Pressable} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';

import {
  getRegistrationProgress,
  saveRegistrationProgress,
} from '../registrationUtils';

const RegisterScreen = () => {
  const [email, setEmail] = useState('');
  const navigation = useNavigation();
  useEffect(() => {
    getRegistrationProgress('Register').then(progressData => {
      if (progressData) {
        setEmail(progressData.email || '');
      }
    });
  }, []);
  const next = () => {
    if (email.trim() !== '') {
      saveRegistrationProgress('Register', {email});
    }
    navigation.navigate('Password');
  };
  return (
    <SafeAreaView>
      <View style={{padding: 13}}>
        <Text style={{fontSize: 16, fontWeight: '500', color: 'black'}}>
          You're Almost There
        </Text>
        <View style={{flexDirection: 'column', gap: 16, marginVertical: 40}}>
          <Text>Enter Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            style={{
              padding: 15,
              borderColor: '#D0D0D0',
              borderWidth: 1,
              borderRadius: 10,
            }}
            // placeholder="email"
          />
          <Pressable
            // onPress={() => navigation.navigate('Password')}
            onPress={next}
            style={{
              padding: 15,
              backgroundColor: email?.length > 4 ? '#2dcf30' : '#E0E0E0',
              borderRadius: 8,
            }}>
            <Text style={{textAlign: 'center'}}>Next</Text>
          </Pressable>
        </View>
        <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <Text
            style={{
              color: 'black',
              textAlign: 'center',
              fontWeight: '500',
              fontSize: 15,
            }}>
            I agree to receive updates over Whatsapp
          </Text>
          <Text style={{fontSize: 15, textAlign: 'center', marginTop: 20}}>
            By Singing Up, you agree to the terms of services and privacy and
            privicy policy
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default RegisterScreen;
