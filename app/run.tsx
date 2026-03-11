import { supabase } from "@/services/supabase";
import { Runtypes } from "@/types/runtypes";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import { Alert, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const run = require("@/assets/images/runimg.png");

export default function Run() {
    const [runs, setRuns] = useState<Runtypes[]>([]);

    const fetchRuns = async () => {
        const { data, error } = await supabase.from("runs").select("*");
        if (error) {
            Alert.alert("เกิดข้อผิดพลาดในการดึงข้อมูล");
            return;
        }
        setRuns(data as Runtypes[]);

    };

    useFocusEffect(
        useCallback(() => {
            fetchRuns();
        }, [])
    );

    const renderItem = ({ item }: { item: Runtypes }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/${item.id}`)}
            activeOpacity={0.7}
        >
            <View style={styles.cardContent}>
                <Image
                    source={{ uri: item.image_url }}
                    style={styles.cardImage}
                />
                <View style={styles.distanceBadge}>
                    <Text style={styles.locationText}>{item.location}</Text>
                    <Text style={styles.dateText}>
                        {(() => {
                            const date = new Date(item.run_date);
                            const buddhistYear = 'พ.ศ. ' + (date.getFullYear() + 543);
                            return new Intl.DateTimeFormat('th-TH', {
                                month: 'long',
                                day: 'numeric',
                            }).format(date) + ' ' + buddhistYear;
                        })()}
                    </Text>
                </View>
                <Text style={styles.distanceText}>{item.distance} km</Text>
            </View>

            <Ionicons name="chevron-forward" size={20} color="#CCC" />
        </TouchableOpacity>
    );


    return (
        <View style={styles.container}>
            <Image source={run} style={styles.imalogo} />

            <FlatList
                data={runs}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
            />
            <TouchableOpacity
                style={styles.floatingBtn}
                onPress={() => router.push("/add")}
            >
                <Ionicons name="add" size={30} color="white" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    imaShow: {
        width: 75,
        height: 75,
        marginRight: 10,
    },
    cardItem: {
        flex: 1,
        flexDirection: "row",
        margin: 5,
        width: "100%",
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 5,
        padding: 10,
    },
    imalogo: {
        width: 120,
        height: 120,
        marginTop: 30,
        alignSelf: "center",
    },
    floatingBtn: {
        padding: 10,
        backgroundColor: "#1889da",
        width: 50,
        height: 50,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
        position: "absolute",
        bottom: 60,
        right: 40,
        elevation: 3,
    },
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
    },
    cardContent: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginRight: 10,
    },
    cardImage: {
        width: 80,
        height: 80,
        borderRadius: 10,
    },
    distanceBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    locationText: {
        fontFamily: 'Kanit_700Bold',
        fontSize: 18,
        color: '#333',
        marginBottom: 4,
    },
    dateText: {
        fontFamily: 'Kanit_400Regular',
        fontSize: 14,
        color: '#888',
    },
    distanceText: {
        fontFamily: 'Kanit_700Bold',
        fontSize: 14,
        color: '#007AFF',
    },
    listPadding: {
        padding: 20,
        paddingBottom: 100, // เว้นที่ให้ FAB
    },
});
