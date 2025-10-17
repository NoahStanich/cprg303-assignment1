
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

const GroupProfile = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Group Profile</Text>
      <Text style={styles.title2}>ootd_everyday</Text>
      
      <Text style={styles.groupName}>OOTD Everyday</Text>
      <Text style={styles.description}>Fit check!</Text>
      <Text style={styles.description}>You know we will hype you up.</Text>
      
      <View style={styles.memberHeader}>
        <Text style={styles.memberTitle}>Member▼</Text>
      </View>

      
      <View style={styles.member}>
        <Image source={{ uri: "https://randomuser.me/api/portraits/women/1.jpg" }} style={styles.image} />
      </View>
      
      <View style={styles.member}>
        <Image source={{ uri: "https://randomuser.me/api/portraits/men/2.jpg" }} style={styles.image} />
      </View>
      
      <View style={styles.member}>
        <Image source={{ uri: "https://randomuser.me/api/portraits/women/3.jpg" }} style={styles.image} />
      </View>

            <View style={styles.member}>
        <Image source={{ uri: "https://randomuser.me/api/portraits/women/3.jpg" }} style={styles.image} />
      </View>

            <View style={styles.member}>
        <Image source={{ uri: "https://randomuser.me/api/portraits/women/3.jpg" }} style={styles.image} />
      </View>

            <View style={styles.member}>
        <Image source={{ uri: "https://randomuser.me/api/portraits/women/3.jpg" }} style={styles.image} />
      </View>

            <View style={styles.member}>
        <Image source={{ uri: "https://randomuser.me/api/portraits/women/3.jpg" }} style={styles.image} />
      </View>

            <View style={styles.member}>
        <Image source={{ uri: "https://randomuser.me/api/portraits/women/3.jpg" }} style={styles.image} />
      </View>

            <View style={styles.member}>
        <Image source={{ uri: "https://randomuser.me/api/portraits/women/3.jpg" }} style={styles.image} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    textAlign: "center",
  },
    title2: {
    fontSize: 13,
    fontWeight: "light",
    textAlign: "center",
    color: "gray",
    marginBottom: 30,
  },
  groupName: {
    fontSize: 15,
    fontWeight: "bold",
    textAlign: "left",
    marginBottom: 10,
  },
  description: {
    textAlign: "left",
    marginBottom: 10,

  },
  line: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 20,
  },
  memberHeader: {
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    marginTop: 20,
  },
  memberTitle: {
    fontWeight: "bold",
    textAlign: "center",
    alignItems: "center",
  },
  member: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  image: {
    width: 100,
    height: 100,
    flexDirection: "row",
    alignItems: "flex-start",
    flexWrap: "wrap",
    marginRight: 10,
  },
});

export default GroupProfile;
