import React, {Component} from 'react';
import {
  Text,
  View,
  StatusBar,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
  Alert,
  BackHandler,
} from 'react-native';
class Input extends Component {
  BackHandler: any;
  constructor(props: {} | Readonly<{}>) {
    super(props);
    this.state = {
      header: 'FORM MAHASISWA',
      value: true,
      username: '',
    };
  }
  render() {
    return (
      <ScrollView style={tampilan.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#A23980" />

        {/* <View style={tampilan.headcop}>
          <Text style={{color: '#ffffff', fontWeight: 'bold', fontSize: 18}}>
            {this.state.header}
          </Text>
        </View> */}

        <TouchableOpacity
          style={tampilan.kontainergambar}
          onPress={() => console.log('Hello')}>
          {/* <Image
          source={require('./src/images/Gambar1.jpg')}
          style={tampilan.gambar}
          /> */}
        </TouchableOpacity>
        <TouchableOpacity
          style={tampilan.kontainergambar}
          onPress={() =>
            Alert.alert('Gambar', 'Development', [
              {
                text: 'Batal',
                onPress: () => console.log('Batalkan'),
                style: 'cancel',
              },
              {
                text: 'OK',
                onPress: () => console.log('OKOK'),
              },
            ])
          }>
          <Image source={require('../images/a.jpg')} style={tampilan.gambar} />

          <Image source={require('../images/aaa.jpg')} style={tampilan.gambar} />
        </TouchableOpacity>

        <View style={tampilan.background}>

          <Image
            source={require('../images/maxresdefault.jpg')}
            style={tampilan.fotokalian}
          />

               <Text>Aswin Mulyo Nugroho</Text>
        <Text>085225475885</Text>
        </View>
        <View style={tampilan.background}>

          <Image
            source={require('../images/maxresdefault.jpg')}
            style={tampilan.fotokalian}
          />

               <Text>Aswin Mulyo Nugroho</Text>
        <Text>085225475885</Text>
        </View>

        <View style={tampilan.containerbutton}>
          <TouchableOpacity style={tampilan.button}>
            <Text style={tampilan.buttonteks}>Simpan</Text>
          </TouchableOpacity>

          <TouchableOpacity style={tampilan.button}>
            <Text style={tampilan.buttonteks}>Keluar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }
}

const tampilan = StyleSheet.create({
  button: {
    flexDirection: 'row',
    backgroundColor: 'black',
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
    backgroundColor: 'grey',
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
    backgroundColor: '#black',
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
    flexDirection: 'row',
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
    backgroundColor: '#234567',
  },
});
export default Input;
