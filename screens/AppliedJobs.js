import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function AppliedJobs({ jobs }) {

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Applied Jobs</Text>

            {jobs.length === 0 ? (
                <Text>No jobs applied yet</Text>
            ) : (
                <FlatList
                    data={jobs}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.card}>
                            <Text style={styles.job}>{item.title}</Text>
                            <Text>{item.company}</Text>
                            <Text>{item.location}</Text>
                        </View>
                    )}
                />
            )}

        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    title: { fontSize: 22, fontWeight: 'bold' },
    card: { backgroundColor: '#fff', padding: 15, marginVertical: 10, borderRadius: 10 },
    job: { fontWeight: 'bold' }
});