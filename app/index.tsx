import { router } from 'expo-router'
import React, { useEffect } from 'react'
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native'

const runimg = require("@/assets/images/runimg.png")

export default function Index() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/run")
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Image source={runimg} style={{ width: 200, height: 200 }} />
      <Text style={{ fontSize: 24, fontFamily: "Kanit_700Bold", marginTop: 20 }}>Run Tracker</Text>
      <Text style={{ fontSize: 18, fontFamily: "Kanit_400Regular", marginTop: 10, marginBottom: 20 }}>วื่งเพื่อสุขภาพ</Text>
      <ActivityIndicator size="large" color="#000000" />
    </View>
  )
}

const styles = StyleSheet.create({})