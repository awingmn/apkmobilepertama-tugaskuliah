import React, {Component} from "react";
import {View, TextInput, TouchableOpacity, Text, FlatList} from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";

class Menu extends Component {
  constructor(props) {
    super(props);
    this.state = {
      text: '',
      data: [],
      index: '',
      editMode: false,
    };
  }

  componentDidMount() {
    this.getData();
  }

  create = (text) => {
    let data = this.state.data;

    data.push({item: text});

    this.setState({data});
    console.log('data', data);

    this.saveData(data);
  };

  saveData = async (data) => {
    try {
      await AsyncStorage.setItem('@database', JSON.stringify(data));
    } catch (e) {
      console.log('save error', e);
    }
    this.setState({});
  };

  getData = async () => {
    try {
      let value = await AsyncStorage.getItem('@database');
      value = JSON.parse(value);

      if (value !== null) {
        this.setState({data: value});
        console.log(value);
      }
    } catch (e) {
      console.log('get error', e);
    }
  };

  edit = () => {
    let data = this.state.data;

    data[this.state.index].item = this.state.text;

    this.setState({data, editMode: false, text: ''});
    this.saveData(data);
  };

  delete = () => {
    let data = this.state.data;
    data.splice(this.state.index, 1);

    this.setState({data});
    this.saveData(data);
  };

  render() {
    return (
      <View style={{flex: 1, backgroundColor: 'skyblue'}}>
        <TextInput style={{height: 40, borderColor: 'gray', borderWidth: 1, color: 'black'}}
        onChangeText={(text) => this.setState({text})}
        value={this.state.text}
        placeholder="Hari, Tanggal/Bulan/Tahun : Keterangan"
        />
        <TouchableOpacity style={{marginTop: 20}} onPress={() => this.state.editMode ? this.edit() : this.create(this.state.text)}>
          <Text style={{textAlign: "center", color: 'black'}}>Simpan</Text>
        </TouchableOpacity>
        <FlatList 
        data={this.state.data}
        renderItem={({item, index}) => (
          <TouchableOpacity style={{marginVertical: 10, backgroundColor: 'white', paddingVertical: 10, marginHorizontal: 10, paddingHorizontal: 10, borderRadius: 3, elevation: 3,}}
          onPress={() => this.setState({text: item.item, index, editMode: true})}>
          <View style={{flexDirection: 'row'}}>
          <View style={{flex: 1}}>
          <Text style={{color: 'black'}}>{index} | {item.item}</Text>
          </View>

           <TouchableOpacity style={{backgroundColor: 'crimson', paddingHorizontal: 10}}
           onPress={() => this.setState({index}, () => this.delete())}>
             <Text style={{color: '#fff'}}>X</Text>
           </TouchableOpacity>
          </View>
            
          </TouchableOpacity>
        )}
        // keyExtractor={{item} => item.id}
        />

        <TouchableOpacity style={{marginBottom: 20}}
        onPress={() => this.props.navigation.navigate('Tentang')}>
          <Text style={{textAlign: "center", color: 'black'}}>Kembali</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

export default Menu;