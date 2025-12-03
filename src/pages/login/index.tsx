import React from "react";
import {
    Text,
    View,
    Image,
    TextInput,
    TouchableOpacity
 } from 'react-native';

 import { style } from "./styles";
 import Logo from '../../assets/logo.png'

export default function Login (){

    function getLogin(){
    try{
    console.log('Entrando...')
    }
    catch (error){
        console.log(error)
    }
    }
    return (
        <View style={style.container}>
                <View style={style.boxTop}>
                    <Image
                        source={Logo}
                        style={style.logo}
                        
                    />
                    <Text style={style.text}>NotificaAPP</Text>
                </View>
             
                <View style={style.boxBottom}>
                    <TouchableOpacity style={style.button} onPress={()=>getLogin()}>
                        <Text style={style.textButton}>ENTRAR</Text>
                    </TouchableOpacity>
                </View>
        </View>
    )
}