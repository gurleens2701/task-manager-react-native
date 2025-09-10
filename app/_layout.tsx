import React, { useEffect } from "react";
import { createStackNavigator } from "@react-navigation/stack";
import TaskList from "./index";
import AddTask from "./AddTask";
import { RootStackParamList } from "../types";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from "react"
import { Alert } from 'react-native';



const Stack = createStackNavigator<RootStackParamList>();

const Layout = () => {
    

    const [tasks, setTasks] = useState<{title: string, description: string, completed: boolean}[]>([]);
    const addTask = async (title: string, description: string ) => {
        const newTask = {title: title, description: description, completed: false };
        const newTasks = [...tasks, newTask];
        setTasks(newTasks);
        try {
            await AsyncStorage.setItem('tasks', JSON.stringify(newTasks));
        } catch (error) {
            console.error('Error saving task:', error);
            Alert.alert('Error', 'Failed to save task. Please try again.');
        }

        
    }

    const deleteToDo = async (index : number) => {
        const newTasks = tasks.filter((_, i) => i !== index);
        setTasks(newTasks);
        try {
            await AsyncStorage.setItem('tasks', JSON.stringify(newTasks));
        } catch (error) {
            console.error('Error deleting task:', error);
            Alert.alert('Error', 'Failed to delete task. Please try again.');
        }
        
        }


    const onToggleComplete = async (index: number) => {
        const newTasks = tasks.map((task, i) => i === index ? { ...task, completed: !task.completed } : task
            );
        setTasks(newTasks);
        try {
            await AsyncStorage.setItem('tasks', JSON.stringify(newTasks));
        } catch (error) {
            console.error('Error updating task:', error);
            Alert.alert('Error', 'Failed to update task. Please try again.');
        }
        };
        // function to load data
    const loadData = async () => {
        try {
            const storedData = await AsyncStorage.getItem('tasks');
            if (storedData !== null) {
                setTasks(JSON.parse(storedData));
            }
        }   catch (error) {
                console.error('Error loading data:', error);
                Alert.alert('Error', 'Failed to load data.');

        }
    }; 
    
    //load data when the compount mounts 
    useEffect (() => {
        loadData();
    }, []); //// Empty dependency array ensures it runs only once on mount

    
    



  return (
    <Stack.Navigator initialRouteName="TaskList">
      <Stack.Screen
        name="TaskList"
        
        options={{ headerTitle: "Task List" }}>

        {(props) => <TaskList {...props} tasks={tasks} deleteToDo={deleteToDo} onToggleComplete={onToggleComplete} />}
        </Stack.Screen>
        

   
      <Stack.Screen
      
        name="AddTask"
        options={{ headerTitle: "Add Task" }} >
            {(props) => <AddTask {...props} addTask={addTask} />}

        </Stack.Screen>
        
        
        
    </Stack.Navigator>
  );
};

export default Layout;
