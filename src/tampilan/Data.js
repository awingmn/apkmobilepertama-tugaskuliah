import React, {useState, useEffect} from "react";
import { View, Text, TouchableOpacity, FlatList, TextInput, SafeAreaView, StyleSheet } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';
import {StackActions} from '@react-navigation/native';

const Macam = (props) => {
  const [filterData, setfilterData] = useState([]);
  const [masterData, setmasterData] = useState([]);
  const [search, setsearch] = useState('');

  useEffect(() => {
    fetchPost();
    return () => {

    }
  }, [])

  const fetchPost = () => {
    const jj = 'http://192.168.109.55:3000/Penyakit_Kulit';
    fetch(jj)
    .then((response) => response.json())
    .then((responseJson) => {
      setfilterData(responseJson);
      setmasterData(responseJson);
    }).catch((error) => {
      console.error(error);
    })
  }

  const searchFilter = (text) => {
    if (text) {
      const newData = masterData.filter((item) => {
        const itemData = item.Gejala ?
                  item.Gejala.toUpperCase()
                  : ''.toUpperCase();

                  item.Penyebab ?
                  item.Penyebab.toUpperCase()
                  : ''.toUpperCase();                 
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setfilterData(newData);
      setsearch(text);
    } else {
      setfilterData(masterData);
      setsearch(text);
    }
  }

  const ItemView = ({item}) => {
    return (
      <Text style={styles.itemStyle}>
        {item.Nama_Penyakit}{'. '}{item.Gejala.toUpperCase()}{'. '}{item.Penyebab.toUpperCase()}
      </Text>
    )
  }

  const ItemSeparatorView = () => {
    return (
      <View style={{height: 0.5, width: '100%', backgroundColor: '#c8c8c8'}}/>
    )
  }

  return (
    <View style={{flex: 1, backgroundColor: '#DA70D6'}}>
    <SafeAreaView style={{ flex: 1}}>
      <View style={styles.container}>
      <View style={{
      backgroundColor: 'purple',
      paddingVertical: 20,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 3,
    }}>
      <Text style={{color: '#ffffff', fontWeight: 'bold', fontSize: 20}}>
        DIAGNOSA
      </Text>
    </View>
      <Text style={styles.title1}>Silahkan input data gejala sesuai dengan yang anda alami</Text>
      <TextInput style={styles.textinputs}
        value={search}
        placeholder="cari info penyakit kulit"
        underlineColorAndroid="transparent"
        onChangeText={(text) => searchFilter(text)}
      />
      <FlatList
      data={filterData}
      keyExtractor={(item, index) => index.toString()}
      ItemSeparatorComponent={ItemSeparatorView}
      renderItem={ItemView}
      />
      </View>
    </SafeAreaView>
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
          <Icon name="file-tray-full" size={25} color="#000" />
          <Text style={{color: '#000'}}>Diagnosa</Text>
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
  const styles = StyleSheet.create({
  container: {
    backgroundColor: 'skyblue',
  },
  itemStyle: {
    padding: 15,
    textAlign: 'justify',
    color: 'black',
    fontSize: 18
  },
  title1: {
    textAlign: 'justify',
    marginTop: 25,
    paddingLeft: 20,
    paddingRight: 20,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
  },
  textinputs: {
    height: 50,
    borderWidth: 1,
    paddingLeft: 20,
    margin: 5,
    borderColor: '#009688',
    backgroundColor: 'white'
  }
});

  export default Macam;