/* eslint-disable react-native/no-inline-styles */
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import React from 'react';
import moment from 'moment';

const Date = ({date, setSelectedTime, onSelectDate, selected}) => {
  const day =
    moment(date).format('YYYY-MM-DD') === moment().format('YYYY-MM-DD')
      ? 'Today'
      : moment(date).format('ddd');

  const dayNumber = moment(date).format('D');
  const fullDate = moment(date).format('YYYY-MM-DD');
  return (
    <TouchableOpacity
      onPress={() => {
        setSelectedTime([]);
        onSelectDate(fullDate);
      }}
      style={[
        styles.card,
        selected === fullDate && {backgroundColor: '#07bc0c'},
      ]}>
      <Text style={[styles.big, selected === fullDate && {color: 'white'}]}>
        {day}
      </Text>
      <View style={{height: 10}} />
      <Text
        style={[
          styles.medium,
          selected === fullDate && {
            color: 'white',
            fontWeight: 'bold',
            fontSize: 24,
          },
        ]}>
        {dayNumber}
      </Text>
    </TouchableOpacity>
  );
};

export default Date;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#E0E0E0',
    borderRadius: 10,
    borderColor: '#ddd',
    padding: 10,
    marginVertical: 10,
    alignItems: 'center',
    height: 90,
    width: 80,
    marginHorizontal: 5,
  },
  big: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  medium: {
    fontWeight: 'bold',
    color: 'black',
    fontSize: 24,
  },
});
