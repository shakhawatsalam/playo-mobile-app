/* eslint-disable react-native/no-inline-styles */
import {Button, Pressable, StyleSheet, Text, View} from 'react-native';
import React, {useLayoutEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import DateTimePicker from 'react-native-modal-datetime-picker';
const SelectTimeScreen = () => {
  const navigation = useNavigation();
  const [time, setTime] = useState('');
  const [setstartTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [isStartTimePickerVisible, setIsStartTimePickerVisible] =
    useState(false);
  const [isEndTimePickerVisible, setIsEndTimePickerVisible] = useState(false);
  const times = [
    {
      id: '0',
      type: 'morning',
      timings: '12 am - 9 am',
      icon: <Ionicons name="sunny-outline" size={24} color="black" />,
    },
    {
      id: '1',
      type: 'Day',
      timings: '9 am - 4 pm',
      icon: <Feather name="sun" size={24} color="black" />,
    },
    {
      id: '2',
      type: 'evening',
      timings: '4pm - 9 pm',
      icon: <Feather name="sunset" size={24} color="black" />,
    },
    {
      id: '3',
      type: 'night',
      timings: '9pm am - 11 pm',
      icon: <Ionicons name="cloudy-night-outline" size={24} color="black" />,
    },
  ];
  const showStartTimePicker = () => {
    setIsStartTimePickerVisible(true);
  };
  const hideStartTimePicker = () => {
    setIsStartTimePickerVisible(false);
  };
  const showEndTimePicker = () => {
    setIsEndTimePickerVisible(true);
  };
  const hideEndTimePicker = () => {
    setIsEndTimePickerVisible(false);
  };
  const handleConfirmStartTime = time => {
    setStartTime(time);
    hideStartTimePicker();
  };
  const handleConfirmEndTime = time => {
    setEndTime(time);
    hideEndTimePicker();

    if (setstartTime) {
      const formattedStartTime = formatTime(setstartTime);
      const formattedEndTime = formatTime(time);
      const timeInterval = `${formattedStartTime} - ${formattedEndTime}`;
      navigation.navigate('Create', {timeInterval});
    }
  };
  const formatTime = time => {
    if (!time) return 'Select Time';
    const hours = time.getHours();
    const minutes = time.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12;
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
    return `${formattedHours}:${formattedMinutes} ${ampm}`;
  };
  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: 'Select Suitable Time',
      headerTitleStyle: {
        fontSize: 20,
        fontWeight: 'bold',
      },
    });
  }, [navigation]);
  return (
    <View>
      <Pressable
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          flexWrap: 'wrap',
          marginLeft: 'auto',
          marginRight: 'auto',
        }}>
        {times?.map((item, index) => (
          <Pressable
            key={index}
            style={{
              backgroundColor: 'white',
              margin: 20,
              width: '40%', // 150 / 160
              height: 120,
              borderRadius: 5,
              alignItems: 'center',
              justifyContent: 'center',
              gap: 15,
              shadowColor: '#171717',
              shadowOffset: {width: -1, height: 3},
              shadowRadius: 3,
              elevation: 3,
            }}>
            {item.icon}
            <Text>{item?.type}</Text>
            <Text>{item?.timings}</Text>
          </Pressable>
        ))}
      </Pressable>
      <View style={styles.container}>
        <View style={styles.timeContainer}>
          <Text style={styles.label}>Start Time:</Text>
          <Button
            title={formatTime(setstartTime)}
            onPress={showStartTimePicker}
          />
          <DateTimePicker
            isVisible={isStartTimePickerVisible}
            mode="time"
            onConfirm={handleConfirmStartTime}
            onCancel={hideStartTimePicker}
            is24Hour={false}
          />
        </View>
        <View style={styles.timeContainer}>
          <Text style={styles.label}>End Time:</Text>
          <Button title={formatTime(endTime)} onPress={showEndTimePicker} />
          <DateTimePicker
            isVisible={isEndTimePickerVisible}
            mode="time"
            onConfirm={handleConfirmEndTime}
            onCancel={hideEndTimePicker}
            is24Hour={false}
          />
        </View>
      </View>
    </View>
  );
};

export default SelectTimeScreen;

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 5,
  },
  timeContainer: {
    marginBottom: 16,
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  summaryContainer: {
    marginTop: 32,
    alignItems: 'center',
  },
  summaryText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
