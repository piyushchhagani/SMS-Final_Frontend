import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useTheme } from "../hooks/useTheme";

interface Student {
  id: string;
  name: string;
  email: string;
  points: number;
  rollNo?: string;
}

export default function RankList() {
  const [loading, setLoading] = useState<boolean>(false);
  const [rankList, setRankList] = useState<Student[]>([]);
  const { colors, toggle } = useTheme();

  const getRankList = async () => {
    setLoading(true);
    try {
      const response = await api.get("/students");
      const students = response.data as Student[];
      // Sort by points descending
      const sorted = students.sort((a, b) => (b.points || 0) - (a.points || 0));
      setRankList(sorted);
    } catch (error) {
      console.log("Error fetching rank list:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRankList();
  }, []);

  const renderItem = ({ item, index }: { item: Student; index: number }) => (
    <View style={[styles.rankItem, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.rankNumber}>
        <Text style={[styles.rankText, { color: colors.primary }]}>#{index + 1}</Text>
      </View>
      <View style={styles.studentInfo}>
        <Text style={[styles.studentName, { color: colors.text }]}>{item.name}</Text>
        <Text style={[styles.studentEmail, { color: colors.textSecondary }]}>{item.email}</Text>
        {item.rollNo && (
          <Text style={[styles.studentRoll, { color: colors.textSecondary }]}>Roll: {item.rollNo}</Text>
        )}
      </View>
      <View style={styles.pointsContainer}>
        <Text style={[styles.pointsLabel, { color: colors.textSecondary }]}>Points</Text>
        <Text style={[styles.pointsValue, { color: colors.primary }]}>{item.points || 0}</Text>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Rank List</Text>
        <TouchableOpacity
          style={[styles.themeButton, { backgroundColor: colors.primary }]}
          onPress={toggle}
        >
          <Text style={styles.themeButtonText}>Toggle Theme</Text>
        </TouchableOpacity>
      </View>
      
      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={styles.loader} />
      ) : (
        <FlatList
          data={rankList}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
        />
      )}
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
  loader: {
    marginTop: 50,
  },
  list: {
    paddingBottom: 20,
  },
  rankItem: {
    flexDirection: "row",
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
    alignItems: "center",
  },
  rankNumber: {
    width: 50,
    alignItems: "center",
  },
  rankText: {
    fontSize: 20,
    fontWeight: "bold",
  },
  studentInfo: {
    flex: 1,
    marginLeft: 12,
  },
  studentName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  studentEmail: {
    fontSize: 14,
    marginBottom: 2,
  },
  studentRoll: {
    fontSize: 12,
  },
  pointsContainer: {
    alignItems: "flex-end",
  },
  pointsLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  pointsValue: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
