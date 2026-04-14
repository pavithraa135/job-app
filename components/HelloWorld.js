import { View, Text, Image, StyleSheet } from 'react-native'
import React from 'react'
import { FlatList } from 'react-native'

export default function HelloWorld(){

    const data = ['React','React Native','UI/UX']

    const users = [
        {id:101,name:"user1",age:32},
        {id:102,name:"user2",age:30},
        {id:103,name:"user3",age:33},
    ]

    return(
        <View style={styles.container}>

            <Text style={styles.title}>HelloWorld</Text>

            <Image 
                source={require('../assets/favicon.png')}
                style={styles.image}
            />

            {/* Table Header */}
            <View style={styles.row}>
                <Text style={styles.header}>ID</Text>
                <Text style={styles.header}>Name</Text>
                <Text style={styles.header}>Age</Text>
            </View>

            {/* Table Rows */}
            <FlatList
                data={users}
                keyExtractor={(item)=>item.id.toString()}
                renderItem={({item}) => (
                    <View style={styles.row}>
                        <Text style={styles.cell}>{item.id}</Text>
                        <Text style={styles.cell}>{item.name}</Text>
                        <Text style={styles.cell}>{item.age}</Text>
                    </View>
                )}
            />

        </View>
    )
}

const styles = StyleSheet.create({

    container:{
        padding:20
    },

    title:{
        fontSize:20,
        fontWeight:'bold',
        marginBottom:10
    },

    image:{
        width:100,
        height:100,
        marginBottom:20
    },

    row:{
        flexDirection:'row',
        borderBottomWidth:1,
        borderColor:'#aaa'
    },

    header:{
        flex:1,
        fontWeight:'bold',
        padding:10,
        backgroundColor:'#00bcd4',
        color:'white',
        textAlign:'center'
    },

    cell:{
        flex:1,
        padding:10,
        textAlign:'center'
    }

})