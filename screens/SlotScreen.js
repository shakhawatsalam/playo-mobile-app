/* eslint-disable curly */
/* eslint-disable react-native/no-inline-styles */
import {View, Text, SafeAreaView, ScrollView, Pressable} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Calander from '../components/Calendar';
import Calendar from '../components/Calendar';
import moment from 'moment';
const SlotScreen = () => {
  const today = moment().format('YYYY-MM-DD');
  const navigation = useNavigation();
  const route = useRoute();
  const [selectedSport, setSelectedSport] = useState(
    route?.params?.sports[0]?.name,
  );
  const [selectedDate, setSelectedDate] = useState(today);
  const [bookingStatus, setBookingStatus] = useState(false);
  const [selectedTime, setSelectedTime] = useState([]);
  const [selectedCourt, setSelectedCourt] = useState([]);
  const [duration, setDuration] = useState(60);

  const calculatedEndTime = (startTime, duration) => {
    if (typeof startTime !== 'string') {
      console.log('Invalid StartTime', startTime);
      return;
    }
    console.log('Start time', startTime);
    const match = startTime.match(/(\d+:\d+)([APMapm]+)/);
    if (!match) {
      console.error('Invalid startTime format:', startTime);
      return;
    }
    const time = match[1];
    const modifier = match[2].toUpperCase();

    let [hours, minutes] = time.split(':');
    hours = parseInt(hours, 10);
    minutes = parseInt(minutes, 10);

    if (modifier === 'PM' && hours < 12) hours += 12;
    if (modifier === 'AM' && hours === 12) hours = 12;

    const totalMinutes = hours * 60 + minutes + duration;
    let endHours = Math.floor(totalMinutes / 60);
    let endMinuts = totalMinutes % 60;

    let endModifier = endHours >= 12 ? 'PM' : 'AM';
    if (endHours >= 24) {
      endHours -= 24;
      endHours = 'AM';
    }
    if (endHours >= 12) {
      endModifier = 'PM';
      if (endHours > 12) endHours -= 12;
    }
    if (endHours === 0) {
      endHours = 12;
      endModifier = 'AM';
    }
    const formattedEndHours = endHours.toString().padStart(2, '0');
    const formattedEndMinuts = endMinuts.toString().padStart(2, '0');
    return `${formattedEndHours}:${formattedEndMinuts}`;
  };
  const [checkedTimes, setCheckedTimes] = useState([]);
  const [times, setTimes] = useState([]);
  const generateTimes = () => {
    const start = moment(selectedDate).startOf('day').add(6, 'hours');
    const end = moment(selectedDate).endOf('day');

    const interval = 60;
    const result = [];
    let current = moment(start);
    while (current <= end) {
      result.push(current.format('h:mma'));
      current.add(interval, 'minutes');
    }
    setTimes(result);
  };
  useEffect(() => {
    generateTimes();
  }, []);

  useEffect(() => {
    const checkTime = () => {
      const currentDateTime = moment();
      const selectedDateStart = moment(selectedDate).startOf('day');

      const timess = times?.map(item => {
        const dateTime = moment(selectedDateStart).set({
          hour: moment(item, 'h:mma').get('hour'),
          minute: moment(item, 'h:mma').get('minute'),
        });
        const status = currentDateTime.isBefore(dateTime);
        return {time: item, status};
      });
      setCheckedTimes(timess);
    };
    checkTime();
  }, []);

  const isSlotBooked = () => {};
  const courts = route?.params?.sports.filter(
    item => item.name === selectedSport,
  );
  const price = route.params.sports
    .filter(item => item?.name == selectedSport)
    .map(item => item.price);
  const time = route?.params?.slot;
  return (
    <>
      <SafeAreaView style={{flex: 1}}>
        <ScrollView>
          <View
            style={{
              padding: 10,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
            }}>
            <Ionicons name="arrow-back" size={24} color="black" />
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={{
                fontSize: 15,
                fontWeight: '500',
                color: 'black',
                width: '80%',
              }}>
              {route?.params?.place}
            </Text>
          </View>
          <ScrollView
            contentContainerStyle={{marginLeft: 'auto'}}
            showsHorizontalScrollIndicator={false}
            horizontal>
            {route?.params?.sports?.map((item, index) => (
              <View key={index + 1}>
                {selectedSport?.includes(item.name) ? (
                  <Pressable
                    style={{
                      borderColor: 'green',
                      margin: 10,
                      padding: 20,
                      width: 80,
                      height: 80,
                      borderWidth: 2,
                      borderRadius: 2,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <MaterialCommunityIcons
                      style={{textAlign: 'center'}}
                      name={item.icon}
                      size={24}
                      color="gray"
                    />
                    <Text
                      style={{
                        // color: 'black',
                        fontSize: 10,
                        fontWeight: 'bold',
                        width: 80,
                        marginTop: 10,
                        textTransform: 'uppercase',
                        textAlign: 'center',
                        letterSpacing: 1,
                      }}
                      numberOfLines={1}
                      ellipsizeMode="tail">
                      {item.name}
                    </Text>
                  </Pressable>
                ) : (
                  <Pressable
                    onPress={() => {
                      setSelectedSport(item?.name);
                      setSelectedCourt([]);
                    }}
                    style={{
                      borderColor: '#686868',
                      margin: 10,
                      padding: 20,
                      width: 80,
                      height: 80,
                      borderWidth: 2,
                      borderRadius: 2,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <MaterialCommunityIcons
                      style={{textAlign: 'center'}}
                      name={item.icon}
                      size={24}
                      color="gray"
                    />
                    <Text
                      style={{
                        // color: 'black',
                        fontSize: 10,
                        fontWeight: 'bold',
                        width: 80,
                        marginTop: 10,
                        textTransform: 'uppercase',
                        textAlign: 'center',
                        letterSpacing: 1,
                      }}>
                      {item.name}
                    </Text>
                  </Pressable>
                )}
              </View>
            ))}
          </ScrollView>
          {selectedSport && (
            <ScrollView>
              <Calendar
                selectedSport={selectedSport}
                onSelectDate={setSelectedDate}
                setSelectedTime={setSelectedTime}
                selected={selectedDate}
              />
            </ScrollView>
          )}
          <Pressable
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 20,
              width: '100%',
              margin: 10,
            }}>
            <Pressable
              style={{
                borderColor: '#E0E0E0',
                borderWidth: 1,
                paddingVertical: 15,
                paddingHorizontal: 60,
              }}>
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: '400',
                  textAlign: 'center',
                  color: 'black',
                }}>
                TIME
              </Text>
              <Text
                style={{
                  color: 'black',
                  fontSize: 16,
                  fontWeight: '400',
                  textAlign: 'center',
                  marginTop: 8,
                }}>
                {route.params.startTime
                  ? route.params.startTime
                  : selectedTime > 0
                  ? selectedTime
                  : 'Choose Time'}
              </Text>
            </Pressable>
            <Pressable
              style={{
                borderColor: '#E0E0E0',
                borderWidth: 1,
                paddingVertical: 15,
                paddingHorizontal: 60,
                marginRight: 20,
              }}>
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: '400',
                  textAlign: 'center',
                  color: 'black',
                }}>
                TIME
              </Text>
              <Text
                style={{
                  color: 'black',
                  fontSize: 16,
                  fontWeight: '400',
                  textAlign: 'center',
                  marginTop: 8,
                }}>
                {route.params.endTime
                  ? route.params.endTime
                  : selectedTime > 0
                  ? calculatedEndTime(selectedTime, duration)
                  : 'Choose Time'}
              </Text>
            </Pressable>
          </Pressable>
          <Text
            style={{
              textAlign: 'center',
              fontSize: 16,
              fontWeight: '500',
              marginTop: 12,
              color: 'black',
            }}>
            Duration
          </Text>
          <Pressable
            style={{
              gap: 15,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: 10,
            }}>
            <Pressable
              onPress={() => setDuration(Math.max(60, duration - 60))}
              style={{
                width: 26,
                height: 26,
                borderRadius: 13,
                borderColor: 'gray',
                borderWidth: 2,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text
                style={{
                  textAlign: 'center',
                  color: 'black',
                  fontWeight: '600',
                }}>
                -
              </Text>
            </Pressable>
            <Text
              style={{textAlign: 'center', color: 'black', fontWeight: '600'}}>
              {duration}
            </Text>
            <Pressable
              onPress={() => setDuration(duration + 60)}
              style={{
                width: 26,
                height: 26,
                borderRadius: 13,
                borderColor: 'gray',
                borderWidth: 2,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text
                style={{
                  textAlign: 'center',
                  color: 'black',
                  fontWeight: '600',
                }}>
                +
              </Text>
            </Pressable>
          </Pressable>
          <Text
            style={{
              textAlign: 'center',
              marginVertical: 10,
              fontSize: 16,
              fontWeight: '500',
              color: 'black',
            }}>
            Select Slot
          </Text>
          {selectedSport && (
            <ScrollView
              horizontal
              contentContainerStyle={{marginHorizontal: 10}}
              showsHorizontalScrollIndicator={false}>
              {checkedTimes?.map((item, index) => {
                const disabled = isSlotBooked(item.time);
                return (
                  <View key={index}>
                    {selectedTime?.includes(item?.time) ? (
                      <Pressable
                        onPress={() => setSelectedTime(item?.time)}
                        style={{
                          margin: 10,
                          borderColor: '#1CAC78',
                          backgroundColor: '#291B87',
                          borderRadius: 5,
                          borderWidth: 1,
                          padding: 10,
                        }}>
                        <Text
                          style={{
                            fontSize: 15,
                            fontWeight: 'bold',
                            padding: 10,
                            color: 'black',
                          }}>
                          {item?.time}
                        </Text>
                      </Pressable>
                    ) : (
                      <Pressable
                        style={{
                          margin: 10,
                          borderColor:
                            item.status === false || disabled
                              ? 'gray'
                              : '#1CAC78',
                          borderRadius: 5,
                          borderWidth: 1,
                          padding: 10,
                        }}>
                        <Text
                          style={{
                            fontSize: 15,
                            fontWeight: 'bold',
                            padding: 10,
                            color: 'black',
                          }}>
                          {item?.time}
                        </Text>
                      </Pressable>
                    )}
                  </View>
                );
              })}
            </ScrollView>
          )}
          <View style={{marginHorizontal: 10}}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                // justifyContent:"center",
                flexWrap: 'wrap',
              }}>
              {courts.map(item =>
                item.courts.map(court =>
                  selectedCourt.includes(court.name) ? (
                    <Pressable
                      key={item._id}
                      onPress={() => setSelectedCourt(court.name)}
                      style={{
                        backgroundColor: '#00A86B',
                        borderRadius: 6,
                        padding: 15,

                        width: 160,
                        margin: 10,
                      }}>
                      <Text style={{textAlign: 'center', color: 'white'}}>
                        {court.name}
                      </Text>
                    </Pressable>
                  ) : (
                    <Pressable
                      onPress={() => setSelectedCourt(court.name)}
                      style={{
                        borderColor: '#00A86B',
                        borderRadius: 6,
                        padding: 15,
                        borderWidth: 1,
                        width: 160,
                        margin: 10,
                      }}>
                      <Text style={{textAlign: 'center', color: '#00A86B'}}>
                        {court.name}
                      </Text>
                    </Pressable>
                  ),
                ),
              )}
            </View>
            {selectedCourt.length > 0 && (
              <Text
                style={{
                  textAlign: 'center',
                  marginTop: 10,
                  marginBottom: 20,
                  fontSize: 15,
                  fontWeight: '500',
                  color: 'black',
                }}>
                court price : Rs {price}
              </Text>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
      <Pressable
        onPress={() =>
          navigation.navigate('Payment', {
            selectedCourt: selectedCourt,
            selectedSport: selectedSport,
            price: price,
            selectedTime: time,
            selectedDate: selectedDate,
            place: route.params.place,
            gameId: route?.params?.gameId,
          })
        }
        style={{
          backgroundColor: '#31CD32',
          padding: 15,
          marginBottom: 30,
          borderRadius: 3,
          marginHorizontal: 15,
        }}>
        <Text style={{textAlign: 'center', color: 'white', fontWeight: 'bold'}}>
          NEXT
        </Text>
      </Pressable>
    </>
  );
};

export default SlotScreen;
