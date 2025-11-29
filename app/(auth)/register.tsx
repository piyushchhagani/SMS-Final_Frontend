import {
  ActivityIndicator,
  Button,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Alert,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import { Link } from "expo-router";
import { useAuth } from "../../hooks/useAuth";
import { useTheme } from "../../hooks/useTheme";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [type, setType] = useState("student");
  const [gender, setGender] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const { colors } = useTheme();

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateMobile = (mobile: string) => {
    const mobileRegex = /^[0-9]{10}$/;
    return mobileRegex.test(mobile);
  };

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert("Error", "Please enter a valid email address");
      return;
    }

    if (mobileNumber && !validateMobile(mobileNumber)) {
      Alert.alert("Error", "Mobile number must be 10 digits");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      await register({
        name,
        email,
        password,
        type,
        mobileNumber: mobileNumber || undefined,
        gender: gender || undefined,
        dateOfBirth: dateOfBirth || undefined,
      });
    } catch (error: any) {
      const errorMessage = error.message || "Registration failed. Please check your connection and try again.";
      Alert.alert("Registration Failed", errorMessage);
      console.error("Registration error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView>
        <Text style={[styles.title, { color: colors.text }]}>Register</Text>
        
        <TextInput
          style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
          placeholder="Name *"
          placeholderTextColor={colors.textSecondary}
          value={name}
          onChangeText={setName}
        />
        
        <TextInput
          style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
          placeholder="Email *"
          placeholderTextColor={colors.textSecondary}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        
        <TextInput
          secureTextEntry={true}
          style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
          placeholder="Password *"
          placeholderTextColor={colors.textSecondary}
          value={password}
          onChangeText={setPassword}
        />
        
        <TextInput
          style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
          placeholder="Mobile Number (10 digits)"
          placeholderTextColor={colors.textSecondary}
          value={mobileNumber}
          onChangeText={setMobileNumber}
          keyboardType="phone-pad"
          maxLength={10}
        />
        
        <View style={[styles.pickerContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.label, { color: colors.text }]}>Type *</Text>
          <View style={styles.picker}>
            <TouchableOpacity
              style={[
                styles.pickerOption,
                type === "student" && { backgroundColor: colors.primary },
                { borderColor: colors.border },
              ]}
              onPress={() => setType("student")}
            >
              <Text style={[styles.pickerText, { color: type === "student" ? "#FFF" : colors.text }]}>Student</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.pickerOption,
                type === "teacher" && { backgroundColor: colors.primary },
                { borderColor: colors.border },
              ]}
              onPress={() => setType("teacher")}
            >
              <Text style={[styles.pickerText, { color: type === "teacher" ? "#FFF" : colors.text }]}>Teacher</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.pickerOption,
                type === "admin" && { backgroundColor: colors.primary },
                { borderColor: colors.border },
              ]}
              onPress={() => setType("admin")}
            >
              <Text style={[styles.pickerText, { color: type === "admin" ? "#FFF" : colors.text }]}>Admin</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={[styles.pickerContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.label, { color: colors.text }]}>Gender</Text>
          <View style={styles.picker}>
            <TouchableOpacity
              style={[
                styles.pickerOption,
                gender === "male" && { backgroundColor: colors.primary },
                { borderColor: colors.border },
              ]}
              onPress={() => setGender("male")}
            >
              <Text style={[styles.pickerText, { color: gender === "male" ? "#FFF" : colors.text }]}>Male</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.pickerOption,
                gender === "female" && { backgroundColor: colors.primary },
                { borderColor: colors.border },
              ]}
              onPress={() => setGender("female")}
            >
              <Text style={[styles.pickerText, { color: gender === "female" ? "#FFF" : colors.text }]}>Female</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.pickerOption,
                gender === "other" && { backgroundColor: colors.primary },
                { borderColor: colors.border },
              ]}
              onPress={() => setGender("other")}
            >
              <Text style={[styles.pickerText, { color: gender === "other" ? "#FFF" : colors.text }]}>Other</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <TextInput
          style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
          placeholder="Date of Birth (YYYY-MM-DD)"
          placeholderTextColor={colors.textSecondary}
          value={dateOfBirth}
          onChangeText={setDateOfBirth}
        />
        
        {loading ? (
          <ActivityIndicator size="small" color={colors.primary} />
        ) : (
          <Button title="Register" onPress={handleRegister} />
        )}
        
        <Link href="/login" style={styles.link}>
          <Text style={{ color: colors.primary }}>Login Instead?</Text>
        </Link>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    marginVertical: 8,
    height: 50,
    borderWidth: 1,
    borderRadius: 4,
    padding: 10,
  },
  pickerContainer: {
    marginVertical: 8,
    borderWidth: 1,
    borderRadius: 4,
    padding: 10,
  },
  label: {
    marginBottom: 8,
    fontWeight: "500",
  },
  picker: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  pickerOption: {
    flex: 1,
    padding: 12,
    borderRadius: 4,
    borderWidth: 1,
    alignItems: "center",
  },
  pickerText: {
    fontSize: 14,
  },
  link: {
    marginTop: 20,
    textAlign: "center",
  },
});
