import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';

export default function CustomDrawer({ navigation, user, name, logout }) {

    return (
        <DrawerContentScrollView contentContainerStyle={{ flex: 1 }}>

            {/* 🔵 HEADER */}
            <View style={styles.header}>
                <Image
                    source={{ uri: 'https://cdn-icons-png.flaticon.com/512/847/847969.png' }}
                    style={styles.avatar}
                />

                <Text style={styles.name}>{name}</Text>
                <Text style={styles.email}>{user}</Text>

            </View>

            {/* 📋 MENU */}
            <View style={styles.menu}>

                <Text style={styles.section}>JOB SEARCH</Text>

                <CardItem label="Dashboard" onPress={() => navigation.navigate('Dashboard')} />
                <CardItem label="Search Jobs" />
                <CardItem label="Applied Jobs" onPress={() => navigation.navigate('AppliedJobs')} />
                <CardItem label="Saved Jobs" />

                <Text style={styles.section}>MY ACCOUNT</Text>

                <CardItem label="My Profile" onPress={() => navigation.navigate('Profile')} />
                <CardItem label="Notifications" />
                <CardItem label="Settings" />

            </View>

            {/* 🚪 LOGOUT */}
            <TouchableOpacity style={styles.logout} onPress={logout}>
                <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>

        </DrawerContentScrollView>
    );
}

const CardItem = ({ label, onPress }) => (
    <TouchableOpacity style={styles.card} onPress={onPress}>
        <Text style={styles.cardText}>{label}</Text>
    </TouchableOpacity>
);

const styles = StyleSheet.create({

    header: {
        backgroundColor: '#0d1b2a',
        padding: 20,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20
    },

    avatar: {
        width: 70,
        height: 70,
        borderRadius: 35,
        marginBottom: 10
    },

    name: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold'
    },

    email: {
        color: '#ccc'
    },

    viewProfile: {
        color: '#4fc3f7',
        marginTop: 5
    },

    menu: {
        padding: 15
    },

    section: {
        marginTop: 15,
        marginBottom: 8,
        color: '#888',
        fontWeight: 'bold'
    },

    card: {
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 10,
        marginBottom: 10,
        elevation: 3
    },

    cardText: {
        fontSize: 16
    },

    logout: {
        marginTop: 'auto',
        padding: 20
    },

    logoutText: {
        color: 'red',
        fontWeight: 'bold',
        fontSize: 16
    }

});