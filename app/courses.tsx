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

interface Course {
  id: string;
  name: string;
  code: string;
  description: string;
  department: string;
  enrolledStudentIds: string[];
}

export default function Courses() {
  const { user } = useAuth();
  const { colors, toggle } = useTheme();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [description, setDescription] = useState("");
  const [department, setDepartment] = useState("");

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const response = await api.get("/courses");
      setCourses(response.data);
    } catch (error) {
      console.error("Error loading courses:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCourse = async () => {
    if (!name || !code) {
      Alert.alert("Error", "Please fill in name and code");
      return;
    }

    try {
      await api.post("/courses", {
        name,
        code,
        description,
        department,
      });
      Alert.alert("Success", "Course created successfully");
      setShowAddForm(false);
      setName("");
      setCode("");
      setDescription("");
      setDepartment("");
      loadCourses();
    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || "Failed to create course");
    }
  };

  const handleEnroll = async (courseId: string) => {
    if (!user) return;
    
    try {
      await api.post(`/courses/${courseId}/enroll/${user.id}`);
      Alert.alert("Success", "Enrolled in course successfully");
      loadCourses();
    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || "Failed to enroll");
    }
  };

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
          <Text style={[styles.title, { color: colors.text }]}>Courses</Text>
          <TouchableOpacity
            style={[styles.themeButton, { backgroundColor: colors.primary }]}
            onPress={toggle}
          >
            <Text style={styles.themeButtonText}>Toggle Theme</Text>
          </TouchableOpacity>
        </View>

        {(user?.type === "admin" || user?.type === "Admin" || user?.type === "teacher" || user?.type === "Teacher") && (
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: colors.primary }]}
            onPress={() => setShowAddForm(!showAddForm)}
          >
            <Text style={styles.addButtonText}>
              {showAddForm ? "Cancel" : "Add Course"}
            </Text>
          </TouchableOpacity>
        )}

        {showAddForm && (
          <View style={[styles.form, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <TextInput
              style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
              placeholder="Course Name"
              placeholderTextColor={colors.textSecondary}
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
              placeholder="Course Code"
              placeholderTextColor={colors.textSecondary}
              value={code}
              onChangeText={setCode}
            />
            <TextInput
              style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
              placeholder="Description"
              placeholderTextColor={colors.textSecondary}
              value={description}
              onChangeText={setDescription}
              multiline
            />
            <TextInput
              style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
              placeholder="Department"
              placeholderTextColor={colors.textSecondary}
              value={department}
              onChangeText={setDepartment}
            />
            <TouchableOpacity
              style={[styles.submitButton, { backgroundColor: colors.primary }]}
              onPress={handleCreateCourse}
            >
              <Text style={styles.submitButtonText}>Create Course</Text>
            </TouchableOpacity>
          </View>
        )}

        {courses.map((course) => (
          <View key={course.id} style={[styles.courseCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.courseTitle, { color: colors.text }]}>{course.name}</Text>
            <Text style={[styles.courseCode, { color: colors.textSecondary }]}>Code: {course.code}</Text>
            {course.description && (
              <Text style={[styles.courseDescription, { color: colors.textSecondary }]}>{course.description}</Text>
            )}
            {course.department && (
              <Text style={[styles.courseDepartment, { color: colors.textSecondary }]}>Dept: {course.department}</Text>
            )}
            <Text style={[styles.courseEnrolled, { color: colors.textSecondary }]}>
              Enrolled: {course.enrolledStudentIds?.length || 0} students
            </Text>
            {user?.type === "student" && (
              <TouchableOpacity
                style={[styles.enrollButton, { backgroundColor: colors.primary }]}
                onPress={() => handleEnroll(course.id)}
              >
                <Text style={styles.enrollButtonText}>Enroll</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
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
  addButton: {
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  addButtonText: {
    color: "#FFF",
    fontWeight: "600",
  },
  form: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 20,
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
  courseCard: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  courseCode: {
    fontSize: 14,
    marginBottom: 4,
  },
  courseDescription: {
    fontSize: 14,
    marginBottom: 4,
  },
  courseDepartment: {
    fontSize: 14,
    marginBottom: 4,
  },
  courseEnrolled: {
    fontSize: 14,
    marginBottom: 8,
  },
  enrollButton: {
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 8,
  },
  enrollButtonText: {
    color: "#FFF",
    fontWeight: "600",
  },
});

