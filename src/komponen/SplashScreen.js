import React, { Component } from 'react'
import { View, Text, Image, StatusBar, TouchableOpacity } from 'react-native';
import {StackActions} from '@react-navigation/native';

class SplashScreen extends Component {
    constructor(props){
        super(props);
        this.state = {};
    }

    componentDidMount() {
        setTimeout(() => {
            this.props.navigation.dispatch(StackActions.replace('bb'));
        }, 5000);
    }
    render(){
        return(
            <View style={{flex:1}}>
            <StatusBar barStyle="light-content" backgroundColor="#000000"/>
            

            <View 
            style={{flex:1, justifyContent: 'center', alignItems:'center', backgroundColor:'#DDA0DD'}}>

             <Text
                style={{        
                    backgroundColor:'purple',
                    paddingVertical: 5,
                    paddingHorizontal: 10,
                    marginHorizontal: 70,
                    marginRight: 220,
                    borderRadius: 5,
                    elevation:7,
                    fontWeight: 'bold',
                    width: 150,
                    alignItems:'center', 
                    alignContent:'center',
                    fontSize: 25,
                    textAlign: 'center',
                    marginTop: '-5%',
                    marginBottom: 15,
                    color: '#ffffff'
                }}>Skin Guard</Text>
                
            <Text
                style={{        
                    paddingVertical: 5,
                    paddingHorizontal: 10,
                    marginHorizontal: 50,
                    borderRadius: 5,
                    fontWeight: 'bold',
                    width: 390,
                    alignItems:'center', 
                    alignContent:'center',
                    fontSize: 20,
                    textAlign: 'center',
                    marginTop: '-5%',
                    marginBottom: 15,
                    color: '#000000',
                    fontStyle:'italic',
                }}>"Take Care And Love Your Skin"</Text>
                
            </View>
            

               
            </View>
        );
    }
}

export default SplashScreen;