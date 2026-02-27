import React, { useCallback, useEffect } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

const SPLASH_DURATION = 2200;

const SplashScreen = ({ navigation }: Props) => {
    const scaleAnim = new Animated.Value(0.6);
    const opacityAnim = new Animated.Value(0);
    const subtitleAnim = new Animated.Value(0);

    const startAnimations = useCallback(() => {
        Animated.parallel([
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 6,
                tension: 40,
                useNativeDriver: true,
            }),
            Animated.timing(opacityAnim, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
            }),
        ]).start();

        Animated.timing(subtitleAnim, {
            toValue: 1,
            duration: 800,
            delay: 500,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
        }).start();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        startAnimations();

        const timer = setTimeout(() => {
            navigation.replace('Board');
        }, SPLASH_DURATION);

        return () => clearTimeout(timer);
    }, [navigation, startAnimations]);

    return (
        <View style={styles.container}>
            {/* Gradient-like layered background */}
            <View style={styles.bgCircle1} />
            <View style={styles.bgCircle2} />

            <Animated.View
                style={[
                    styles.logoContainer,
                    {
                        opacity: opacityAnim,
                        transform: [{ scale: scaleAnim }],
                    },
                ]}
            >
                <View style={styles.iconBox}>
                    <Text style={styles.icon}>📋</Text>
                </View>
                <Text style={styles.appName}>TaskGrid</Text>
            </Animated.View>

            <Animated.View
                style={[
                    styles.subtitleWrap,
                    {
                        opacity: subtitleAnim,
                        transform: [
                            {
                                translateY: subtitleAnim.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [20, 0],
                                }),
                            },
                        ],
                    },
                ]}
            >
                <Text style={styles.subtitle}>Organize · Prioritize · Ship</Text>
            </Animated.View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>Built with ❤️</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0B1220',
        alignItems: 'center',
        justifyContent: 'center',
    },
    bgCircle1: {
        position: 'absolute',
        width: 400,
        height: 400,
        borderRadius: 200,
        backgroundColor: '#0F766E15',
        top: -100,
        right: -100,
    },
    bgCircle2: {
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: '#3B82F610',
        bottom: -80,
        left: -80,
    },
    logoContainer: {
        alignItems: 'center',
    },
    iconBox: {
        width: 100,
        height: 100,
        borderRadius: 28,
        backgroundColor: '#141D2E',
        borderWidth: 2,
        borderColor: '#34D39940',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
        shadowColor: '#34D399',
        shadowOpacity: 0.3,
        shadowRadius: 20,
        shadowOffset: { width: 0, height: 8 },
        elevation: 10,
    },
    icon: {
        fontSize: 44,
    },
    appName: {
        fontSize: 36,
        fontWeight: '900',
        color: '#E5E7EB',
        letterSpacing: 1,
    },
    subtitleWrap: {
        marginTop: 12,
    },
    subtitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#34D399',
        letterSpacing: 2,
    },
    footer: {
        position: 'absolute',
        bottom: 50,
    },
    footerText: {
        fontSize: 12,
        color: '#9CA3AF60',
        fontWeight: '500',
    },
});

export default SplashScreen;
