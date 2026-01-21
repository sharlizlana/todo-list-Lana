import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Text, TextInput, View, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";


type Todo = {
    id: string;
    text: string;
    done: boolean;
};

export default function Index() {
    const [todo, setTodo] = useState("");
    const [todos, setTodos] = useState<Todo[]>([]);

    // simpan ke storage
    const simpanKeStorage = async (data: Todo[]) => {
        await AsyncStorage.setItem("todos", JSON.stringify(data));
    };

    // tambah todo
    const tambahTodo = async () => {
        if (!todo.trim()) return;

        const dataBaru: Todo[] = [
            ...todos,
            {
                id: Date.now().toString(),
                text: todo,
                done: false,
            },
        ];

        setTodos(dataBaru);
        simpanKeStorage(dataBaru);
        setTodo("");
    };

    // ambil todo
    const ambilTodo = async () => {
        const data = await AsyncStorage.getItem("todos");
        if (data) {
            setTodos(JSON.parse(data));
        }
    };

    // toggle checklist
    const toggleTodo = (id: string) => {
        const dataBaru = todos.map((item) =>
            item.id === id ? { ...item, done: !item.done } : item
        );

        setTodos(dataBaru);
        simpanKeStorage(dataBaru);
    };

    // hapus satu todo
    const hapusTodo = (id: string) => {
        const dataBaru = todos.filter((item) => item.id !== id);
        setTodos(dataBaru);
        simpanKeStorage(dataBaru);
    };

    useEffect(() => {
        ambilTodo();
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>To-Do List! ♡</Text>

            {/* input list */}
            <View style={styles.input}>
                <TextInput placeholder="Add List..." value={todo} onChangeText={setTodo} onSubmitEditing={tambahTodo} style={styles.inputCard} />
                <TouchableOpacity style={styles.addButton} onPress={tambahTodo}>
                    <Text style={{ color: "#fff", fontWeight: "600" }}>ADD</Text>
                </TouchableOpacity>

            </View>

            {/* List box */}
            <FlatList data={todos} keyExtractor={(item) => item.id} renderItem={({ item }) => (
                <View style={styles.listCard}>

                    {/* checkbox */}
                    <TouchableOpacity onPress={() => toggleTodo(item.id)} style={styles.checkBoxCard}>
                        <View style={{
                            width: 22,
                            height: 22,
                            borderRadius: 6,
                            borderWidth: 2,
                            borderColor: "#5c9be2",
                            marginRight: 12,
                            backgroundColor: item.done ? "#5c9be2" : "transparent",
                        }}
                        />
                        <Text style={{
                            fontSize: 16,
                            fontWeight: '500',
                            textDecorationLine: item.done ? "line-through" : "none",
                            color: item.done ? "#7a7979" : "#000"
                        }}> {item.text}</Text>
                    </TouchableOpacity>

                    {/* delete button */}
                    <TouchableOpacity onPress={() => hapusTodo(item.id)} style={{padding: 6}}>
                        <MaterialIcons name="delete" size={22} color="red" />
                    </TouchableOpacity>

                </View>
            )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#fcf8d4"
    },

    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 10,
        color: '#ff7cbe',
        textAlign: 'center'
    },

    input: {
        flexDirection: "row",
        marginBottom: 15,
    },

    inputCard: {
        flex: 1,
        backgroundColor: "#fff",
        borderRadius: 25,
        padding: 12,
        marginRight: 10,
    },

    addButton: {
        padding: 20,
        backgroundColor: '#fd7ec6',
        borderRadius: 25,
    },

    listCard: {
        backgroundColor: "#fff",
        borderRadius: 25,
        padding: 15,
        marginBottom: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        elevation: 3
    },

    checkBoxCard: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1

    },
});