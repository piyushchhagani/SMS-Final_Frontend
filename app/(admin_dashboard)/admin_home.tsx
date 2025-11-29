import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { useAuth } from "../../hooks/useAuth";
import { useTheme } from "../../hooks/useTheme";
import { Link } from "expo-router";

export default function AdminHome() {
  const { user } = useAuth();
  const { colors, toggle } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Admin Dashboard</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Welcome, {user?.name || user?.email}</Text>
          <TouchableOpacity
            style={[styles.themeButton, { backgroundColor: colors.primary }]}
            onPress={toggle}
          >
            <Text style={styles.themeButtonText}>Toggle Theme</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Admin Actions</Text>
          
          <Link href="/courses" asChild>
            <TouchableOpacity style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.cardTitle, { color: colors.text }]}>Manage Courses</Text>
              <Text style={[styles.cardDescription, { color: colors.textSecondary }]}>Add and manage courses</Text>
            </TouchableOpacity>
          </Link>
          
          <Link href="/add_points" asChild>
            <TouchableOpacity style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.cardTitle, { color: colors.text }]}>Add Points to Students</Text>
              <Text style={[styles.cardDescription, { color: colors.textSecondary }]}>Award points to students</Text>
            </TouchableOpacity>
          </Link>
          
          <Link href="/rank_list" asChild>
            <TouchableOpacity style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.cardTitle, { color: colors.text }]}>View Rank List</Text>
              <Text style={[styles.cardDescription, { color: colors.textSecondary }]}>See student rankings</Text>
            </TouchableOpacity>
          </Link>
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
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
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
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  card: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 14,
  },
});
