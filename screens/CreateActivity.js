/* eslint-disable react-native/no-inline-styles */
import {
  Text,
  SafeAreaView,
  Platform,
  ScrollView,
  View,
  Pressable,
  TextInput,
  Alert,
} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {useNavigation, useRoute} from '@react-navigation/native';
import {BottomModal, ModalContent, SlideAnimation} from 'react-native-modals';
import moment from 'moment';
import {AuthContext} from '../AuthContex';
import axios from 'axios';
const CreateActivity = () => {
  const navigation = useNavigation();
  const [sport, setSport] = useState('');
  const [area, setArea] = useState('');
  const [date, setDate] = useState('');
  const [timeInterval, setTimeInterval] = useState('');
  const [setselected, setSetselected] = useState(['Public']);
  const [noOfPlayers, setNoOfPlayers] = useState(0);
  const [taggedVenue, setTaggedVenue] = useState(null);
  const {userId} = useContext(AuthContext);
  const route = useRoute();

  // from time screen
  useEffect(() => {
    if (route?.params?.timeInterval) {
      setTimeInterval(route?.params?.timeInterval);
    }
  }, [route.params]);

  useEffect(() => {
    if (route?.params?.taggedVenue) {
      setTaggedVenue(route?.params?.taggedVenue);
    }
  }, [route?.params]);

  const [modalVisible, setModalVisible] = useState(false);

  const generateDates = () => {
    const dates = [];
    for (let i = 0; i < 10; i++) {
      const date = moment().add(i, 'days');
      let displayDate;
      if (i === 0) {
        displayDate = 'Today';
      } else if (i === 1) {
        displayDate = 'Tomorrow';
      } else if (i === 2) {
        displayDate = 'Day After';
      } else {
        displayDate = date.format('Do MMMM');
      }

      dates.push({
        id: i.toString(),
        displayDate,
        dayOfWeek: date.format('ddd'),
        actualDate: date.format('Do MMMM'),
      });
    }
    return dates;
  };
  const dates = generateDates();

  const selectDate = date => {
    setModalVisible(false);
    setDate(date);
  };

  const createGame = async () => {
    try {
      const admin = userId;
      const time = timeInterval;

      const gameDate = {
        sport,
        area: taggedVenue,
        date,
        time,
        admin,
        totalPlayers: noOfPlayers,
      };

      const response = await axios.post(
        'http://192.168.0.102:8000/creategame',
        gameDate,
      );
      if (response.status === 200) {
        Alert.alert('Success!', 'Game Created Successfully', [
          {
            text: 'Cancel',
            onPress: () => console.log('Cancel Pressed'),
            style: 'cancel',
          },
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]);
        setSport('');
        setArea('');
        setDate('');
        setTimeInterval('');
        setNoOfPlayers('');
      }
    } catch (error) {
      console.log('Error', error);
    }
  };

  return (
    <>
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: 'white',
          paddingTop: Platform.OS === 'android' ? 35 : 0,
        }}>
        <ScrollView>
          <Pressable
            onPress={() => navigation.goBack()}
            style={{marginHorizontal: 10, marginVertical: 5}}>
            <Ionicons name="arrow-back" size={24} color="black" />
          </Pressable>

          <View style={{padding: 10}}>
            <Text style={{fontSize: 25, fontWeight: 'bold', color: 'black'}}>
              Create Activity
            </Text>

            <Pressable
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 20,
                marginTop: 15,
                marginVertical: 15,
              }}>
              <MaterialCommunityIcons name="whistle" size={24} color="gray" />
              <View style={{flex: 1}}>
                <Text style={{fontSize: 17, fontWeight: '500', color: 'black'}}>
                  Sport
                </Text>
                <TextInput
                  value={sport}
                  onChangeText={setSport}
                  style={{marginTop: 7, fontSize: 15}}
                  placeholderTextColor="gray"
                  placeholder="Eg Badminton / Football / Cricket"
                />
              </View>
              <AntDesign name="arrowright" size={24} color="gray" />
            </Pressable>
            <Text style={{borderColor: '#E0E0E0', borderWidth: 1, height: 1}} />
            <Pressable
              onPress={() => {
                navigation.navigate('TagVenue');
                setTaggedVenue('');
              }}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 20,
                marginTop: 15,
                marginVertical: 15,
              }}>
              <Entypo name="location" size={24} color="gray" />
              <View style={{flex: 1}}>
                <Text style={{fontSize: 17, fontWeight: '500', color: 'black'}}>
                  Area
                </Text>
                <TextInput
                  value={area ? area : taggedVenue}
                  onChangeText={setArea}
                  style={{marginTop: 7, fontSize: 15}}
                  placeholderTextColor="gray"
                  placeholder="Locality or venue name"
                />
              </View>
              <AntDesign name="arrowright" size={24} color="gray" />
            </Pressable>
            <Text style={{borderColor: '#E0E0E0', borderWidth: 1, height: 1}} />
            <Pressable
              onPress={() => setModalVisible(!modalVisible)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 20,
                marginTop: 15,
                marginVertical: 15,
              }}>
              <Entypo name="location" size={24} color="gray" />
              <View style={{flex: 1}}>
                <Text style={{fontSize: 17, fontWeight: '500', color: 'black'}}>
                  Date
                </Text>
                <TextInput
                  editable={false}
                  style={{marginTop: 0, fontSize: 15}}
                  placeholderTextColor={date ? 'black' : 'gray'}
                  placeholder={date ? date : 'Pick a Day'}
                />
              </View>
              <AntDesign name="arrowright" size={24} color="gray" />
            </Pressable>
            <Text style={{borderColor: '#E0E0E0', borderWidth: 1, height: 1}} />
            <Pressable
              onPress={() => navigation.navigate('Time')}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 20,
                marginTop: 15,
                marginVertical: 15,
              }}>
              <AntDesign name="clockcircleo" size={24} color="gray" />
              <View style={{flex: 1}}>
                <Text style={{fontSize: 17, fontWeight: '500', color: 'black'}}>
                  Time
                </Text>
                <TextInput
                  style={{marginTop: 0, fontSize: 15}}
                  placeholderTextColor={timeInterval ? 'black' : 'gray'}
                  placeholder={timeInterval ? timeInterval : 'Pick Exact Time'}
                />
              </View>
              <AntDesign name="arrowright" size={24} color="gray" />
            </Pressable>
            <Text style={{borderColor: '#E0E0E0', borderWidth: 1, height: 1}} />
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 20,
                marginTop: 7,
                marginVertical: 10,
              }}>
              <Feather name="activity" size={24} color="gray" />
              <View style={{marginTop: 10}}>
                <Text
                  style={{
                    marginBottom: 10,
                    fontSize: 15,
                    fontWeight: '500',
                    color: 'black',
                  }}>
                  Activity Access
                </Text>
                <Pressable style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Pressable
                    onPress={() => setSetselected('Public')}
                    style={
                      setselected.includes('Public')
                        ? {
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 8,
                            backgroundColor: '#07bc0c',
                            width: 140,
                            justifyContent: 'center',
                            borderRadius: 3,
                            padding: 10,
                          }
                        : {
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 8,
                            backgroundColor: 'white',
                            width: 140,
                            justifyContent: 'center',
                            borderRadius: 3,
                            padding: 10,
                          }
                    }>
                    <Ionicons
                      name="earth"
                      size={24}
                      color={setselected.includes('Public') ? 'white' : 'black'}
                    />
                    <Text
                      style={
                        setselected.includes('Public')
                          ? {color: 'white', fontWeight: 'bold', fontSize: 15}
                          : {color: 'black', fontWeight: 'bold', fontSize: 15}
                      }>
                      Public
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => setSetselected('Invite Only')}
                    style={
                      setselected.includes('Invite Only')
                        ? {
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 8,
                            backgroundColor: '#07bc0c',
                            width: 140,
                            justifyContent: 'center',
                            borderRadius: 3,
                            padding: 10,
                          }
                        : {
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 8,
                            backgroundColor: 'white',
                            width: 140,
                            justifyContent: 'center',
                            borderRadius: 3,
                            padding: 10,
                          }
                    }>
                    <AntDesign
                      name="lock1"
                      size={24}
                      color={
                        setselected.includes('Invite Only') ? 'white' : 'black'
                      }
                    />
                    <Text
                      style={
                        setselected.includes('Invite Only')
                          ? {color: 'white', fontWeight: 'bold', fontSize: 15}
                          : {color: 'black', fontWeight: 'bold', fontSize: 15}
                      }>
                      Invite Only
                    </Text>
                  </Pressable>
                </Pressable>
              </View>
            </View>
            <Text
              style={{
                borderColor: '#E0E0E0',
                borderWidth: 1,
                height: 1,
                marginTop: 7,
              }}
            />
            <Text style={{marginTop: 20, fontSize: 16}}>Total Player</Text>
            <View
              style={{
                padding: 10,
                backgroundColor: '#F0F0F0',
                marginTop: 10,
                borderRadius: 6,
              }}>
              <View style={{marginVertical: 5}}>
                <View>
                  <TextInput
                    value={noOfPlayers}
                    onChangeText={setNoOfPlayers}
                    style={{
                      padding: 10,
                      backgroundColor: 'white',
                      borderColor: '#D0D0D0',
                      borderWidth: 1,
                      borderRadius: 4,
                    }}
                    placeholder="Total Players (including you)"
                  />
                </View>
              </View>
            </View>
            <Text
              style={{
                borderColor: '#E0E0E0',
                borderWidth: 1,
                height: 1,
                marginTop: 15,
              }}
            />

            <Text style={{fontSize: 16, marginTop: 20, color: 'black'}}>
              Add Instructions
            </Text>
            <View
              style={{
                padding: 10,
                backgroundColor: '#F0F0F0',
                marginTop: 10,
                borderRadius: 6,
              }}>
              <View
                style={{
                  marginVertical: 5,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                }}>
                <Ionicons name="bag-check" size={24} color="red" />
                <Text
                  style={{
                    flex: 1,
                    fontSize: 15,
                    fontWeight: '500',
                    color: 'black',
                  }}>
                  Bring your own equipment
                </Text>
                <FontAwesome name="check-square" size={24} color="green" />
              </View>
              <View
                style={{
                  marginVertical: 5,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                }}>
                <MaterialCommunityIcons
                  name="directions-fork"
                  size={24}
                  color="#FEBE10"
                />
                <Text
                  style={{
                    flex: 1,
                    fontSize: 15,
                    fontWeight: '500',
                    color: 'black',
                  }}>
                  Cost Shared
                </Text>
                <FontAwesome name="check-square" size={24} color="green" />
              </View>
              <View
                style={{
                  marginVertical: 5,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                }}>
                <FontAwesome5 name="syringe" size={24} color="green" />
                <Text
                  style={{
                    flex: 1,
                    fontSize: 15,
                    fontWeight: '500',
                    color: 'black',
                  }}>
                  Covid Vaccinated players preferred
                </Text>
                <FontAwesome name="check-square" size={24} color="green" />
              </View>
              <TextInput
                style={{
                  padding: 10,
                  backgroundColor: 'white',
                  borderBlockColor: '#D0D0D0',
                  borderWidth: 1,
                  marginVertical: 8,
                  borderRadius: 6,
                }}
                placeholder="Add Additional Instruction"
                placeholderTextColor="gray"
              />
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
                marginTop: 15,
                marginVertical: 10,
              }}>
              <AntDesign name="setting" size={24} color="black" />
              <View style={{flex: 1}}>
                <Text style={{color: 'black', fontSize: 15, fontWeight: '500'}}>
                  Advance Settings
                </Text>
              </View>
              <AntDesign name="arrowright" size={24} color="gray" />
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>

      <Pressable
        onPress={createGame}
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
          Create Activity
        </Text>
      </Pressable>
      <BottomModal
        // on={() => setModalVisible(!modalVisible)}
        swipeDirection={['up', 'down']}
        swipeThreshold={200}
        modalAnimation={
          new SlideAnimation({
            slideFrom: 'bottom',
          })
        }
        onHardwareBackPress={() => setModalVisible(!modalVisible)}
        visible={modalVisible}
        onTouchOutside={() => setModalVisible(!modalVisible)}>
        <ModalContent
          style={{width: '100%', height: 400, backgroundColor: 'white'}}>
          <View>
            <Text>Choose Date/Time to host</Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 15,
                flexWrap: 'wrap',
                marginVertical: 20,
              }}>
              {dates?.map((item, index) => (
                <Pressable
                  onPress={() => selectDate(item?.actualDate)}
                  key={index}
                  style={{
                    padding: 10,
                    borderRadius: 10,
                    borderColor: '#E0E0E0',
                    borderWidth: 1,
                    width: '30%',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Text style={{color: 'black'}}>{item?.displayDate}</Text>
                  <Text style={{marginTop: 7}}>{item?.dayOfWeek}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </ModalContent>
      </BottomModal>
    </>
  );
};

export default CreateActivity;
