/* eslint-disable react-native/no-inline-styles */
import {Text, View, SafeAreaView, TextInput, Pressable} from 'react-native';
import React, {useEffect, useState} from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {
  getRegistrationProgress,
  saveRegistrationProgress,
} from '../registrationUtils';
const NameScreen = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const navigation = useNavigation();

  useEffect(() => {
    getRegistrationProgress('Name').then(progressData => {
      if (progressData) {
        setFirstName(progressData.firstName || '');
        setLastName(progressData.lastName || '');
      }
    });
  }, []);
  const saveName = () => {
    if (firstName.trim() !== '') {
      saveRegistrationProgress('Name', {firstName, lastName});
    }
    navigation.navigate('Image');
  };
  return (
    <>
      <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
        <View style={{marginHorizontal: 10, marginVertical: 5}}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </View>

        <View style={{marginHorizontal: 10, marginVertical: 15}}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: 'bold',
              color: 'black',
            }}>
            Complete your Profile
          </Text>
          <Text style={{marginTop: 10}}>
            What would you like your mates to call you ? 💖
          </Text>
        </View>
        <View
          style={{
            backgroundColor: 'white',
            marginHorizontal: 10,
            marginVertical: 25,
            gap: 20,
            flexDirection: 'column',
          }}>
          <View>
            <Text style={{fontSize: 16}}>First Name *</Text>
            <TextInput
              value={firstName}
              onChangeText={setFirstName}
              style={{
                padding: 10,
                borderBlockColor: '#D0D0D0',
                borderWidth: 1,
                borderRadius: 10,
                marginTop: 10,
              }}
            />
          </View>
          <View>
            <Text style={{fontSize: 16}}>Last Name</Text>
            <TextInput
              value={lastName}
              onChangeText={setLastName}
              style={{
                padding: 10,
                borderBlockColor: '#D0D0D0',
                borderWidth: 1,
                borderRadius: 10,
                marginTop: 10,
              }}
            />
          </View>
        </View>
      </SafeAreaView>
      <Pressable
        onPress={saveName}
        style={{
          backgroundColor: '#07bc0c',
          marginTop: 'auto',
          marginBottom: 30,
          padding: 12,
          marginHorizontal: 10,
          borderRadius: 4,
        }}>
        <Text
          style={{
            textAlign: 'center',
            color: 'white',
            fontSize: 15,
            fontWeight: '500',
          }}>
          Next
        </Text>
      </Pressable>
    </>
  );
};

export default NameScreen;
