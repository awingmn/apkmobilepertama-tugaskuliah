 import React, {useState, useEffect} from 'react';
import {
  Text,
  View,
  StatusBar,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  BackHandler,
  TextInput,
} from 'react-native';
import {StackActions} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import Modal from "react-native-modal";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

const Tentang = (props) => {
  const navigation = useNavigation();
  const [modal, setModal] = useState(false);
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');

  useEffect(() => {
    getData();
  },[]);

  const upData = async () => {
    if(password.length == 0) {
      Alert.alert('PERINGATAN!', 'kata sandi anda akan diganti')
    } else {
      try {
        await AsyncStorage.setItem('pass');
        Alert.alert('PERINGATAN!', 'kata sandi anda berhasil diganti');
      } catch (error) {
        console.log(error);
      }
    }
  }

  const getData = () => {
    try {
      AsyncStorage.getItem('name')
      .then(value => {
        if ( value != null) {
          setUsername(value);
        }
      })
    } catch (error) {
      console.log(error);
    }

    try {
      AsyncStorage.getItem('pass')
      .then(value => {
        if ( value != null) {
          setPassword(value);
        }
      })
    } catch (error) {
      console.log(error);
    }

  }
  

  const delData = async () => {
    try {
      await AsyncStorage.removeItem('name');
    } catch (error) {
      console.log(error);
    }

    try {
      await AsyncStorage.removeItem('pass');
      navigation.navigate('bb');
    } catch (error) {
      console.log(error);
    }
  }



    return (
    <View style={{flex: 1}}>
     <StatusBar barStyle="light-content" backgroundColor="skyblue" />
    <View style={{
      backgroundColor: 'purple',
      paddingVertical: 20,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 3,
    }}>
      <Text style={{color: '#ffffff', fontWeight: 'bold', fontSize: 20}}>
        TENTANG
      </Text>
    </View>
      <ScrollView style={tampilan.container}>
        <StatusBar barStyle="light-content" backgroundColor="#000000"/>
        
        <View style={tampilan.user}>
              <Text style={tampilan.data1}>BIODATA</Text>
                  <View>
                    <TouchableOpacity
                    onPress={() => setModal(true)}>
                    <Image source={require('../images/admin.jpg')} style={tampilan.gambar2}/>
                    </TouchableOpacity>
                      <Modal
                            style={{margin: 10, justifyContent: 'flex-end'}}
                            isVisible={modal}
                            onBackdropPress={() => setModal(false)}
                            animationIn="fadeInUp"
                            animationInTiming={1000}
                            animationOut="fadeOut"
                            animationOutTiming={1000}>
                      <View style={tampilan.modal1}>
                            <View style={tampilan.x}>
                                <TouchableOpacity onPress={() => setModal(false)}>
                                    <Image source={require('../images/x.png')} style={{ width: 40, height:40,}}/>
                                </TouchableOpacity>
                            </View>
                            
                            <View style={tampilan.user1}>
                                <Text style={{color: '#000000', fontWeight:'bold', fontSize: 15}}>Nama : {}</Text>
                                <Text style={{color: '#000000', fontWeight:'bold', fontSize: 15}}>Username : {username}</Text>
                                <Text style={{color: '#000000', fontWeight:'bold', fontSize: 15}}>Tempat Tanggal Lahir : {}</Text>
                                <Text style={{color: '#000000', fontWeight:'bold', fontSize: 15}}>Kata Sandi : {password}</Text>
                                <Text style={{color: '#000000', fontWeight:'bold', fontSize: 15}}>Alamat Email : {}</Text>
                                <Text></Text>
                                <Text style={{color: '#000000', fontWeight:'bold', fontSize: 15}}>Hapus akun?</Text>
                                <Text></Text>
                                <Text style={{color: '#000000', fontWeight:'bold', fontSize: 15}}>Ubah password?</Text>
                            </View>


                            <View>
                                <TouchableOpacity onPress={() => 
                                Alert.alert('PERINGATAN!','AKUN INI AKAN DIHAPUS', [
                                    {
                                      text: 'TIDAK',
                                      onPress: () => null,
                                      style: 'batal',
                                    },
                                    {
                                      text: 'IYA',
                                      onPress: (delData),
                                      style: 'jadi',
                                    }
                                    ] 
                                    )}>
                                  <View style={{ flexDirection: 'row', marginTop: '-5%' }}>

                                  </View>
                                    <Text style={tampilan.login}>Hapus</Text>
                                </TouchableOpacity>
                            </View>

                            <View>
                                <TextInput
                                  value={password}
                                  style={tampilan.inputtext1}
                                  onChangeText={(value) => setPassword(value)}
                                  placeholder="Masukkan Password"
                                  keyboardType="ascii-capable"
                                />
                                <TouchableOpacity style={tampilan.masuk} onPress={upData}>
                                  <Text style={{color: '#000', marginTop: 1, textAlign: 'center',  fontSize: 15}}>simpan</Text>
                                </TouchableOpacity>
                            </View>
                      </View>
                      </Modal>
                  </View>
                                <Text style={{fontWeight: 'bold', color: '#000', textAlign: 'center', fontSize: 18, marginTop: 20,}}>SELAMAT DATANG</Text>
                                <Text style={{fontStyle: 'italic', fontWeight: 'bold', color: '#000', textAlign: 'center', fontSize: 18, marginTop: 10,}}>"{username}"</Text>
        </View>
        <View style={tampilan.box}>
             <TouchableOpacity style={{marginBottom: 20}}
        onPress={() => props.navigation.navigate('Menu')}>
          <Text style={tampilan.data1}>Buat Jadwal Konsultasi</Text>
        </TouchableOpacity>
        <Text style={tampilan.text}>Penting untuk selalu melakukan pemeriksaan pada kulit anda!</Text>
              <Text style={tampilan.text}>Jangan tunggu sakit!</Text>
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
          <Icon name="home" size={25} color="#ffffff" />
          <Text style={{color: '#ffffff'}}>Home</Text>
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
          <Text style={{color: '#fff'}}>Info</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{justifyContent: 'center', alignItems: 'center', flex: 1}}
           onPress={()=> props.navigation.dispatch(StackActions.replace('Diagnosa'))}>
          <Icon name="search" size={25} color="#fff" />
          <Text style={{color: '#fff'}}>Jadwal</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{justifyContent: 'center', alignItems: 'center', flex: 1}}
          onPress={()=> props.navigation.dispatch(StackActions.replace('Tentang'))}>
          <Icon name="person" size={25} color="#000" />
          <Text style={{color: '#000'}}>User</Text>
        </TouchableOpacity>
      </View>
      </View>
    );
  };
