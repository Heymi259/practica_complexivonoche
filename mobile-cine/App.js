import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, ActivityIndicator } from 'react-native';

export default function App() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Datos simulados de la colección NoSQL (MongoDB / reservas_log)
  const mockNoSqlLogs = [
    { _id: '64f8a1', cliente: 'Carlos Mendoza', película: 'Inception', fecha: '2026-08-12 20:15', asientos: 2 },
    { _id: '64f8a2', cliente: 'Heymi De La Cruz', película: 'Avatar 2', fecha: '2026-08-12 20:45', asientos: 4 },
    { _id: '64f8a3', cliente: 'Ana Gómez', película: 'Inception', fecha: '2026-08-12 21:00', asientos: 1 }
  ];

  useEffect(() => {
    // Intenta consumir la API NoSQL, si no responde usa los datos locales
    fetch('http://127.0.0.1:8000/api/reservas_log/')
      .then(res => res.json())
      .then(data => {
        setLogs(data.length ? data : mockNoSqlLogs);
        setLoading(false);
      })
      .catch(() => {
        setLogs(mockNoSqlLogs);
        setLoading(false);
      });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Cine App - Móvil</Text>
      <Text style={styles.subheader}>Historial de Reservas (NoSQL - MongoDB)</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#6200ff" />
      ) : (
        <FlatList
          data={logs}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.title}>Cliente: {item.cliente}</Text>
              <Text style={styles.text}>Película: {item.película}</Text>
              <Text style={styles.text}>Asientos: {item.asientos} | {item.fecha}</Text>
              <Text style={styles.tag}>ID Colección NoSQL: {item._id}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', paddingTop: 50, paddingHorizontal: 20 },
  header: { fontSize: 24, fontWeight: 'bold', color: '#fff', textAlign: 'center' },
  subheader: { fontSize: 14, color: '#aaa', textAlign: 'center', marginBottom: 20 },
  card: { backgroundColor: '#1e1e1e', padding: 15, borderRadius: 8, marginBottom: 12, borderLeftWidth: 4, borderLeftColor: '#6200ff' },
  title: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
  text: { fontSize: 14, color: '#ccc', marginTop: 4 },
  tag: { fontSize: 11, color: '#777', marginTop: 6, fontStyle: 'italic' }
});