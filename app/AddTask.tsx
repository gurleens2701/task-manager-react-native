import { View, Text, TouchableOpacity, StyleSheet , TextInput, FlatList, Button, Alert} from "react-native";
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from "../types";

const AddTask = ({ addTask }: { addTask: (title: string, description: string) => void }) => {

    
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

  
    
    const navigation = useNavigation();

    const handleSaveTask = () => {
        // Validate title is not empty (trim whitespace)
        if (title.trim() === '') {
            Alert.alert('Validation Error', 'Please enter a task title.');
            return;
        }

        // If validation passes, save task and go back
        addTask(title.trim(), description.trim());
        navigation.goBack();
    };

    

    return (
       
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="title"
                value={title}
                onChangeText={setTitle}
            />

            <TextInput
                style={styles.input}
                placeholder="description"
                value={description}
                onChangeText={setDescription}

                
            />

            <TouchableOpacity style={styles.addButton} onPress={handleSaveTask}>
                <Text style={styles.addButtonText}>Save</Text>
            </TouchableOpacity>
        </View>
       
    );
};

const styles = StyleSheet.create({
    container : {
      padding: 20,
    },
    input :{
      height: 45,
      borderColor: "#ccc",
      borderWidth: 1.5,
      borderRadius: 8,
      paddingHorizontal: 12,
      marginBottom: 15,
      fontSize: 16,
      backgroundColor: "#fff",
    },
    addButton: {
        backgroundColor: "#007AFF",
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 8,
        elevation: 3,             // shadow on Android
        shadowColor: "#000",      // shadow on iOS
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 2 },
        marginTop: 10,
        alignItems: 'center',
        justifyContent: 'center',
      },
      addButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
      },
  
  
  });



export default AddTask