export default Tentang;

const tampilan = StyleSheet.create({
  button: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    width: '40%',
    paddingVertical: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginHorizontal: 20,
    borderRadius: 50,
  },

  containerbutton: {
    flexDirection: 'row',
  },

  buttonteks: {
    color: '#ffffff',
  },

  background: {
    marginTop: 20,
    marginLeft: 20,
    paddingTop: 20,
    backgroundColor: '#009919',
    borderRadius: 20,
    paddingHorizontal: 10,
    width: '90%',
    height: 440,
  },

  bio: {
    borderWidth: 3,
    height: 100,
    borderColor: '#93FFD8',
    marginHorizontal: 20,
    paddingHorizontal: 10,
    borderRadius: 10,
    marginTop: 10,
    backgroundColor: 'black',
    color: '#ffffff',
  },

  inputtext: {
    borderWidth: 3,
    borderColor: '#93FFD8',
    marginHorizontal: 20,
    paddingHorizontal: 10,
    borderRadius: 10,
    marginTop: 10,
    backgroundColor: 'black',
    color: '#ffffff',
  },

  fotokalian: {
    width: 200,
    height: 200,
    marginTop: 20,
    marginHorizontal: 75,
    borderRadius: 10,
  },

  gambar: {
    width: 150,
    height: 150,
    marginTop: 10,
    marginHorizontal: 25,
  },
  kontainergambar: {
    alignItems: 'center',
    marginTop: 20,
  },

  // headcop: {
  //   backgroundColor: '#ff9551',
  //   paddingVertical: 20,
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   elevation: 3,
  // },
  container: {
    flex: 0.5,
    backgroundColor:'#DA70D6',
  },
  box: {
    paddingVertical: 40,
    paddingHorizontal: 20,
    marginHorizontal: 30,
    borderRadius: 10,
    justifyContent: 'center', 
    alignItems: 'stretch', 
    fontWeight: 'bold',
    backgroundColor:'#DDA0DD',
    elevation:7,
    marginBottom: 30,
    marginTop: 20,
  },

  gambar: {
    width: 100, 
    height: 100,
    marginHorizontal: 30,
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 11,
    borderRadius: 100,
  },

  gambar1:{
    width: 100, 
    height: 100,
    marginHorizontal: 180,
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: '-32%',
    borderRadius: 100,
  },

  gambar2:{
    width: 100, 
    height: 100,
    marginHorizontal: 107,
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 11,
    borderRadius: 100,
  },

  klik: {
    color: '#FF0000',
    marginTop: 10,
    marginBottom: '-2%',
    marginHorizontal: 20,
    elevation: 7,
    fontWeight: 'bold',
  },

  data1: {
    backgroundColor:'#800080',
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginHorizontal: 70,
    borderRadius: 5,
    elevation:7,
    fontWeight: 'bold',
    width: 170,
    alignItems:'center', 
    alignContent:'center',
    fontSize: 18,
    textAlign: 'center',
    marginTop: '-20%',
    marginBottom: 15,
    color: '#ffffff'
  },

  data2: {
    backgroundColor:'#800080',
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginHorizontal: 70,
    borderRadius: 5,
    elevation:7,
    fontWeight: 'bold',
    width: 170,
    alignItems:'center', 
    alignContent:'center',
    fontSize: 18,
    textAlign: 'center',
    marginTop: '-12%',
    marginBottom: 15,
    color: '#ffffff'
  },

  text: {
    textAlign:'center', 
    fontWeight:'bold', 
    fontSize:15, 
    elevation:7,
    fontSize: 18,
    color: '#000000'
  },

  text1: {
    marginTop: 20,
    marginBottom: 10,
    textAlign:'center', 
    fontWeight:'bold', 
    fontSize:15, 
    elevation:7,
    fontSize: 18,
    color: '#000000'
  },

  text2: {
    textAlign: 'justify', 
    fontWeight:'bold',
    color: '#000000',
    fontSize:15, 
    elevation:7,
    fontSize: 18,
    marginTop: '-1%',
  },

  text3: {
    textAlign: 'justify', 
    fontWeight:'bold',
    color: '#000000',
    fontSize:15, 
    elevation:7,
    fontSize: 18,
    marginTop: '-5%',
    marginBottom: '-5%',
  },

  ket: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginHorizontal: 30,
    marginTop: 25,
    borderRadius: 10,
    justifyContent: 'center', 
    alignItems: 'stretch', 
    fontWeight: 'bold',
    backgroundColor: '#DDA0DD',
    elevation:7,
    marginBottom: 30,
  },

  user: {
    paddingVertical: 40,
    paddingHorizontal: 20,
    marginHorizontal: 30,
    borderRadius: 10,
    justifyContent: 'center', 
    alignItems: 'stretch', 
    fontWeight: 'bold',
    backgroundColor:'#DDA0DD',
    elevation:7,
    marginBottom: 30,
    marginTop: 45,
  },

  user1: {
    width: 310,
    height: 100,
    marginLeft: 20, 
    marginBottom: 10,
    marginTop: 10,
  },

  user2: {
    marginLeft: 20, 
    marginBottom: 100,
    marginTop: '-50%',
    backgroundColor: '#ffff'
  },

  modal1: {
    height: 250,
    marginBottom: 220,
    marginLeft: 20,
    marginRight: 20,
    backgroundColor: "#DA70D6",
    borderRadius: 10,
    justifyContent: 'center',
  },

  login: {
    width: 50,
    height: 20,
    color: '#ff0000',
    fontSize: 15,
    marginLeft: 115,
    marginTop: 29,
    elevation: 7,
    fontWeight: 'bold',
  },

  inputtext1: {
    backgroundColor: '#DA70D6',
    width: 120,
    height: 25,
    paddingVertical: 5,
    borderRadius: 15,
    borderWidth: 1,
    elevation:7,
    marginTop: 18,
    marginLeft: 140,
    marginBottom: 5,
  },

  masuk: {
    backgroundColor:'#7FB5FF',
    width: 60,
    height: 25,
    marginTop: '-9%',
    borderRadius: 10,
    marginLeft: 270,
    elevation:7,
    fontWeight: 'bold',
  },

  x: {
    marginTop: '-15%',
    marginLeft: 335,
  }

});
