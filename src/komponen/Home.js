import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StatusBar,
  Image,
  ScrollView,
  ImageBackground,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {StackActions} from '@react-navigation/native';

const Home = (props) => {
  const [infokulit, setInfoKulit] = useState([
    {
      namaResep: 'Menjaga Kesehatan Kulit',
      author: 'Anggi',
      image: require('../images/sehatkulit.jpg'),
    },
    {
      namaResep: 'Kenali jenis Kulit Anda',
      author: 'Nanda',
      image: require('../images/jeniskulit.jpg'),
    },
    {
      namaResep: 'Waspada Produk Kosmetik Gadungan!',
      author: 'Fernandes',
      image: require('../images/kosmetik.jpg'),
    },
    {
      namaResep: 'Mengapa Kulit Bayi Sangat Mulus?',
      author: 'Made',
      image: require('../images/kulitbayi.jpg'),
    },
  ]);

  const [dataVideo, setDataVideo] = useState([
    {
      namaResep: 'Transplantasi Kulit Hewan',
      author: 'Roy',
      image: require('../images/a.jpg'),
      length: '10:10',
    },
    {
      namaResep: 'Tips Merawat Kulit Hitam',
      author: 'Fiori',
      image: require('../images/a.jpg'),
      length: '12:13',
    },
    {
      namaResep: 'Khasiat Kerupuk Kulit Sapi',
      author: 'Made',
      image: require('../images/a.jpg'),
      length: '12:14',
    },
    {
      namaResep: 'Apakah Benar Jokowi Akan 3 Periode?',
      author: 'Made',
      image: require('../images/warn.png'),
      length: '12:14',
    },
  ]);

  return (
    <View style={{flex: 1, backgroundColor: '#DA70D6'}}>
    <StatusBar barStyle="light-content" backgroundColor="skyblue" />
    <View style={{
      backgroundColor: 'purple',
      paddingVertical: 20,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 3,
    }}>
      <Text style={{color: '#ffffff', fontWeight: 'bold', fontSize: 20}}>
        HOME
      </Text>
    </View>
      <ScrollView style={{flexDirection: 'column'}}>
        <StatusBar barStyle="light-content" backgroundColor="#000000"/>
        <View style={{marginHorizontal: 20, marginBottom: 20, marginTop: 20}}>
        <Text style={{        
            backgroundColor:'purple',
            paddingVertical: 5,
            paddingHorizontal: 10,
            marginHorizontal: '-2%',
            marginRight: 220,
            borderRadius: 5,
            elevation:7,
            fontWeight: 'bold',
            width: 120,
            alignItems:'center', 
            alignContent:'center',
            fontSize: 18,
            textAlign: 'center',
            marginTop: '-2%',
            marginBottom: 15,
            color: '#ffffff'
            }}>Skin Guard
        </Text>

        <Text style={{        
            paddingVertical: 5,
            paddingHorizontal: 10,
            marginHorizontal: 1,
            borderRadius: 5,
            fontWeight: 'bold',
            width: 270,
            alignItems:'center', 
            alignContent:'center',
            fontSize: 16,
            textAlign: 'center',
            marginTop: '-5%',
            marginBottom: 0,
            color: '#000000',
            fontStyle:'italic',
            }}>"Take Care And Love Your Skin"
        </Text>
            
        </View>
        <View
          style={{
            marginHorizontal: 20,
            marginBottom: 10,
            marginTop: '-2%',
            flexDirection: 'row',
          }}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text style={{fontSize: 18, fontWeight: 'bold', color: '#212121'}}>
              Info
            </Text>
          </View>

          <TouchableOpacity
            style={{
              justifyContent: 'flex-end',
              alignItems: 'center',
              flex: 1,
              flexDirection: 'row',
              marginTop: 10,
            }}>
            <Text style={{fontSize: 14}}>Lihat Semua</Text>
            <Icon name="chevron-forward" size={20} color="#bdbdbd" />
          </TouchableOpacity>
        </View>

        <View>
          <FlatList
            data={infokulit}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{marginLeft: 10}}
            renderItem={({item}) => (
              <TouchableOpacity
                style={{
                  marginRight: 5,
                  backgroundColor: '#fff',
                  elevation: 3,
                  paddingHorizontal: 15,
                  paddingVertical: 8,
                  marginBottom: 10,
                  borderRadius: 15,
                  marginLeft: 5,
                }}>
                <Image
                  source={item.image}
                  style={{
                    width: 300,
                    height: 150,
                    marginTop: 10,
                    marginBottom: 10,
                    borderRadius: 3,
                  }}
                  resizeMode={'stretch'}
                />
                <Text
                  style={{
                    color: '#212121',
                    fontSize: 18,
                    fontWeight: 'bold',
                  }}>
                  {item.namaResep}
                </Text>
                <Text>{item.author}</Text>
              </TouchableOpacity>
            )}
          />
        </View>

        <View
          style={{
            marginHorizontal: 20,
            marginBottom: 10,
            marginTop: 20,
            flexDirection: 'row',
          }}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text style={{fontSize: 18, fontWeight: 'bold', color: '#212121'}}>
              Video Tentang Kulit
            </Text>
          </View>

          <TouchableOpacity
            style={{
              justifyContent: 'flex-end',
              alignItems: 'center',
              flex: 1,
              flexDirection: 'row',
              marginTop: 10,
            }}>
            <Text style={{fontSize: 14}}>Lihat Semua</Text>
            <Icon name="chevron-forward" size={20} color="#bdbdbd" />
          </TouchableOpacity>
        </View>

        <View>
          <FlatList
            data={dataVideo}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{marginLeft: 10}}
            renderItem={({item}) => (
              <TouchableOpacity
                style={{
                  marginRight: 5,
                  backgroundColor: '#fff',
                  elevation: 3,
                  paddingHorizontal: 15,
                  paddingVertical: 8,
                  marginBottom: 20,
                  borderRadius: 15,
                  marginLeft: 5,
                }}>
                <ImageBackground
                  source={item.image}
                  style={{
                    width: 'auto',
                    height: 150,
                    marginTop: 10,
                    marginBottom: 10,
                    borderRadius: 3,
                  }}
                  resizeMode={'stretch'}>
                  <View style={{flex: 1}}>
                    <View style={{flex: 1}}></View>
                    <View
                      style={{
                        flexDirection: 'row',
                      }}>
                      <View
                        style={{
                          justifyContent: 'center',
                          alignItems: 'center',
                          backgroundColor: 'rgba(0,0,0,0.7)',
                          paddingTop: 2,
                          paddingBottom: 2,
                        }}>
                        <Icon
                          style={{marginLeft: 5}}
                          name="play-circle"
                          size={15}
                          color="#bdbdbd"
                        />
                      </View>
                      <View
                        style={{
                          justifyContent: 'center',
                          alignItems: 'center',
                          backgroundColor: 'rgba(0,0,0,0.7)',
                          paddingRight: 10,
                          paddingTop: 2,
                          paddingBottom: 2,
                          paddingLeft: 4,
                        }}>
                        <Text style={{color: '#FFFFFF'}}>{item.length}</Text>
                      </View>
                    </View>
                  </View>
                </ImageBackground>
                <Text
                  style={{
                    color: '#212121',
                    fontSize: 18,
                    fontWeight: 'bold',
                  }}>
                  {item.namaResep}
                </Text>
                <Text>{item.author}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </ScrollView>
      <View
        style={{
          flexDirection: 'row',
          paddingTop: 5,
          backgroundColor: '#800080',
        }}>
        <TouchableOpacity
          style={{justifyContent: 'center', alignItems: 'center', flex: 1}}
           onPress={()=> props.navigation.dispatch(StackActions.replace('Home'))}>
          <Icon name="home" size={25} color="#000" />
          <Text style={{color: '#000'}}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{justifyContent: 'center', alignItems: 'center', flex: 1}}
           onPress={()=> props.navigation.dispatch(StackActions.replace('About'))}>
          <Icon name="file-tray-full" size={25} color="#fff" />
          <Text style={{color: '#fff'}}>Diagnosa</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{justifyContent: 'center', alignItems: 'center', flex: 1}}
           onPress={()=> props.navigation.dispatch(StackActions.replace('Infos'))}>
          <Icon name="file-tray-full" size={25} color="#fff" />
          <Text style={{color: '#fff'}}>Information</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{justifyContent: 'center', alignItems: 'center', flex: 1}}
           onPress={()=> props.navigation.dispatch(StackActions.replace('Diagnosa'))}>
          <Icon name="search" size={25} color="#fff" />
          <Text style={{color: '#fff'}}>Help Center</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{justifyContent: 'center', alignItems: 'center', flex: 1}}
          onPress={()=> props.navigation.dispatch(StackActions.replace('Tentang'))}>
          <Icon name="person" size={25} color="#ffffff" />
          <Text style={{color: '#ffffff'}}>User</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default Home;
