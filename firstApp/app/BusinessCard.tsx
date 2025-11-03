import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

const BusinessCard = () => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
     
        <Image
          source={{ uri: 'https://i.pravatar.cc/150?img=3' }} 
          style={styles.avatar}
        />

      
        <View style={styles.infoContainer}>
          <Text style={styles.name}>Bùi Thế Anh</Text>
          <Text style={styles.job}>Mobile Developer</Text>
          <Text style={styles.contact}>buitheanh16812@gmail.com</Text>
          
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  card: {
    width: 320,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',

    elevation: 6,
  
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  infoContainer: {
    alignItems: 'center',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },
  job: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  contact: {
    fontSize: 14,
    color: '#888',
    marginTop: 8,
  },
});

export default BusinessCard;
