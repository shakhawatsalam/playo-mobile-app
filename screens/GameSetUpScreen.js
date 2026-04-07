/* eslint-disable react/self-closing-comp */
/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react/react-in-jsx-scope */
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  Pressable,
  TextComponent,
  Image,
  Platform,
  TextInput,
  Alert,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {BottomModal, ModalContent, SlideAnimation} from 'react-native-modals';
import {cloneElement, useContext, useEffect, useState} from 'react';
import axios from 'axios';
import {AuthContext} from '../AuthContex';

const GameSetUpScreen = () => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [comment, setComment] = useState('');
  const route = useRoute();
  const {token, setToken, userId, setUserId} = useContext(AuthContext);
  const [matchFull, setMatchFull] = useState(false);
  const userRequested = route.params.item.request.some(
    request => request.userId === userId,
  );
  const sendJoinRequest = async gameId => {
    try {
      console.log(userId, comment);
      const response = await axios.post(
        `http://192.168.0.102:8000/game/${gameId}/request`,
        {userId, comment},
      );

      if (response.status === 200) {
        Alert.alert('Request Sent', 'please wait for the host to accept!', [
          {
            text: 'Cancel',
            onPress: () => console.log('Cancel Pressed'),
            style: 'cancel',
          },
          {text: 'OK', onPress: () => setModalVisible(false)},
        ]);
      }
      console.log('Request sent successfully:', response.data);
    } catch (error) {}
  };

  const [venues, setVenues] = useState([]);

  useEffect(() => {
    const fetchVenue = async () => {
      try {
        const response = await axios.get('http://192.168.0.102:8000/venues');
        setVenues(response.data);
      } catch (error) {}
    };

    fetchVenue();
  }, []);
  const venue = venues.find(item => item?.name === route?.params?.item?.area);

  const [startTime, endTime] = route?.params?.item?.time
    ?.split(' - ')
    .map(time => time.trim());

  // toggle
  const toggleMatchFullStatus = async gameId => {
    try {
      // Call the backend endpoint to toggle the matchFull status
      const response = await axios.post(
        'http://192.168.0.102:8000/toggle-match-full',
        {gameId},
      );

      if (response.status === 200) {
        // Display a success message
        Alert.alert('Success', `Match full status updated`);

        setMatchFull(!matchFull);
        // Optionally, refresh game data or update UI accordingly
      }
    } catch (error) {
      console.error('Failed to update match full status:', error);
      Alert.alert('Error', 'Failed to update match full status');
    }
  };
  return (
    <>
      <SafeAreaView
        style={{
          flex: 1,
          // backgroundColor: 'white',
          // paddingTop: Platform.OS === 'android' ? 35 : 0,
        }}>
        <ScrollView>
          <View
            style={{
              padding: 10,
              backgroundColor: '#294461',
              paddingBottom: 20,
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Ionicons
                onPress={() => navigation.goBack()}
                name="arrow-back"
                size={24}
                color="white"
              />

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 10,
                }}>
                <Entypo name="share" size={24} color="white" />
                <Entypo name="dots-three-vertical" size={24} color="white" />
              </View>
            </View>
            <View
              style={{
                marginTop: 10,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 14,
              }}>
              <Text style={{color: 'white', fontSize: 24, fontWeight: 'bold'}}>
                {route?.params?.item?.sport}
              </Text>
              <View
                style={{
                  padding: 7,
                  backgroundColor: 'white',
                  borderRadius: 7,
                  alignSelf: 'flex-start',
                }}>
                <Text style={{color: 'black'}}>Regular</Text>
              </View>
              <View
                style={{
                  marginLeft: 'auto',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 6,
                }}>
                <Text style={{fontSize: 15, fontWeight: '500', color: 'white'}}>
                  Match Full
                </Text>

                <FontAwesome
                  onPress={() =>
                    toggleMatchFullStatus(route?.params?.item?._id)
                  }
                  name={
                    matchFull || route?.params?.item?.matchFull == true
                      ? 'toggle-on'
                      : 'toggle-off'
                  }
                  size={24}
                  color="white"
                />
              </View>
            </View>
            <View style={{marginTop: 10}}>
              <Text style={{fontSize: 15, color: 'white', fontWeight: '500'}}>
                {route?.params?.item?.time} • {route?.params?.item?.date}
              </Text>
            </View>
            <Pressable
              onPress={() =>
                navigation.navigate('Slot', {
                  place: route?.params?.item?.area, // Pass the selected venue object
                  sports: venue?.sportsAvailable || [], // Pass the sports available at the venue
                  date: route?.params?.item?.date,
                  slot: route?.params?.item?.time,
                  startTime: startTime,
                  endTime: endTime,
                  gameId: route?.params?.item?._id,
                  bookings: venue?.bookings,
                })
              }
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
                width: '90%',
                backgroundColor: '#28c752',
                marginTop: 10,
                justifyContent: 'center',
                paddingVertical: 6,
                paddingHorizontal: 10,
                borderRadius: 7,
              }}>
              <Entypo name="location" size={24} color="white" />
              <Text style={{color: 'white'}}>{route?.params?.item?.area}</Text>
            </Pressable>
          </View>
          <View
            style={{
              marginVertical: 20,
              marginHorizontal: 15,
              backgroundColor: 'white',
              padding: 10,
              flexDirection: 'row',
              gap: 10,
            }}>
            <MaterialCommunityIcons
              name="directions-fork"
              size={24}
              color="#adcf17"
            />
            <View>
              <Text style={{fontSize: 15, color: 'black'}}>Add Expense</Text>
              <View
                style={{
                  marginTop: 6,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <Text style={{width: '80%', color: 'gray'}}>
                  Start Adding your expenses to split cost among players
                </Text>
                <Entypo name="chevron-small-right" size={24} color="gray" />
              </View>
            </View>
          </View>
          <View style={{marginHorizontal: 15}}>
            <Image
              style={{
                width: '100%',
                height: 200,
                borderRadius: 10,
                resizeMode: 'cover',
              }}
              source={{
                uri: 'https://playo.gumlet.io/OFFERS/PlayplusSpecialBadmintonOfferlzw64ucover1614258751575.png',
              }}
            />
          </View>

          {/* part  */}
          <View
            style={{
              marginVertical: 17,
              marginHorizontal: 15,
              backgroundColor: 'white',
              padding: 12,
              borderRadius: 5,
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text>Players ({route?.params?.item?.players?.length})</Text>
              <Ionicons name="earth" size={24} color="gray" />
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: 10,
              }}>
              <Text style={{fontSize: 15, fontWeight: '500', color: 'black'}}>
                ♥ You are not covered 😎
              </Text>
              <Text style={{fontWeight: '500', color: 'black'}}>
                Learn More
              </Text>
            </View>

            <View
              style={{
                marginVertical: 20,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
              }}>
              <View>
                <Image
                  style={{width: 60, height: 60, borderRadius: 30}}
                  source={{uri: route?.params?.item?.adminUrl}}
                />
              </View>
              <View>
                <View
                  style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
                  <Text>{route?.params?.item?.adminName}</Text>

                  <View
                    style={{
                      alignSelf: 'flex-start',
                      paddingHorizontal: 10,
                      paddingVertical: 4,
                      backgroundColor: '#E0E0E0',
                      borderRadius: 6,
                    }}>
                    <Text style={{color: 'black', fontSize: 13}}>HOST</Text>
                  </View>
                </View>

                <View
                  style={{
                    paddingHorizontal: 10,
                    paddingVertical: 5,
                    marginTop: 10,
                    borderRadius: 20,
                    borderColor: 'orange',
                    borderWidth: 1,
                    alignSelf: 'flex-start',
                  }}>
                  <Text>INTERMEDIATE</Text>
                </View>
              </View>
            </View>
            {route?.params?.item?.isUserAdmin === true ? (
              <View>
                <View
                  style={{
                    height: 1,
                    borderWidth: 0.65,
                    borderColor: '#E0E0E0',
                  }}
                />
                <Pressable
                  style={{
                    marginTop: 15,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 14,
                  }}>
                  <View
                    style={{
                      width: 60,
                      height: 60,
                      borderWidth: 1,
                      borderColor: '#e0e0e0',
                      borderRadius: 30,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <Image
                      style={{width: 30, height: 30, resizeMode: 'contain'}}
                      source={{
                        uri: 'https://cdn-icons-png.flaticon.com/128/343/343303.png',
                      }}
                    />
                  </View>

                  <Text
                    style={{
                      fontSize: 15,
                      fontWeight: '500',
                      flex: 1,
                      color: 'black',
                    }}>
                    Add Co-host
                  </Text>
                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={24}
                    color="black"
                  />
                </Pressable>
                <View
                  style={{
                    height: 1,
                    borderWidth: 0.65,
                    borderColor: '#E0E0E0',
                    marginVertical: 12,
                  }}
                />
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                  <Pressable>
                    <Pressable
                      style={{
                        width: 60,
                        height: 60,
                        borderWidth: 1,
                        borderColor: '#e0e0e0',
                        borderRadius: 30,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Image
                        style={{width: 30, height: 30, resizeMode: 'contain'}}
                        source={{
                          uri: 'https://cdn-icons-png.flaticon.com/128/1474/1474545.png',
                        }}
                      />
                    </Pressable>
                    <Text
                      style={{
                        fontWeight: '500',
                        marginTop: 8,
                        textAlign: 'center',
                        color: 'black',
                      }}>
                      Add
                    </Text>
                  </Pressable>
                  <Pressable>
                    <Pressable
                      onPress={() =>
                        navigation.navigate('Manage', {
                          userId: userId,
                          gameId: route?.params?.item?._id,
                        })
                      }
                      style={{
                        width: 60,
                        height: 60,
                        borderWidth: 1,
                        borderColor: '#e0e0e0',
                        borderRadius: 30,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Image
                        style={{width: 30, height: 30, resizeMode: 'contain'}}
                        source={{
                          uri: 'https://cdn-icons-png.flaticon.com/128/7928/7928637.png',
                        }}
                      />
                    </Pressable>
                    <Text
                      style={{
                        fontWeight: '500',
                        marginTop: 8,
                        textAlign: 'center',
                        color: 'black',
                      }}>
                      Manage (2)
                    </Text>
                  </Pressable>
                  <Pressable>
                    <Pressable
                      style={{
                        width: 60,
                        height: 60,
                        borderWidth: 1,
                        borderColor: '#e0e0e0',
                        borderRadius: 30,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <MaterialCommunityIcons
                        name="chevron-right"
                        size={24}
                        color="black"
                      />
                    </Pressable>
                    <Text
                      style={{
                        fontWeight: '500',
                        marginTop: 8,
                        textAlign: 'center',
                        color: 'black',
                      }}>
                      All Players
                    </Text>
                  </Pressable>
                </View>
                <View
                  style={{
                    height: 1,
                    borderWidth: 0.65,
                    borderColor: '#E0E0E0',
                    marginVertical: 12,
                  }}
                />

                <View
                  style={{flexDirection: 'row', alignItems: 'center', gap: 15}}>
                  <View
                    style={{
                      width: 60,
                      height: 60,
                      borderWidth: 1,
                      borderColor: '#e0e0e0',
                      borderRadius: 30,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <Image
                      style={{width: 30, height: 30, resizeMode: 'contain'}}
                      source={{
                        uri: 'https://cdn-icons-png.flaticon.com/128/1511/1511847.png',
                      }}
                    />
                  </View>
                  <View>
                    <Text style={{color: 'black'}}>Not on Playo? Invite</Text>
                    <Text style={{marginTop: 6, color: 'gray', width: '80%'}}>
                      Earn 100 Karma points be referring your friend
                    </Text>
                  </View>
                </View>
              </View>
            ) : (
              <Pressable
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderBottomColor: '#E0E0E0',
                  borderBottomWidth: 1,
                  marginBottom: 20,
                  borderTopColor: '#E0E0E0',
                  borderTopWidth: 1,
                }}>
                <Pressable
                  style={{
                    marginTop: 10,
                    width: 60,
                    height: 60,
                    borderWidth: 1,
                    borderColor: '#e0e0e0',
                    borderRadius: 30,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={24}
                    color="black"
                  />
                </Pressable>
                <Text
                  style={{
                    marginBottom: 12,
                    fontWeight: '600',
                    color: 'black',
                    marginTop: 10,
                  }}>
                  All Players
                </Text>
              </Pressable>
            )}
          </View>

          <View
            style={{
              marginHorizontal: 15,
              backgroundColor: 'white',
              padding: 12,
              borderRadius: 6,
            }}>
            <View>
              <Text style={{fontSize: 18, fontWeight: '600', color: 'black'}}>
                Queries (0)
              </Text>

              <View style={{marginVertical: 10}}>
                <Text
                  style={{color: 'gray', fontSize: 15, textAlign: 'center'}}>
                  There are no queries yet! Queries sent by players will be
                  shown here
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>

      {route?.params?.item?.isUserAdmin === true ? (
        <Pressable
          style={{
            backgroundColor: '#07bc0c',
            marginTop: 'auto',
            marginBottom: 30,
            padding: 15,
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
            GAME CHAT
          </Text>
        </Pressable>
      ) : userRequested ? (
        <Pressable
          style={{
            backgroundColor: 'red',
            marginTop: 'auto',
            marginBottom: 30,
            padding: 15,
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
            CANCEL REQUEST
          </Text>
        </Pressable>
      ) : (
        <View
          style={{
            marginTop: 'auto',
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 12,
            backgroundColor: '#E8E8E8',
          }}>
          <Pressable
            style={{
              backgroundColor: 'white',
              marginTop: 'auto',
              marginBottom: 30,
              padding: 15,
              marginHorizontal: 10,
              borderRadius: 4,
              flex: 1,
            }}>
            <Text
              style={{
                textAlign: 'center',
                fontSize: 15,
                fontWeight: '500',
                color: 'black',
              }}>
              SEND QUERY
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setModalVisible(!modalVisible)}
            style={{
              backgroundColor: '#07bc0c',
              marginTop: 'auto',
              marginBottom: 30,
              padding: 15,
              marginHorizontal: 10,
              borderRadius: 4,
              flex: 1,
            }}>
            <Text
              style={{
                textAlign: 'center',
                color: 'white',
                fontSize: 15,
                fontWeight: '500',
              }}>
              JOIN GAME
            </Text>
          </Pressable>
        </View>
      )}

      {/* Model  */}
      <BottomModal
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
          style={{
            width: '100%',
            height: 400,
            backgroundColor: 'white',
          }}>
          <View>
            <Text style={{fontSize: 15, fontWeight: '500', color: 'gray'}}>
              Join Game
            </Text>
            <Text style={{marginTop: 20, color: 'gray'}}>
              {route?.params?.item?.adminName} has been putting efforts to
              organize this game. Please send the request if your quite sure to
              join
            </Text>
            <View
              style={{
                borderColor: '#E0E0E0',
                borderWidth: 1,
                padding: 10,
                borderRadius: 10,
                height: 200,
                marginTop: 20,
              }}>
              <TextInput
                style={{fontSize: comment ? 16 : 16, fontFamily: 'Helvetica'}}
                value={comment}
                onChangeText={setComment}
                placeholder="Send a Message to host along with your request"
              />
            </View>
            <Pressable
              onPress={() => sendJoinRequest(route?.params?.item?._id)}
              style={{
                marginTop: 12,
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: 'green',
                borderRadius: 5,
                justifyContent: 'center',
                padding: 10,
              }}>
              <Text
                style={{
                  color: 'white',
                  textAlign: 'center',
                  fontSize: 15,
                  fontWeight: '500',
                }}>
                Send Request
              </Text>
            </Pressable>
          </View>
        </ModalContent>
      </BottomModal>
    </>
  );
};

export default GameSetUpScreen;
