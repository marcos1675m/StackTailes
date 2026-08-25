import { useRouter } from 'expo-router'
import { SafeAreaView, StatusBar, Text, View } from 'react-native'
import Botao from '../../components/Botao'
import styles from '../../constants/styles'

export default function Index() {
    const router = useRouter()

    return (
        <SafeAreaView style={styles.tela}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.conteudo}>
                <View style={styles.marcador}>
                    <View style={styles.marcadorPonto} />
                    <Text style={styles.marcadorTexto}>STACKTAILES</Text>
                </View>

                <Text style={styles.titulo}>Organize suas ideias com clareza.</Text>
                <Text style={styles.descricao}>
                    Um ponto de partida simples para consultar e atualizar suas informações.
                </Text>

                <View style={{ marginTop: 34 }}>
                    <Botao
                        accessibilityLabel="Abrir detalhes"
                        onPress={() => router.push('/details?name=Meu%20item')}>
                        Abrir detalhes
                    </Botao>
                </View>

                <Text style={styles.rodape}>Tudo pronto para começar.</Text>
            </View>
        </SafeAreaView>
    )
}
