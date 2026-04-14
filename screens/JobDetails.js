import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';

export default function JobDetails({ route, applyJob, navigation }) {

    const { job } = route.params;

    return (

        <View style={styles.container}>

            {/* 🔥 SCROLLABLE CONTENT */}
            <ScrollView showsVerticalScrollIndicator={false}>

                <Image source={{ uri: job.logo }} style={styles.logo} />

                <Text style={styles.title}>{job.title}</Text>
                <Text style={styles.company}>{job.company}</Text>

                <Text style={styles.info}>📍 {job.location}</Text>
                <Text style={styles.salary}>💰 {job.salary}</Text>

                {/* JOB DESCRIPTION */}
                <Text style={styles.sectionTitle}>Job Description</Text>
                <Text style={styles.description}>
                    We are looking for a passionate and skilled {job.title} to join our dynamic team at {job.company}.
                    The ideal candidate will be responsible for developing high-quality applications, collaborating
                    with cross-functional teams, and delivering scalable and efficient solutions.
                </Text>

                {/* RESPONSIBILITIES */}
                <Text style={styles.sectionTitle}>Key Responsibilities</Text>
                <Text style={styles.description}>
                    • Develop, test, and maintain high-performance applications{"\n"}
                    • Collaborate with designers and backend developers{"\n"}
                    • Write clean, efficient, and reusable code{"\n"}
                    • Debug and optimize application performance{"\n"}
                    • Participate in code reviews and team discussions
                </Text>

                {/* REQUIREMENTS */}
                <Text style={styles.sectionTitle}>Requirements</Text>
                <Text style={styles.description}>
                    • Strong knowledge in relevant technologies for {job.title}{"\n"}
                    • Good understanding of software development lifecycle{"\n"}
                    • Problem-solving and analytical skills{"\n"}
                    • Ability to work in a team environment{"\n"}
                    • Strong communication skills
                </Text>

                {/* PERKS */}
                <Text style={styles.sectionTitle}>Perks & Benefits</Text>
                <Text style={styles.description}>
                    • Competitive salary package ({job.salary}){"\n"}
                    • Flexible work environment{"\n"}
                    • Opportunity to work on real-world projects{"\n"}
                    • Career growth and learning opportunities{"\n"}
                    • Health and wellness benefits
                </Text>

                {/* EXTRA SPACE FOR SCROLL */}
                <View style={{ height: 100 }} />

            </ScrollView>

            {/* 🔥 STICKY APPLY BUTTON */}
            <View style={styles.bottomBar}>
                <TouchableOpacity
                    style={styles.applyBtn}
                    onPress={() => {
                        applyJob(job);
                        alert("Applied Successfully!");
                        navigation.navigate('AppliedJobs');
                    }}
                >
                    <Text style={styles.applyText}>Apply Now</Text>
                </TouchableOpacity>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#e3f2fd'
    },

    logo: {
        width: 90,
        height: 90,
        resizeMode: 'contain',
        alignSelf: 'center',
        marginTop: 20,
        marginBottom: 10
    },

    title: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center'
    },

    company: {
        textAlign: 'center',
        color: '#555',
        marginBottom: 10
    },

    info: {
        textAlign: 'center',
        marginTop: 5
    },

    salary: {
        textAlign: 'center',
        fontWeight: 'bold',
        color: '#2e7d32',
        marginBottom: 10
    },

    sectionTitle: {
        marginTop: 15,
        marginHorizontal: 20,
        fontWeight: 'bold',
        fontSize: 16,
        color: '#0d47a1'
    },

    description: {
        marginTop: 5,
        marginHorizontal: 20,
        fontSize: 14,
        color: '#444',
        lineHeight: 20
    },

    bottomBar: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        backgroundColor: '#fff',
        padding: 15,
        borderTopWidth: 1,
        borderColor: '#ddd'
    },

    applyBtn: {
        backgroundColor: '#00bcd4',
        padding: 14,
        borderRadius: 10,
        alignItems: 'center'
    },

    applyText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16
    }

});