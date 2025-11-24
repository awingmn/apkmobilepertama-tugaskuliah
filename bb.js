import React, { useState, useEffect } from 'react';
import { View, Text, StatusBar, TouchableOpacity, TextInput, StyleSheet, Alert, BackHandler, Image, Linking } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import Modal from 'react-native-modal';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Bb = () => {
  const navigation = useNavigation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const [hidePassword, setHidePassword] = useState(true);

  const setData = async () => {
    if (username.length == 0) {
      Alert.alert('PERINGATAN!', 'Masukkan username terlebih dahulu')
    } else {
       try {
        await AsyncStorage.setItem('name', username);
    } catch (error) {
      console.log(error);
    }

    if (password.length == 0) {
      Alert.alert('PERINGATAN!', 'Masukkan password terlebih dahulu')
    } else {
       try {
        await AsyncStorage.setItem('pass', password);
        navigation.navigate('Home');
    } catch (error) {
      console.log(error);
    }
  }
}}

  const togglePasswordVisibility = () => {
    setHidePassword(!hidePassword);
  };

  const jikaKembali = () => {
    Alert.alert('PERINGATAN!', 'Apakah Mau Keluar Aplikasi?', [
      {
        text: 'Tidak',
        onPress: () => null,
        style: 'cancel',
      },
      {
        text: 'Iya',
        onPress: () => BackHandler.exitApp(),
      },
    ]);
    return true;
  };

  useEffect(() => {
    const BackHandlerEvent = BackHandler.addEventListener('hardwareBackPress', jikaKembali);
    return () => {
      BackHandlerEvent.remove();
    };
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      <View style={tampilan.background}>
        <Text style={tampilan.guard}>Skin Guard</Text>
        <Text style={tampilan.take}>"Take Care And Love Your Skin"</Text>

        <View style={tampilan.backlogin}>
          <View>
            <Text style={tampilan.text1}>Username</Text>

            <TextInput
              value={username}
              style={tampilan.inputtext1}
              onChangeText={(value) => setUsername(value)}
              placeholder="Masukkan Username"
              keyboardType="ascii-capable"
            />

            <Text style={tampilan.text1}>Password</Text>

            <View style={tampilan.passwordContainer}>
              <TextInput
                value={password}
                style={tampilan.inputtext1}
                onChangeText={(value) => setPassword(value)}
                placeholder="Masukkan Password"
                keyboardType="ascii-capable"
                secureTextEntry={hidePassword}
              />
              <TouchableOpacity onPress={togglePasswordVisibility}>
                <Icon name={hidePassword ? 'eye-slash' : 'eye'} style={tampilan.passwordToggleIcon} size={20} color="#777" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={tampilan.textlupa}
              onPress={() => Alert.alert('GAGAL:(', 'mohon maaf, untuk saat ini layanan ini belum tersedia')}
            >
              <Text style={tampilan.textlupa}>Lupa Password?</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={tampilan.masukkontainer}>
          <TouchableOpacity onPress={() => navigation.navigate('AkunBaru')}>
            <Text style={tampilan.masuk}>BUAT AKUN</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={setData}>
            <Text style={tampilan.masuk}>MASUK</Text>
          </TouchableOpacity>
        </View>

        <Text style={tampilan.textlgdn}>Atau Login Dengan</Text>

        <TouchableOpacity
          style={tampilan.backgog}
          onPress={() => Linking.openURL('https://accounts.google.com/v3/signin/identifier?dsh=S-318737154%3A1686966368722789&hl=id&ifkv=Af_xneFPExzWARXBrWT1c__b-KH1QSo2L0e3T233W0r773IePp_c8WcDSwlfrg94tFVkfqA2U2c_Iw&flowName=GlifWebSignIn&flowEntry=ServiceLogin')}>
          <Image source={require('./src/images/google.png')} style={tampilan.gog} />
          <View style={tampilan.textbackgog}>
            <Text style={tampilan.textgog}>Login dengan Google</Text>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={tampilan.backfb}
          onPress={() => Linking.openURL('https://id-id.facebook.com/')}>
          <Image source={require('./src/images/facebook.png')} style={tampilan.gog} />
          <View style={tampilan.textbackgog}>
            <Text style={tampilan.textgog}>Login dengan Facaebook</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}


const tampilan = StyleSheet.create({
    guard: {
        backgroundColor:'purple',
        paddingVertical: 5,
        paddingHorizontal: 10,
        marginHorizontal: 90,
        marginRight: 220,
        borderRadius: 5,
        elevation:7,
        fontWeight: 'bold',
        width: 145,
        alignItems:'center', 
        alignContent:'center',
        fontSize: 24,
        textAlign: 'center',
        marginTop: '-5%',
        marginBottom: 15,
        color: '#ffffff',
    },
    take: {
        paddingVertical: 5,
        paddingHorizontal: 10,
        marginHorizontal: 50,
        borderRadius: 5,
        fontWeight: 'bold',
        width: 300,
        alignItems:'center', 
        alignContent:'center',
        fontSize: 18,
        textAlign: 'center',
        marginTop: '-5%',
        marginBottom: 15,
        color: '#000000',
        fontStyle:'italic',
    },
    background: {
        flex:1, 
        justifyContent: 'center', 
        alignItems:'center', 
        backgroundColor:'#DA70D6'
    },
    inputtext1: {
        backgroundColor: '#ffffff',
        width: 220,
        paddingVertical: 5,
        borderRadius: 15,
        borderWidth: 1,
        elevation:7,
        marginTop: 5,
        marginBottom: 5,
    },
    text1: {
        color:'#000000',
        fontWeight:'bold',
        fontSize: 15,
    },
    textlupa: {
        color: '#FF0000',
        fontSize: 13,
        marginTop: 2,
        textAlign: 'right',
    },
    textlgdn: {
        color: '#ffffff',
        fontSize: 14,
        marginTop: 10,
        marginBottom: 5,
        textAlign: 'right',
    },
    backlogin: {
        backgroundColor: '#ffffff',
        alignContent: 'center',
        marginTop: 10,
        borderRadius: 30,
        width: 300,
        paddingVertical: 30,
        paddingHorizontal: 40,
        elevation: 7,
    },
    masukkontainer: {
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderRadius: 30,
        flexDirection: 'row',
        fontWeight: 'bold',
    },
    masuk: {
        backgroundColor:'#7FB5FF',
        marginTop: 20,
        paddingVertical: 10,
        paddingHorizontal: 40,
        marginHorizontal: 8,
        borderRadius: 30,
        alignItems: 'flex-start',
        elevation:7,
        fontWeight: 'bold',
    },
    akun: {
        backgroundColor:'#7FB5FF',
        paddingVertical: 10,
        paddingHorizontal: 35,
        marginHorizontal: 15,
        borderRadius: 5,
        alignItems: 'flex-start',
        elevation:7,
        fontWeight: 'bold',
    },
    gog: {
        width: 25,
        height: 25,
    },
    backgog: {
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignContent: 'center',
        marginTop: 10,
        paddingVertical: 5,
        paddingHorizontal: 15,
        borderRadius: 6,
        flexDirection: 'row',
        borderRadius: 30,
    },
    textbackgog: {
        justifyContent: 'center',
        alignItems: 'center'
    },
    textgog: {
        paddingHorizontal: 5,
        fontWeight: 'bold',
        fontSize: 15,
        marginRight: 15,
        marginLeft: 10,
    },

    backfb: {
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignContent: 'center',
        marginTop: 10,
        paddingVertical: 5,
        paddingHorizontal: 5,
        borderRadius: 6,
        flexDirection: 'row',
        borderRadius: 30,
    },

    passwordToggleIcon: {
        marginTop: -35,
        marginLeft: 180,
    }

});
export default Bb