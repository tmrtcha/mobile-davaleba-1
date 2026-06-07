import React, { useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function HomeScreen() {
  const [text, setText] = useState("");

  // სატესტო მონაცემები FlatList-ისთვის
  const [tasks, setTasks] = useState([
    { id: "1", title: "ისწავლე React Native კომპონენტები" },
    { id: "2", title: "გააკეთე მობილურის დავალება #1" },
    { id: "3", title: "გაარჩიე FlatList და ScrollView" },
    { id: "4", title: "გაუშვი აპლიკაცია ბრაუზერში (w)" },
    { id: "5", title: "TextInput-ში ტექსტის აკრეფა" },
    { id: "6", title: "დინამიური სიების ოპტიმიზაცია" },
    { id: "7", title: "მეხსიერების მენეჯმენტი მობილურში" },
  ]);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.innerContainer}
      >
        {/* 1. TextInput-ის ბლოკი */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>ტექსტის შეყვანა (TextInput):</Text>
          <TextInput
            style={styles.input}
            placeholder="ჩაწერე რამე..."
            placeholderTextColor="#888"
            value={text}
            onChangeText={(val) => setText(val)}
          />
          <Text style={styles.previewText}>რეალურ დროში: {text}</Text>
        </View>

        {/* 2. ScrollView-ს ბლოკი (ფიქსირებული, მოკლე კონტენტისთვის) */}
        <View style={styles.scrollSection}>
          <Text style={styles.sectionTitle}>ScrollView ბლოკი (სტატიკური):</Text>
          <ScrollView style={styles.scrollView}>
            <Text style={styles.boxText}>
              ℹ️ **ScrollView-ს მუშაობა:** ტვირთავს ყველა ელემენტს ერთდროულად
              მეხსიერებაში.
            </Text>
            <Text style={styles.boxText}>
              🎯 გამოიყენება პატარა ზომის ეკრანებისა და ფორმებისთვის.
            </Text>
            <Text style={styles.boxText}>
              ⚠️ დიდი სიების შემთხვევაში ანელებს აპლიკაციას.
            </Text>
          </ScrollView>
        </View>

        {/* 3. FlatList-ის ბლოკი (დინამიური და ოპტიმიზებული სიისთვის) */}
        <View style={styles.listSection}>
          <Text style={styles.sectionTitle}>
            FlatList ბლოკი (ოპტიმიზებული სია):
          </Text>
          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.listItem}>
                <Text style={styles.itemText}>📌 {item.title}</Text>
              </View>
            )}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  innerContainer: {
    flex: 1,
    padding: 20,
  },
  inputContainer: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2D3748",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    color: "#1A202C",
    backgroundColor: "#F7FAFC",
  },
  previewText: {
    marginTop: 8,
    color: "#4A5568",
    fontStyle: "italic",
    fontSize: 14,
  },
  scrollSection: {
    height: 130,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1A202C",
    marginBottom: 8,
  },
  scrollView: {
    backgroundColor: "#EDF2F7",
    padding: 12,
    borderRadius: 12,
  },
  boxText: {
    fontSize: 14,
    color: "#4A5568",
    marginBottom: 8,
    lineHeight: 18,
  },
  listSection: {
    flex: 1,
  },
  listItem: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: "#3182CE",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  itemText: {
    fontSize: 15,
    color: "#2D3748",
    fontWeight: "500",
  },
});
