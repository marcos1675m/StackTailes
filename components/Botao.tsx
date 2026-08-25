import type { ReactNode } from 'react'
import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native'

export interface BotaoProps {
    children: ReactNode
    onPress?: PressableProps['onPress']
    accessibilityLabel?: string
}

export default function Botao({ children, onPress, accessibilityLabel }: BotaoProps) {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel}
            style={({ pressed }) => [styles.botao, pressed && styles.pressionado]}
            onPress={onPress}
        >
            <Text style={styles.texto}>{children}</Text>
            <Text style={styles.seta}>→</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    botao: {
        alignItems: 'center',
        backgroundColor: '#172033',
        borderRadius: 14,
        flexDirection: 'row',
        justifyContent: 'space-between',
        minHeight: 58,
        paddingHorizontal: 20,
    },
    pressionado: {
        opacity: 0.78,
        transform: [{ scale: 0.98 }],
    },
    texto: {
        color: '#FFFFFF',
        flex: 1,
        fontSize: 16,
        fontWeight: '700',
    },
    seta: {
        color: '#F25F5C',
        fontSize: 25,
        fontWeight: '600',
    },
})

