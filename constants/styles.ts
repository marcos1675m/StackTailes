import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    tela: {
        backgroundColor: '#F7F9FC',
        flex: 1,
    },
    conteudo: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    centralizado: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    marcador: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: 8,
        marginBottom: 16,
    },
    marcadorPonto: {
        backgroundColor: '#F25F5C',
        borderRadius: 5,
        height: 10,
        width: 10,
    },
    marcadorTexto: {
        color: '#667085',
        fontSize: 12,
        fontWeight: '800',
        letterSpacing: 1.4,
    },
    titulo: {
        color: '#172033',
        fontSize: 36,
        fontWeight: '800',
        lineHeight: 42,
        maxWidth: 330,
    },
    descricao: {
        color: '#667085',
        fontSize: 16,
        lineHeight: 24,
        marginTop: 14,
        maxWidth: 340,
    },
    destaque: {
        color: '#172033',
        fontWeight: '700',
    },
    rodape: {
        color: '#98A2B3',
        fontSize: 13,
        marginTop: 16,
    }
});
export default styles