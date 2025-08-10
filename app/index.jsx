import { useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Index() {
  const [text, setText] = useState("");
  const [goals, setGoals] = useState([]);

  function goalInputHandler(e) {
    setText(e);
  }

  function addGoalHandler() {
    const trimmed = text.trim();
    if (trimmed.length === 0) {
      alert("Goal cannot be empty");
      return;
    } // don't add empty goals

    // FUNCTIONAL state update + append (immutably)
    setGoals((currentGoals) => [
      ...currentGoals,
      { id: Date.now().toString(), text: trimmed },
    ]);

    setText(""); // clear input after adding
  }

  return (
    <View style={styles.appContainer}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Enter text here"
          onChangeText={goalInputHandler}
          value={text}
        />
        <Button title="Add Goal" onPress={addGoalHandler} />
      </View>

      <View style={styles.goalsContainer}>
        <Text style={styles.listContainerHeader}>List of Goals...</Text>
        <FlatList
          data={goals}
          renderItem={({ item }) => (
            <View style={styles.listContainer}>
              <Text style={styles.listText}>{item.text}</Text>
            </View>
          )}
          keyExtractor={(item) => item.id}
        />
      </View>
    </View>
  );
}

// your styles unchanged (you can keep the same styles block you already have)
const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  inputContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    height: 60,
    alignItems: "center",
    marginBottom: 24,
    borderBottomColor: "green",
    borderBottomWidth: 1,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    width: "70%",
    marginRight: 8,
    padding: 8,
  },
  goalsContainer: {
    flex: 4,
  },
  listContainer: {
    padding: 12,
    marginVertical: 6,
    backgroundColor: "#000",
    borderRadius: 8,
  },
  listText: {
    fontWeight: "bold",
    fontSize: 18,
    color: "white",
  },
  listContainerHeader: {
    fontWeight: "bold",
    fontSize: 36,
  },
});
