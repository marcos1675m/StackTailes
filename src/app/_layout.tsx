import { Stack } from 'expo-router'

export default function Layout() {
    return (
        <Stack
            screenOptions={{
                headerBackTitle: 'Voltar',
                headerShown: false,
            }}>
            <Stack.Screen name="index" options={{ title: 'Início' }} />
            <Stack.Screen name="details" options={{ headerShown: true, title: 'Detalhes' }} />
        </Stack>
    )
}