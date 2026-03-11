import { supabase } from '@/services/supabase';
import { Ionicons } from '@expo/vector-icons';
import { decode } from 'base64-arraybuffer';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Add() {
    const router = useRouter();

    const [location, setLocation] = useState('');
    const [distance, setDistance] = useState('');
    const [timeofday, setTimeofday] = useState('เช้า');
    const [image, setImage] = useState<string | null>(null);
    const [base64Image, setBase64Image] = useState<string | null>(null);

    const handleTakePhoto = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
            alert('ขออนุญาตเข้าถึงกล้องเพื่อถ่ายภาพ');
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.5,
            base64: true,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
            setBase64Image(result.assets[0].base64 || null);
        }
    };

    const handleSaveToSupaBase = async () => {
        if (!location || !distance || !image) {
            Alert.alert('กรุณากรอกข้อมูลให้ครบถ้วนและถ่ายภาพสถานที่');
            return;
        }

        let image_url = null;
        const filename = `ima_${Date.now()}.jpg`;
        const { error: uploadError } = await supabase.storage.from("run_bk")
            .upload(filename, decode(base64Image!), {
                contentType: 'image/jpeg',
            });

        if (uploadError) throw uploadError;

        image_url = await supabase.storage
            .from("run_bk")
            .getPublicUrl(filename)
            .data.publicUrl;

        const { error: insertError } = await supabase.from("runs").insert([
            {
                location: location,
                distance: distance,
                timeofday: timeofday,
                image_url: image_url,
                run_date: new Date().toISOString().split('T')[0],
            },
        ]);

        if (insertError) {
            Alert.alert('เกิดข้อผิดพลาดในการบันทึกข้อมูล');
            return;
        }

        Alert.alert('บันทึกข้อมูลสำเร็จ');
        router.back();
    }

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : "height"}
        >
            <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
                <Text style={styles.titleshow}>สถานที่วิ่ง</Text>
                <TextInput placeholder='เช่น สวนลุมพินี' style={styles.inputValue} value={location} onChangeText={setLocation} />
                <Text style={styles.titleshow}>ระยะทาง (กิโลเมตร)</Text>
                <TextInput placeholder='เช่น 30 กิโลเมตร' keyboardType='numeric' style={styles.inputValue} value={distance} onChangeText={setDistance} />
                <Text style={styles.titleshow}>ช่วงเวลา</Text>
                <View style={{ flexDirection: 'row', marginBottom: 20 }}>
                    <TouchableOpacity onPress={() => setTimeofday('เช้า')}
                        style={[styles.todbtn, { backgroundColor: timeofday === 'เช้า' ? '#007AFF' : '#afafaf' }]}>
                        <Text style={{ fontFamily: 'Kanit-400Regular', color: '#fff' }}>เช้า</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setTimeofday('เย็น')}
                        style={[styles.todbtn, { backgroundColor: timeofday === 'เย็น' ? '#007AFF' : '#afafaf' }]}>
                        <Text style={{ fontFamily: 'Kanit-400Regular', color: '#fff' }}>เย็น</Text>
                    </TouchableOpacity>
                </View>
                <Text style={styles.titleshow}>รูปภาพสถานที่</Text>
                <TouchableOpacity style={styles.takePhotoButton} onPress={handleTakePhoto}>
                    {image ? (
                        <Image source={{ uri: image }} style={{ width: "100%", height: 200 }} />
                    )
                        : (<View style={{ alignItems: 'center' }}>
                            <Ionicons name="camera-outline" size={30} color="#d3d3d3" />
                            <Text style={{ fontFamily: 'Kanit-400Regular', marginTop: 5, color: '#babaaa' }}>
                                กดเพื่อถ่ายภาพ
                            </Text>

                        </View>)
                    }
                </TouchableOpacity>
                <TouchableOpacity style={styles.saveButton} onPress={handleSaveToSupaBase}>
                    <Text style={{ fontFamily: 'Kanit-700Bold', color: '#fff' }}>
                        บันทึกข้อมูล
                    </Text>
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    saveButton: {
        padding: 15, backgroundColor: '#007AFF', borderRadius: 8, alignItems: 'center', marginTop: 20,
    },
    titleshow: {
        fontFamily: 'Kanit-700Bold',
        marginBottom: 10,
    },
    inputValue: {
        borderWidth: 1, borderColor: '#ccc', borderRadius: 5, padding: 10, marginBottom: 20, fontFamily: 'Kanit-400Regular',
        backgroundColor: '#afafaf',
    },
    takePhotoButton: {
        width: "100%",
        height: 200,
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    todbtn: {
        paddingHorizontal: 20, paddingVertical: 10, borderRadius: 5, marginRight: 10
    },
})

