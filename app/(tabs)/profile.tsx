import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function Profile() {
  const navigation = useNavigation();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require("../../assets/images/profile.jpg")}
          style={styles.avatar}
        />

        <View style={styles.stats}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>1,695</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>1,381</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
        </View>
      </View>

      {/* Username & Bio */}
      <View style={{ paddingHorizontal: 15, marginTop: 10 }}>
        <Text style={styles.name}>adelina zivanna dopael pakpahan</Text>
        <Text style={styles.username}>@adellazivannea</Text>
        <Text style={styles.bio}>🎵 Matius 10:32</Text>
        <Text style={styles.bio}>🎹🎶🎵🎭</Text>
        <Text style={styles.bio}>Software Engineering | Graphic Design</Text>
      </View>

      {/* Edit Profile Button */}
      <View style={{ padding: 15 }}>
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() => navigation.navigate("EditProfile")}
        >
          <Text style={{ fontWeight: "600" }}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Story Highlights */}
      <View style={styles.storyContainer}>
        <View style={styles.story}>
          <Image
            source={{ uri: "https://placehold.co/80x80/E0E0E0/333?text=α" }}
            style={styles.storyImage}
          />
          <Text style={styles.storyLabel}>α</Text>
        </View>
        <View style={styles.story}>
          <Image
            source={{ uri: "https://placehold.co/80x80/E0E0E0/333?text=🎭" }}
            style={styles.storyImage}
          />
          <Text style={styles.storyLabel}>🎭</Text>
        </View>
        <View style={styles.story}>
          <TouchableOpacity style={styles.addStoryCircle}>
            <Text style={{ fontSize: 30, color: "#999" }}>+</Text>
          </TouchableOpacity>
          <Text style={styles.storyLabel}>New</Text>
        </View>
      </View>

      {/* Grid Photo */}
      <View style={styles.grid}>
        {Array.from({ length: 9 }).map((_, i) => (
          <Image
            key={i}
            source={{
              uri: `https://placehold.co/150x150/E0E0E0/333?text=${i + 1}`,
            }}
            style={styles.gridImage}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    padding: 15,
    alignItems: "center",
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginRight: 20,
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-around",
    flex: 1,
  },
  statBox: {
    alignItems: "center",
  },
  statNumber: {
    fontWeight: "bold",
    fontSize: 18,
  },
  statLabel: {
    fontSize: 14,
    color: "gray",
  },
  name: {
    fontWeight: "bold",
    fontSize: 14,
  },
  username: {
    fontSize: 12,
    color: "gray",
    marginBottom: 5,
  },
  bio: {
    fontSize: 13,
    lineHeight: 18,
  },
  editBtn: {
    backgroundColor: "#EFEFEF",
    paddingVertical: 8,
    paddingHorizontal: 10,
    alignItems: "center",
    borderRadius: 8,
  },
  storyContainer: {
    flexDirection: "row",
    paddingHorizontal: 15,
    marginTop: 10,
    paddingBottom: 10,
  },
  story: {
    alignItems: "center",
    marginRight: 15,
  },
  storyImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: "#c7c7c7",
  },
  addStoryCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderColor: "#c7c7c7",
    justifyContent: "center",
    alignItems: "center",
  },
  storyLabel: {
    fontSize: 12,
    marginTop: 5,
    textAlign: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    borderTopWidth: 1,
    borderTopColor: "#DBDBDB",
  },
  gridImage: {
    width: "33.333%",
    aspectRatio: 1,
    borderWidth: 1,
    borderColor: "#FFF",
  },
});
