/* eslint-disable react-native/no-inline-styles */
import {View, Text, ScrollView} from 'react-native';
import React, {useEffect, useState} from 'react';
import moment from 'moment';
import Date from './Date';

const Calendar = ({onSelectDate, selected, selectedSport, setSelectedTime}) => {
  const [dates, setDates] = useState([]);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [currentMonth, setCurrentMonth] = useState();

  const getCurrentMonth = () => {
    const month = moment(dates[0])
      .add(scrollPosition / 60, 'days')
      .format('MMMM');
    setCurrentMonth(month);
  };

  useEffect(() => {
    getCurrentMonth();
  }, []);
  const getDates = () => {
    const _dates = [];
    for (let i = 0; i < 10; i++) {
      const date = moment().add(i, 'days');

      _dates.push(date);
    }
    setDates(_dates);
  };

  useEffect(() => {
    getDates();
  }, []);

  return (
    <>
      <View style={{justifyContent: 'center', alignItems: 'center'}}>
        <Text
          style={{
            fontSize: 18,
            marginTop: 6,
            fontWeight: '600',
            color: 'black',
          }}>
          {currentMonth}
        </Text>
        <Text
          style={{
            marginBottom: 10,
            fontWeight: '500',
            color: 'black',
            marginTop: 10,
          }}>
          {selectedSport}
        </Text>
      </View>

      <View
        style={{
          width: '100%',
          padding: 15,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            scrollEventThrottle={16}
            onScroll={e => setScrollPosition(e.nativeEvent.contentOffset.x)}>
            {dates?.map((date, index) => (
              <Date
                key={index}
                date={date}
                setSelectedTime={setSelectedTime}
                onSelectDate={onSelectDate}
                selected={selected}
              />
            ))}
          </ScrollView>
        </View>
      </View>
    </>
  );
};

export default Calendar;
