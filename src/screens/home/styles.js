import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    header: {
        flexDirection: 'row',
        padding: 10,
        alignItems: 'center',
        backgroundColor: '#eee',
    },
    search: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 8,
        paddingHorizontal: 10,
        marginRight: 10,
        height: 40,
        borderWidth: 1,
        borderColor: '#ccc',
    },
    indicator: {
        marginTop: 40
    },
    navBtn: {
        padding: 10,
        backgroundColor: '#ddd',
        borderRadius: 8,
    },
    errorText: {
        color: 'red',
        margin: 20
    },
    containerList: {
        paddingBottom: 20
    },

});