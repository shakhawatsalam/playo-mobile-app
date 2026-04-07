/* eslint-disable react-native/no-inline-styles */
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Image,
  Pressable,
  ScrollView,
  Platform,
  FlatList,
} from 'react-native';
import React, {useCallback, useContext, useEffect, useState} from 'react';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import axios from 'axios';
import Game from '../components/Game';
import {AuthContext} from '../AuthContex';
import UpCommingGames from '../components/UpCommingGames';
const PlayScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();

  const [sport, setSport] = useState('Badminton');
  const [games, setGames] = useState([]);
  const [upComingGames, setUpComingGames] = useState([]);
  const {userId} = useContext(AuthContext);
  const initialOption = route?.params?.initialOption || 'My Sports';
  const [option, setOption] = useState(initialOption);
  useEffect(() => {
    if (initialOption) {
      setOption(initialOption);
    }
  }, [initialOption]);
  // useEffect(() => {
  //   fetchGames();
  // }, [navigation.isFocused]);
  useFocusEffect(
    useCallback(() => {
      fetchGames();
    }, []),
  );
  const fetchGames = async () => {
    try {
      const response = await axios.get('http://192.168.0.102:8000/games');
      setGames(response.data);
    } catch (error) {
      console.log('Error', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchUpcomingGames();
    }, []),
  );
  const fetchUpcomingGames = async () => {
    try {
      const response = await axios.get(
        `http://192.168.0.102:8000/upcoming?userId=${userId}`,
      );
      setUpComingGames(response?.data);
    } catch (error) {
      console.log('Error', error);
    }
  };
  console.log(upComingGames);
  return (
    <SafeAreaView>
      <View style={{padding: 12, backgroundColor: '#223526'}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 5}}>
            <Text style={{fontSize: 16, fontWeight: 500, color: 'white'}}>
              Sahakar Naga
            </Text>
            <MaterialIcon name="keyboard-arrow-down" size={24} color="white" />
          </View>
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
            <Ionicons name="chatbox-outline" size={24} color="white" />
            <Ionicons name="notifications-outline" size={24} color="white" />
            <Image
              style={{width: 30, height: 30, borderRadius: 15}}
              source={{
                uri: 'https://lh3.googleusercontent.com/ogw/AF2bZygM351dZ7bpXMAgRlSZyhPlyjvtH-r6vPIoGbj03Nw_ess=s32-c-mo',
              }}
            />
          </View>
        </View>
        {/* part  */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            marginVertical: 13,
          }}>
          <Pressable onPress={() => setOption('Calendar')}>
            <Text
              style={{
                fontWeight: '500',
                fontSize: 15,
                color: option === 'Calendar' ? '#12e04c' : 'white',
              }}>
              Calender
            </Text>
          </Pressable>
          <Pressable onPress={() => setOption('My Sports')}>
            <Text
              style={{
                fontWeight: '500',
                fontSize: 15,
                color: option === 'My Sports' ? '#12e04c' : 'white',
              }}>
              My Sports
            </Text>
          </Pressable>
          <Pressable onPress={() => setOption('Other Sports')}>
            <Text
              style={{
                fontWeight: '500',
                fontSize: 15,
                color: option === 'Other Sports' ? '#12e04c' : 'white',
              }}>
              Other Sports
            </Text>
          </Pressable>
        </View>
        {/* part  */}
        <View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <Pressable
              onPress={() => setSport('Badminton')}
              style={{
                paddingHorizontal: 10,
                paddingVertical: 6,
                alignItems: 'center',
                justifyContent: 'center',
                borderColor: 'white',
                marginRight: 10,
                borderRadius: 8,
                borderWidth: sport === 'Badminton' ? 0 : 1,
                backgroundColor:
                  sport === 'Badminton' ? '#1dbf22' : 'transparent',
              }}>
              <Text
                style={{
                  color: 'white',
                  fontWeight: '600',
                  fontSize: 15,
                }}>
                Badminton
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setSport('Cricket')}
              style={{
                paddingHorizontal: 10,
                paddingVertical: 6,
                alignItems: 'center',
                justifyContent: 'center',
                borderColor: 'white',
                marginRight: 10,
                borderRadius: 8,
                borderWidth: sport === 'Cricket' ? 0 : 1,
                backgroundColor:
                  sport === 'Cricket' ? '#1dbf22' : 'transparent',
              }}>
              <Text
                style={{
                  color: 'white',
                  fontWeight: '600',
                  fontSize: 15,
                }}>
                Cricket
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setSport('Cycling')}
              style={{
                paddingHorizontal: 10,
                paddingVertical: 6,
                alignItems: 'center',
                justifyContent: 'center',
                borderColor: 'white',
                marginRight: 10,
                borderRadius: 8,
                borderWidth: sport === 'Cycling' ? 0 : 1,
                backgroundColor:
                  sport === 'Cycling' ? '#1dbf22' : 'transparent',
              }}>
              <Text
                style={{
                  color: 'white',
                  fontWeight: '600',
                  fontSize: 15,
                }}>
                Cycling
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setSport('Running')}
              style={{
                paddingHorizontal: 10,
                paddingVertical: 6,
                alignItems: 'center',
                justifyContent: 'center',
                borderColor: 'white',
                marginRight: 10,
                borderRadius: 8,
                borderWidth: sport === 'Running' ? 0 : 1,
                backgroundColor:
                  sport === 'Running' ? '#1dbf22' : 'transparent',
              }}>
              <Text
                style={{
                  color: 'white',
                  fontWeight: '600',
                  fontSize: 15,
                }}>
                Running
              </Text>
            </Pressable>
          </ScrollView>
        </View>
      </View>
      {/* next part  */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 10,
          backgroundColor: 'white',
        }}>
        <Pressable onPress={() => navigation.navigate('Create')}>
          <Text style={{fontWeight: 'bold', color: 'black'}}>Create Game</Text>
        </Pressable>
        <View style={{flexDirection: 'row', gap: 10}}>
          <Pressable>
            <Text style={{fontWeight: 'bold', color: 'black'}}>Filter</Text>
          </Pressable>

          <Pressable>
            <Text style={{fontWeight: 'bold', color: 'black'}}>Sort</Text>
          </Pressable>
        </View>
      </View>
      {option === 'My Sports' && (
        <FlatList
          data={games}
          renderItem={({item}) => <Game item={item} />}
          keyExtractor={item => item._id}
          contentContainerStyle={{paddingBottom: 200}}
        />
      )}
      {option === 'Calendar' && (
        <FlatList
          data={upComingGames}
          renderItem={({item}) => <UpCommingGames item={item} />}
          keyExtractor={item => item._id}
          contentContainerStyle={{paddingBottom: 200}}
        />
      )}
    </SafeAreaView>
  );
};

export default PlayScreen;

const styles = StyleSheet.create({});
