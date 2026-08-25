import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';

export default function Details() {
  const router = useRouter();
  const { name: initialName } = useLocalSearchParams<{ name?: string }>();
  const [name, setName] = useState(initialName || 'Detalhes');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Stack.Screen
        options={{
          headerShown: true,
          title: name,
          headerStyle: { backgroundColor: '#F7F9FC' },
          headerTintColor: '#172033',
          headerTitleStyle: styles.headerTitle,
        }}
      />
      <View style={styles.content}>
        <View style={styles.eyebrowRow}>
          <View style={styles.eyebrowDot} />
          <Text style={styles.eyebrow}>INFORMAÇÕES</Text>
        </View>

        <Text style={styles.title}>Tudo em um só lugar.</Text>
        <Text style={styles.subtitle}>
          Consulte os detalhes de <Text style={styles.highlight}>{name}</Text> e mantenha esta
          tela sempre atualizada.
        </Text>

        <View style={styles.infoCard}>
          <View style={styles.iconCircle}>
            <Text style={styles.icon}>✦</Text>
          </View>
          <View style={styles.cardCopy}>
            <Text style={styles.cardLabel}>ITEM ATUAL</Text>
            <Text style={styles.cardName}>{name}</Text>
            <Text style={styles.cardHint}>Pronto para ser revisado</Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Atualizar título"
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={() => {
            const updatedName = 'Atualizado';
            setName(updatedName);
            router.setParams({ name: updatedName });
          }}>
          <Text style={styles.buttonText}>Atualizar título</Text>
          <Text style={styles.buttonArrow}>→</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 42,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  eyebrowRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  eyebrowDot: {
    backgroundColor: '#F25F5C',
    borderRadius: 5,
    height: 10,
    width: 10,
  },
  eyebrow: {
    color: '#667085',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  title: {
    color: '#172033',
    fontSize: 34,
    fontWeight: '800',
    lineHeight: 40,
    maxWidth: 320,
  },
  subtitle: {
    color: '#667085',
    fontSize: 16,
    lineHeight: 24,
    marginTop: 14,
    maxWidth: 340,
  },
  highlight: {
    color: '#172033',
    fontWeight: '700',
  },
  infoCard: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E6EAF0',
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    marginTop: 36,
    padding: 18,
    shadowColor: '#172033',
    shadowOffset: { height: 8, width: 0 },
    shadowOpacity: 0.07,
    shadowRadius: 18,
    elevation: 3,
  },
  iconCircle: {
    alignItems: 'center',
    backgroundColor: '#E8F3F1',
    borderRadius: 24,
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  icon: {
    color: '#1E8A78',
    fontSize: 24,
  },
  cardCopy: {
    flex: 1,
    marginLeft: 14,
  },
  cardLabel: {
    color: '#98A2B3',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  cardName: {
    color: '#172033',
    fontSize: 19,
    fontWeight: '700',
    marginTop: 3,
  },
  cardHint: {
    color: '#98A2B3',
    fontSize: 13,
    marginTop: 3,
  },
  button: {
    alignItems: 'center',
    backgroundColor: '#172033',
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingHorizontal: 20,
    paddingVertical: 17,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  buttonArrow: {
    color: '#FFFFFF',
    fontSize: 24,
  },
});
