/* eslint-disable react-native/no-inline-styles */

import {
  Text,
  View,
  SafeAreaView,
  Platform,
  FlatList,
  Pressable,
  Image,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import axios from 'axios';
import Ionicons from 'react-native-vector-icons/Ionicons';

const TagVenueScreen = () => {
  const navigation = useNavigation();
  const [venues, setVenues] = useState([]);
  const [taggedVenue, setTaggedVenue] = useState(null);
  useEffect(() => {
    const fetchVenue = async () => {
      try {
        const response = await axios.get('http://192.168.0.102:8000/venues');
        setVenues(response.data);
      } catch (error) {}
    };

    fetchVenue();
  }, []);

  useEffect(() => {
    if (taggedVenue) {
      navigation.goBack({taggedVenue});
    }
  }, [taggedVenue, navigation]);
  const handleSelectVenue = venue => {
    navigation.navigate('Create', {taggedVenue: venue});
  };
  return (
    <SafeAreaView
    // style={{
    //   flex: 1,
    //   backgroundColor: 'white',
    //   paddingTop: Platform.OS === 'android' ? 35 : 0,
    // }}
    >
      <View
        style={{padding: 10, backgroundColor: '#294461', paddingBottom: 10}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
          }}>
          <Ionicons name="arrow-back" size={24} color="white" />
          <Text style={{fontWeight: '500', color: 'white'}}>Tag Venue</Text>
        </View>
      </View>
      <FlatList
        data={venues}
        renderItem={({item}) => (
          <Pressable
            onPress={() => handleSelectVenue(item?.name)}
            style={{
              padding: 10,
              marginVertical: 10,
              borderColor: '#e0e0e0',
              borderWidth: 1,
              marginHorizontal: 10,
            }}>
            <View>
              <View style={{flexDirection: 'row', gap: 10}}>
                <Image
                  style={{
                    width: 90,
                    height: 90,
                    resizeMode: 'cover',
                    borderRadius: 7,
                  }}
                  source={{uri: item?.image}}
                />
                <View style={{flex: 1}}>
                  <Text
                    numberOfLines={1}
                    ellipsizeMode="tail"
                    style={{
                      fontSize: 15,
                      fontWeight: '500',
                      width: '100%',
                      color: 'black',
                    }}>
                    {item?.name}
                  </Text>
                  <Text style={{marginTop: 4}}>{item?.address}</Text>
                  <Text
                    style={{color: 'black', marginTop: 7, fontWeight: '500'}}>
                    4.4 (134 ratings)
                  </Text>
                </View>
                <Ionicons
                  name="shield-checkmark-sharp"
                  size={24}
                  color="green"
                />
              </View>
              <View style={{marginTop: 5}}>
                <Text style={{textAlign: 'center'}}>BOOKABLE</Text>
              </View>
            </View>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
};

export default TagVenueScreen;
