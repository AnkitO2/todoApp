import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    StyleSheet,
} from 'react-native';

const HomeScreen = () => {
    const [task, setTask] = useState('');
    const [todos, setTodos] = useState([]);

    const addTodo = () => {
        if (task.trim() === '') {
            alert('Please enter a task');
            return;
        }

        const newTodo = {
            id: Date.now().toString(),
            title: task,
            completed: false,
        };

        setTodos([...todos, newTodo]);
        setTask('');
    };
    const deleteTodo = (id) => {
        const updatedTodos = todos.filter((item) => item.id !== id);
        setTodos(updatedTodos);
    };

    const toggleComplete = (id) => {
        const updatedTodos = todos.map((item) => {
            if (item.id === id) {
                return {
                    ...item,
                    completed: !item.completed,
                };
            }
            return item;
        });

        setTodos(updatedTodos);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Todo App</Text>

            <TextInput
                placeholder="Enter Task"
                value={task}
                onChangeText={setTask}
                style={styles.input}
            />

            <TouchableOpacity style={styles.button}
                onPress={addTodo}>
                <Text style={styles.buttonText}>Add</Text>
            </TouchableOpacity>

            <FlatList
                data={todos}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.todoItem}>

                        <TouchableOpacity
                            style={styles.taskContainer}
                            onPress={() => toggleComplete(item.id)}
                        >
                            <Text
                                style={[
                                    styles.taskText,
                                    item.completed && styles.completedTask,
                                ]}
                            >
                                {item.title}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.deleteButton}
                            onPress={() => deleteTodo(item.id)}
                        >
                            <Text style={styles.deleteText}>Delete</Text>
                        </TouchableOpacity>

                    </View>
                )}
            />
        </View>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        marginTop: 50,
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },

    input: {
        borderWidth: 1,
        borderColor: '#999',
        borderRadius: 8,
        paddingHorizontal: 15,
        height: 50,
        marginBottom: 15,
    },

    button: {
        backgroundColor: '#007AFF',
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        marginBottom: 20,
    },

    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
    },
    todoItem: {
        backgroundColor: '#F5F5F5',
        borderRadius: 10,
        padding: 15,
        marginBottom: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    taskContainer: {
        flex: 1,
    },

    taskText: {
        fontSize: 17,
        color: '#333',
    },

    completedTask: {
        textDecorationLine: 'line-through',
        color: 'green',
    },

    deleteButton: {
        backgroundColor: 'red',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
    },

    deleteText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});