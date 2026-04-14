import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';

export default function Profile({ user }) {

  const [resume, setResume] = useState(null);

  // 🔥 CORRECT FILE PICKER FUNCTION
  const handleUpload = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf',
        copyToCacheDirectory: true
      });

      // ✅ VERY IMPORTANT FIX
      if (result.canceled) {
        return; // user cancelled → do nothing
      }

      const file = result.assets[0];

      setResume(file);
      alert("Resume Uploaded Successfully!");

    } catch (error) {
      console.log(error);
      alert("Error selecting file");
    }
  };

  return (

    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/847/847969.png' }}
          style={styles.avatar}
        />

        <Text style={styles.name}>Pavithraa</Text>
        <Text style={styles.role}>Software Developer</Text>
      </View>

      {/* DETAILS */}
      <View style={styles.card}>

        <Text style={styles.label}>Username</Text>
        <Text style={styles.value}>Pavithraa</Text>

        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{user}</Text>

        <Text style={styles.label}>Department</Text>
        <Text style={styles.value}>Engineering</Text>

        <Text style={styles.label}>Location</Text>
        <Text style={styles.value}>India</Text>

      </View>

      {/* 🔥 RESUME SECTION */}
      <View style={styles.resumeSection}>

        <Text style={styles.label}>Resume</Text>

        <TouchableOpacity style={styles.uploadBtn} onPress={handleUpload}>
          <Text style={styles.uploadText}>Upload Resume</Text>
        </TouchableOpacity>

        {/* SHOW FILE NAME */}
        {resume && (
          <Text style={styles.fileName}>
            📄 {resume.name}
          </Text>
        )}

      </View>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#e3f2fd',
    padding: 20
  },

  header: {
    alignItems: 'center',
    marginBottom: 20
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0d47a1'
  },

  role: {
    fontSize: 16,
    color: '#555'
  },

  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 4
  },

  label: {
    fontWeight: 'bold',
    marginTop: 10,
    color: '#555'
  },

  value: {
    fontSize: 16,
    marginTop: 2
  },

  resumeSection: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    elevation: 4
  },

  uploadBtn: {
    marginTop: 10,
    backgroundColor: '#00bcd4',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center'
  },

  uploadText: {
    color: '#fff',
    fontWeight: 'bold'
  },

  fileName: {
    marginTop: 10,
    color: '#333'
  }

});