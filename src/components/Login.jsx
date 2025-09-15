import React, { useState } from "react";
import { View, Text, TextInput,StyleSheet, TouchableOpacity, Alert} from "react-native";
const Login = () => {
const [username,setUsername]=useState("");
const [password,setPassword]=useState("");
 const buttonPress=()=>{
   if(username===""||password===""){
   Alert.alert("Error", "Please enter both username and password");
   }
   else{
    if(username==="vaibhav"||password==="123"){
     Alert.alert("Success", `Welcome, ${username}....!`);
    navigation.replace("Home"); 
    
    }
   }
 
}

  return (
    <View style={styles.container}>
        <View style={styles.loginbox}>
      <Text style={styles.title}>Login</Text>
      <TextInput  style={styles.input} placeholder="Enter Username/email" value={username} onChangeText={setUsername} />
      <TextInput  style={styles.input} placeholder="Enter Password" value={password} onChangeText={setPassword} secureTextEntry/>

    <TouchableOpacity style={styles.button} onPress={buttonPress}>
      <Text style={styles.buttonText}>Login</Text>
    </TouchableOpacity>
</View>
    </View> 
  );
};

export default Login;
 const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f2f2f2",
  },

  loginbox: {
    width: "100%",
    maxWidth: 380,
    padding: 25,
    borderRadius: 16,
    backgroundColor: "#ffffff",
    elevation: 5, 
    shadowOpacity: 0.1,


  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
    color: "#333",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 18,
    fontSize: 16,
    backgroundColor: "#fafafa",
  },

  button: {
    backgroundColor: "#4CAF50",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  
});
