/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { useEffect, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ItemComponent from '../../components/ItemComponent';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { styles } from './styles';

function ArchiveScreen({ navigation }) {
    const [archived, setArchived] = useState([]);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            AsyncStorage.getItem('archived').then((data) => {
                setArchived(data ? JSON.parse(data) : []);
            });
        });
        return unsubscribe;
    }, [navigation]);

    const restoreArticle = async (item) => {
        try {
            // remove from archived list
            const updatedArchived = archived.filter((a) => a.url !== item.url);
            await AsyncStorage.setItem('archived', JSON.stringify(updatedArchived));
            setArchived(updatedArchived);

            // add back to active list 
            const activeRaw = await AsyncStorage.getItem('active');
            const activeList = activeRaw ? JSON.parse(activeRaw) : [];
            // avoid duplicates
            const exists = activeList.some((a) => a.url === item.url);
            const updatedActive = exists ? activeList : [item, ...activeList];
            await AsyncStorage.setItem('active', JSON.stringify(updatedActive));

            Alert.alert('Restored', 'Article has been restored.');
            // navigate back so Home screen can refresh on focus
            navigation.goBack();
        } catch (e) {
            Alert.alert('Error', 'Could not restore the article.');
        }
    };

    const renderItem = ({ item }) => (
        <ItemComponent item={item} onRestore={restoreArticle} showArchive={false} />

    );

    return (
        <GestureHandlerRootView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.navBtn}
                    onPress={() => navigation.goBack()}
                >
                    <Text>Back</Text>
                </TouchableOpacity>
            </View>
            <FlatList
                data={archived}
                keyExtractor={(item) => item.url}
                renderItem={renderItem}
                contentContainerStyle={styles.containerList}
                ListEmptyComponent={
                    <Text style={styles.noData}>No archived articles.</Text>
                }
            />
        </GestureHandlerRootView>
    );
}


export default ArchiveScreen;
