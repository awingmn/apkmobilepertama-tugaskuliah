 import React, {Component} from 'react';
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
} from 'react-native';
import {StackActions} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

const Diagnosa = (props) => {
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
        HELP CENTER
      </Text>
    </View>
      <ScrollView style={tampilan.container}>
        <StatusBar barStyle="light-content" backgroundColor="#000000"/>
        <View style={tampilan.ket}>
          <Text style={tampilan.text2}>    Banyak yang belum menyadari bahwa organ terbesar pada tubuh manusia adalah kulit—apakah kamu juga termasuk yang belum menyadarinya? Tak main-main, total berat kulit manusia dapat mencapai 16 hingga 20 persen dari total berat tubuhnya. Jika diurai pun, panjang kulit dapat mencapai 2 hingga 3 meter. Namun, bukan ukurannya yang masif saja yang membuatmu harus lebih peka dan rajin merawat kulit. Kulit sebagai organ terluar adalah garda terdepan yang melindungi tubuhmu dari berbagai bakteri dan virus yang dapat mengganggu kesehatan.</Text>
          <Text style={tampilan.text3}>         Aplikasi ini dibuat dengan harapan bisa membantu masyarakat dalam melakukan diagnosa dini tentang kesehatan kulitnya atau rasa sakit yang dirasaka pada daerah kulitnya.</Text>
        </View>

        <View style={tampilan.box}>
              <Text style={tampilan.data1}>BANTUAN</Text>
              <Text style={tampilan.text}>Jika Anda butuh bantuan,</Text>
              <Text style={tampilan.text}>silahkan hubungi Kami</Text>
              <Text style={tampilan.text1}>Kontak Kami :</Text>
              <View  style= {tampilan.kontainergambar}></View>
        <TouchableOpacity
            onPress={() => 
            Alert.alert('ADMIN 1','Nama : ASWIN MULYO NUGROHO                      NIM : 2103040118', [
                    {
                    text: 'OK',
                    onPress: () => console.log('admin 1'),
                    },
                    ] 
                    )}>
                    <Image
                    source={require('../images/admin.jpg')}
                    style={tampilan.gambar}
                  />
        </TouchableOpacity>

        <TouchableOpacity
            onPress={() => 
            Alert.alert('ADMIN 2','ABDUL MALIK FAJAR                                NIM : 2103040124',[
                    {
                    text: 'OK',
                    onPress: () => console.log('admin 2'),
                    },
                    ] 
                    )}>
                    <Image
                    source={require('../images/admin.jpg')}
                    style={tampilan.gambar1}
                  />
        </TouchableOpacity>
        <Text style={tampilan.klik}>*klik pada salah satu gambar</Text>
        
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
          <Text style={{color: '#fff'}}>Information</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{justifyContent: 'center', alignItems: 'center', flex: 1}}
           onPress={()=> props.navigation.dispatch(StackActions.replace('Diagnosa'))}>
          <Icon name="search" size={25} color="#000" />
          <Text style={{color: '#000'}}>Help Center</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{justifyContent: 'center', alignItems: 'center', flex: 1}}
          onPress={()=> props.navigation.dispatch(StackActions.replace('Tentang'))}>
          <Icon name="person" size={25} color="#fff" />
          <Text style={{color: '#fff'}}>User</Text>
        </TouchableOpacity>
      </View>
      </View>
    );
  };
export default Diagnosa;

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

  klik: {
    color: '#FF0000',
    marginTop: 10,
    marginBottom: '-2%',
    marginHorizontal: 20,
    elevation: 7,
    fontWeight: 'bold',
  },

  data1: {
    backgroundColor:'#7FB5FF',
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
    color: '#000000'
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
    marginTop: '5%',
    marginBottom: '5%',
  },

  ket: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginHorizontal: 30,
    marginTop: 30,
    borderRadius: 10,
    justifyContent: 'center', 
    alignItems: 'stretch', 
    fontWeight: 'bold',
    backgroundColor: '#DDA0DD',
    elevation:7,
    marginBottom: 50,
  },
});

