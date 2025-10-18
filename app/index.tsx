
import React from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";

const GroupProfile = () => {
  return (
    // Header
    <View style={styles.container}>
      <Text style={styles.title}>Group Profile</Text>
      <Text style={styles.title2}>ootd_everyday</Text>
      {/* Header */}

          {/* Posts, Members, Admin */}
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>53</Text>
          <Text style={styles.statLabel}>Posts</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Members</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>1</Text>
          <Text style={styles.statLabel}>Admin</Text>
        </View>
      </View>
      {/* Posts, Members, Admin */}
      
    {/* Profile */}
      <View>
        <Text style={styles.groupName}>OOTD Everyday</Text>
        <Text style={styles.description}>Fit check!</Text>
        <Text style={styles.description}>You know we'll hype you up.</Text>
      </View>
    {/* Profile */}

      {/* Member*/}
      <View style={styles.memberHeader}>
        <Text style={styles.memberTitle}>Member</Text>
      </View>
      {/* Member */}

      {/* Images */}
      <FlatList
        data={images}
        numColumns={3}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={styles.image} />
        )}
      />  
      {/* Images */}
    </View>
  );
};


const images = [
  "https://randomuser.me/api/portraits/women/1.jpg",
  "https://randomuser.me/api/portraits/men/2.jpg",
  "https://randomuser.me/api/portraits/women/3.jpg",
  "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
  "https://images.pexels.com/photos/1933873/pexels-photo-1933873.jpeg",
  "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg",
  "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
  "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg",
  "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg",
];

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

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statBox: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "bold",
  },  
  statLabel: {
    fontSize: 14,
    color: "gray",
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
  image: {
    width: 200,
    height: 200,
    margin: 2,
  },
});

export default GroupProfile;
