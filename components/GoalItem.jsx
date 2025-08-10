import React, { Component } from "react";
import { StyleSheet, Text, View } from "react-native";

export class goalItem extends Component {
  render() {
    return (
      <View>
        <Text>
          <View style={styles.listContainer}>
            <Text style={styles.listText}>{item.text}</Text>
          </View>
        </Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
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

export default goalItem;
