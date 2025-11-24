import React, { Component } from 'react';
import { View, Text, StatusBar, TouchableOpacity, TextInput, StyleSheet, Alert, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import DatePicker from 'react-native-date-picker';

class AkunBaru extends Component {
  constructor(props) {
    super(props);
    this.state = {
      namadepan: '',
      namabelakang: '',
      username: '',
      date: new Date(),
      sandi: '',
      konfirsandi: '',
      ponsel: '',
      gmail: '',
      password: '',
      password1: '',
      hidePassword: true,
      hidePassword1: true,
    };
  }

  togglePasswordVisibility = () => {
    this.setState((prevState) => ({
      hidePassword: !prevState.hidePassword,
    }));
  };

  togglePasswordVisibility1 = () => {
    this.setState((prevState) => ({
      hidePassword1: !prevState.hidePassword1,
    }));
  };


  render() {
    const { hidePassword } = this.state;
    const { hidePassword1 } = this.state;
    const { date } = this.state;
    const formattedDate = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;

    return (
      <View style={{ flex: 1 }}>
        <StatusBar barStyle="light-content" backgroundColor="#000000" />

        <ScrollView>
          <View style={tampilan.background}>
            <View style={tampilan.backlogin}>
              <View>
                <Text style={tampilan.text1}>Nama</Text>

                <TextInput
                  value={this.state.namadepan}
                  style={tampilan.inputtext2}
                  onChangeText={(value) => this.setState({ namadepan: value })}
                  placeholder="nama depan"
                  keyboardType="ascii-capable"
                />

                <TextInput
                  value={this.state.namabelakang}
                  style={tampilan.inputtext3}
                  onChangeText={(value) => this.setState({ namabelakang: value })}
                  placeholder="nama belakang"
                  keyboardType="ascii-capable"
                />

                <Text style={tampilan.text1}>Username</Text>

                <TextInput
                  value={this.state.username}
                  style={tampilan.inputtext1}
                  onChangeText={(value) => this.setState({ username: value })}
                  placeholder="Masukkan username"
                  keyboardType="ascii-capable"
                />

                <Text style={tampilan.text1}>Tempat Tanggal Lahir</Text>
                <DatePicker
                  date={this.state.date}
                  onDateChange={(selectedDate) => {
                    const currentDate = selectedDate || date;
                    this.setState({ date: currentDate });
                  }}
                  mode="date"
                  style={tampilan.datePicker}
                  textColor="#000000"
                  androidVariant="nativeAndroid"
                />

                <Text style={tampilan.text1}>Kata Sandi</Text>

                <TextInput
                  value={this.state.password}
                  style={tampilan.inputtext1}
                  onChangeText={(value) => this.setState({ password: value })}
                  placeholder="Masukkan kata sandi"
                  keyboardType="ascii-capable"
                  secureTextEntry={hidePassword}
                />
                <TouchableOpacity onPress={this.togglePasswordVisibility}>
                  <Icon name={hidePassword ? 'eye-slash' : 'eye'} style={tampilan.passwordToggleIcon} size={20} color="#777" />
                </TouchableOpacity>


                <Text style={tampilan.text1}>Konfirmasi Kata Sandi</Text>

                <TextInput
                  value={this.state.password1}
                  style={tampilan.inputtext1}
                  onChangeText={(value) => this.setState({ password1: value })}
                  placeholder="Masukkan kata sandi lagi"
                  keyboardType="ascii-capable"
                  secureTextEntry={hidePassword1}
                />
                <TouchableOpacity onPress={this.togglePasswordVisibility1}>
                  <Icon name={hidePassword1 ? 'eye-slash' : 'eye'} style={tampilan.passwordToggleIcon} size={20} color="#777" />
                </TouchableOpacity>

                <Text style={tampilan.text1}>Ponsel / WhatsApp</Text>

                <TextInput
                  value={this.state.ponsel}
                  style={tampilan.inputtext1}
                  onChangeText={(value) => this.setState({ ponsel: value })}
                  placeholder="+62"
                  keyboardType="ascii-capable"
                />

                <Text style={tampilan.text1}>Alamat Email</Text>

                <TextInput
                  value={this.state.gmail}
                  style={tampilan.inputtext1}
                  onChangeText={(value) => this.setState({ gmail: value })}
                  placeholder="@gmail.com"
                  keyboardType="ascii-capable"
                />

                <View style={{ flexDirection: 'row', marginTop: '-5%' }}>
                  <Text style={{ color: '#000000', marginTop: 10 }}>sudah punya akun?</Text>
                  <TouchableOpacity onPress={() => this.props.navigation.pop()}>
                    <Text style={tampilan.login}>Login</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          <View style={{ backgroundColor: '#DA70D6' }}>
            <TouchableOpacity style={tampilan.masukkontainer} onPress={() => this.props.navigation.pop()}>
              <Text style={tampilan.masuk}>   KEMBALI   </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={tampilan.masukkontainer1}
              onPress={() =>
                Alert.alert('PERINGATAN!', 'Apakah data yang anda input sudah benar?', [
                  {
                    text: 'TIDAK',
                    onPress: () => console.log('DATA BELUM DIINPUT'),
                    style: 'cancel',
                  },
                  {
                    text: 'YA',
                    onPress: () => this.props.navigation.pop(),
                  },
                ])
              }
            >
              <Text style={tampilan.masuk1}>KONFIRMASI</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    );
  }
}


const tampilan = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#DA70D6',
  },
  inputtext1: {
    backgroundColor: '#ffffff',
    width: 280,
    marginBottom: 10,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 7,
    borderWidth: 1,
    elevation: 7,
  },
  inputtext2: {
    backgroundColor: '#ffffff',
    width: 130,
    marginBottom: 10,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 7,
    borderWidth: 1,
    elevation: 7,
  },
  inputtext3: {
    backgroundColor: '#ffffff',
    width: 130,
    marginBottom: 10,
    marginTop: '-18%',
    marginHorizontal: 150,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 7,
    borderWidth: 1,
    elevation: 7,
  },
  text1: {
    color: '#000000',
    fontWeight: 'bold',
    fontSize: 15,
  },
  login: {
    color: '#ff0000',
    fontSize: 13,
    marginLeft: 5,
    marginTop: 10,
    elevation: 7,
    fontWeight: 'bold',
  },
  backlogin: {
    backgroundColor: '#ffffff',
    alignContent: 'center',
    marginTop: 40,
    marginBottom: 30,
    borderRadius: 20,
    width: 360,
    paddingVertical: 30,
    paddingHorizontal: 40,
    elevation: 7,
  },
  masukkontainer: {
    paddingVertical: 15,
    paddingHorizontal: 18,
    borderRadius: 30,
    flexDirection: 'row',
  },
  masuk: {
    backgroundColor: '#7FB5FF',
    paddingVertical: 10,
    paddingHorizontal: 40,
    marginHorizontal: 8,
    borderRadius: 5,
    alignItems: 'flex-start',
    elevation: 7,
    flexDirection: 'row',
    fontWeight: 'bold',
  },
  masukkontainer1: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginVertical: 10,
    marginHorizontal: 50,
    marginBottom: '-5%',
    borderRadius: 30,
    flexDirection: 'row',
    backgroundColor: '#DA70D6',
  },
  masuk1: {
    backgroundColor: '#7FB5FF',
    paddingVertical: 10,
    paddingHorizontal: 40,
    marginHorizontal: 146,
    borderRadius: 5,
    width: 170,
    marginTop: '-29%',
    marginBottom: 40,
    alignItems: 'flex-start',
    flexDirection: 'row',
    elevation: 7,
    fontWeight: 'bold',
  },

  passwordToggleIcon: {
    marginTop: -40,
    marginLeft: 245,
  },
  datePicker: {
    marginBottom: 10,
    width: 280,
    borderRadius: 7,
    borderWidth: 1,
    elevation: 7,
    backgroundColor: '#ffffff',
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
});

export default AkunBaru;
