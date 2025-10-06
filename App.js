import React from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import CepForm from "./components/CepForm";
import { globalStyles } from "./styles/globalStyles";

export default function App() {
  return (
    <SafeAreaView style={[globalStyles.container,styles.container]}>
      <CepForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
     
  },
});
