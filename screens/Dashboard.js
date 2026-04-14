import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from 'react-native';

export default function Dashboard({ user, navigation }) {

  const jobs = [
    {
      id: '1',
      title: 'Frontend Developer',
      company: 'Google',
      location: 'Bangalore',
      salary: '₹12 LPA',
      logo: 'https://res.cloudinary.com/djb4ojepz/image/upload/q_auto/f_auto/v1776055919/1280px-Google_Chrome_icon__28February_2022_29.svg_sttxg5.png'
    },
    {
      id: '2',
      title: 'React Native Developer',
      company: 'Infosys',
      location: 'Chennai',
      salary: '₹10 LPA',
      logo: 'https://res.cloudinary.com/djb4ojepz/image/upload/q_auto/f_auto/v1776055991/Infosys_Logo_mvgheg.jpg'
    },
    {
      id: '3',
      title: 'UI/UX Designer',
      company: 'TCS',
      location: 'Hyderabad',
      salary: '₹8 LPA',
      logo: 'https://res.cloudinary.com/djb4ojepz/image/upload/q_auto/f_auto/v1776055961/TCS_Colour_hhk4iu.jpg'
    },
    {
      id: '4',
      title: 'Backend Developer',
      company: 'Amazon',
      location: 'Pune',
      salary: '₹15 LPA',
      logo: 'https://res.cloudinary.com/djb4ojepz/image/upload/q_auto/f_auto/v1776056010/31epF-8N9LL_pfsspq.png'
    }
  ];

  return (
    <View style={styles.container}>

      <Text style={styles.welcome}>Welcome, Pavithraa</Text>

      <FlatList
        data={jobs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (

          <View style={styles.card}>

            <View style={styles.row}>
              <Image source={{ uri: item.logo }} style={styles.logo} />
              <View>
                <Text style={styles.jobTitle}>{item.title}</Text>
                <Text style={styles.company}>{item.company}</Text>
              </View>
            </View>

            <Text>Location: {item.location}</Text>
            <Text style={styles.salary}>Salary: {item.salary}</Text>

            <TouchableOpacity
              style={styles.applyBtn}
              onPress={() => navigation.navigate('JobDetails', { job: item })}
            >
              <Text style={styles.applyText}>View Details</Text>
            </TouchableOpacity>

          </View>

        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  welcome: { fontSize: 24, fontWeight: 'bold' },
  card: { backgroundColor: '#fff', padding: 15, marginVertical: 10, borderRadius: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  logo: { width: 50, height: 50, resizeMode: 'contain', marginRight: 10 },
  jobTitle: { fontWeight: 'bold' },
  salary: { color: 'green' },
  applyBtn: { backgroundColor: '#00bcd4', padding: 10, marginTop: 10, borderRadius: 8 },
  applyText: { color: '#fff', textAlign: 'center' }
});