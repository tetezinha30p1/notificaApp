import { Dimensions, StyleSheet } from "react-native";
import { themas } from "../../global/themes";



export const style = StyleSheet.create({

    container:{
        flex:1,
        alignItems:'center',
        justifyContent:'center'
    },
    boxTop:{
        height:50,
        width:'100%',
        alignItems:'center',
        justifyContent:'center'
    },
    boxBottom:{
        height:100,
        width:'100%',
        alignItems:'center',
    },
    logo:{
        width:80,
        height:100,

    },
    text:{
        height:400,
        fontWeight:'bold',
        fontSize:25
    },
    button:{
        width:250,
        height:50,
        alignItems:'center',
        justifyContent:'center',
        backgroundColor:themas.colors.primary,
        borderRadius:40,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.30,
        shadowRadius: 4.65,

        elevation: 8,
    },
    textButton:{
        fontSize:16,
        color:themas.colors.secondary,
        fontWeight:'bold'
    }
})
