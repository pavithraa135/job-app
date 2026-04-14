import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function Login({ onLogin }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 🔥 YOUR CUSTOM USERS
  const users = [
    { email: "spavithraa@gmail.com", password: "1234" }
  ];

  const handleLogin = async () => {

    if (email === "" || password === "") {
      alert("Please enter email and password");
      return;
    }

    // ✅ STEP 1: CHECK LOCAL USERS FIRST
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      alert("Login Successful");
      onLogin(email);
      return; // 🔥 stop here, don't call API
    }

    // ✅ STEP 2: API LOGIN (your existing code)
    try {

      const response = await fetch("https://reqres.in/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "pub_6aa21aaec4533eb97e7d502e39c02120bdc58bb2cb3df3e93f402a1a0c493e64"
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
      });

      const data = await response.json();

      console.log("API Response:", data);

      if (data.token) {
        alert("Login Successful");
        onLogin(email);
      }
      else {
        alert(data.error || "Login Failed");
      }

    }
    catch (error) {
      console.log(error);
      alert("Error connecting to server");
    }

  }

  return (

    <View style={styles.container}>

      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#e0f7fa'
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    marginBottom: 15,
    paddingHorizontal: 15,
    backgroundColor: '#fff'
  },

  button: {
    backgroundColor: '#00bcd4',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  }

});