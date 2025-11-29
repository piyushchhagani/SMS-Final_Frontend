import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from "react-native";
import React, { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";
import api from "../services/api";

interface Student {
  id: string;
  name: string;
  email: string;
  points: number;
  rollNo?: string;
}

export default function AddPoints() {
  const { user } = useAuth();
  const { colors, toggle } = useTheme();
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [points, setPoints] = useState("");

  useEffect(() => {
    if (user?.type === "teacher" || user?.type === "Teacher" || user?.type === "admin" || user?.type === "Admin") {
      loadStudents();
    }
  }, [user]);

  const loadStudents = async () => {
    try {
      const response = await api.get("/students");
      setStudents(response.data);
    } catch (error) {
      console.error("Error loading students:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddPoints = async () => {
    if (!selectedStudent) {
      Alert.alert("Error", "Please select a student");
      return;
    }

    const pointsValue = parseInt(points);
    if (isNaN(pointsValue) || pointsValue <= 0) {
      Alert.alert("Error", "Please enter a valid positive number");
      return;
    }

    try {
      await api.post(`/students/${selectedStudent.id}/add-points`, pointsValue);
      Alert.alert("Success", `Added ${pointsValue} points to ${selectedStudent.name}`);
      setPoints("");
      setSelectedStudent(null);
      loadStudents();
    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || "Failed to add points");
    }
  };

  if (user?.type !== "teacher" && user?.type !== "Teacher" && user?.type !== "admin" && user?.type !== "Admin") {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.text }]}>Access Denied. Teachers and Admins only.</Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Add Points to Students</Text>
          <TouchableOpacity
            style={[styles.themeButton, { backgroundColor: colors.primary }]}
            onPress={toggle}
          >
            <Text style={styles.themeButtonText}>Toggle Theme</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.form, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.label, { color: colors.text }]}>Select Student</Text>
          <ScrollView style={styles.studentList}>
            {students.map((student) => (
              <TouchableOpacity
                key={student.id}
                style={[
                  styles.studentItem,
                  selectedStudent?.id === student.id && { backgroundColor: colors.primary },
                  { borderColor: colors.border },
                ]}
                onPress={() => setSelectedStudent(student)}
              >
                <Text
                  style={[
                    styles.studentName,
                    { color: selectedStudent?.id === student.id ? "#FFF" : colors.text },
                  ]}
                >
                  {student.name} ({student.email})
                </Text>
                <Text
                  style={[
                    styles.studentPoints,
                    { color: selectedStudent?.id === student.id ? "#FFF" : colors.textSecondary },
                  ]}
                >
                  Current Points: {student.points || 0}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {selectedStudent && (
            <>
              <Text style={[styles.label, { color: colors.text, marginTop: 16 }]}>Points to Add</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
                placeholder="Enter points"
                placeholderTextColor={colors.textSecondary}
                value={points}
                onChangeText={setPoints}
                keyboardType="numeric"
              />
              <TouchableOpacity
                style={[styles.submitButton, { backgroundColor: colors.primary }]}
                onPress={handleAddPoints}
              >
                <Text style={styles.submitButtonText}>Add Points</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
  },
  themeButton: {
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  themeButtonText: {
    color: "#FFF",
    fontWeight: "600",
  },
  form: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  studentList: {
    maxHeight: 300,
  },
  studentItem: {
    padding: 12,
    borderRadius: 6,
    borderWidth: 1,
    marginBottom: 8,
  },
  studentName: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 4,
  },
  studentPoints: {
    fontSize: 14,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 4,
    padding: 10,
    marginBottom: 12,
  },
  submitButton: {
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  submitButtonText: {
    color: "#FFF",
    fontWeight: "600",
  },
  errorText: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 20,
  },
});

