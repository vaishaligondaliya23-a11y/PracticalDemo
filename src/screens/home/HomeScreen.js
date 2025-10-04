/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useEffect, useState, useCallback } from 'react';
import { ActivityIndicator, FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Base_url } from '../../resources/Constant';
import ItemComponent from '../../components/ItemComponent';
import { styles } from './styles';


function HomeScreen({ navigation }) {
    const [articles, setArticles] = useState([]);
    const [archived, setArchived] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');

    useEffect(() => {
        // load archived and active from storage when component mounts
        const loadStored = async () => {
            try {
                const [archivedRaw, activeRaw] = await Promise.all([
                    AsyncStorage.getItem('archived'),
                    AsyncStorage.getItem('active'),
                ]);
                if (archivedRaw) setArchived(JSON.parse(archivedRaw));
                if (activeRaw) {
                    setArticles(JSON.parse(activeRaw));
                    setLoading(false);
                }
            } catch (e) {
                // ignore and fall back to network fetch
            }
        };
        loadStored();
    }, []);

    useEffect(() => {
        // if active articles already loaded from storage, skip network fetch
        if (articles && articles.length > 0) {
            setLoading(false);
            return;
        }
        setLoading(true);
        fetch(Base_url)
            .then((res) => res.json())
            .then((data) => {
                const fetched = data.articles || [];
                setArticles(fetched);
                // persist fetched articles as active list so restores can add back
                AsyncStorage.setItem('active', JSON.stringify(fetched)).catch(() => { });
                setLoading(false);
            })
            .catch(() => {
                setError('Failed to load news');
                setLoading(false);
            });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // refresh articles when returning to this screen
    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', async () => {
            try {
                const [archivedRaw, activeRaw] = await Promise.all([
                    AsyncStorage.getItem('archived'),
                    AsyncStorage.getItem('active'),
                ]);
                if (archivedRaw) setArchived(JSON.parse(archivedRaw));
                if (activeRaw) setArticles(JSON.parse(activeRaw));
            } catch (e) {
                // ignore
            }
        });
        return unsubscribe;
    }, [navigation]);


    const archiveArticle = useCallback(
        (item) => {
            const updatedArticles = articles.filter((a) => a.url !== item.url);
            const updatedArchived = [...archived, item];
            setArticles(updatedArticles);
            setArchived(updatedArchived);
            AsyncStorage.setItem('archived', JSON.stringify(updatedArchived));
        },
        [articles, archived]
    );

    const filteredArticles = articles.filter(
        (a) =>
            (a.title && a.title.toLowerCase().includes(search.toLowerCase())) ||
            (a.author && a.author.toLowerCase().includes(search.toLowerCase()))
    );

    const renderItem = ({ item }) => (
        <ItemComponent item={item} onArchive={archiveArticle} showArchive={true} />

    );
    return (
        <GestureHandlerRootView style={styles.container}>
            <View style={styles.header}>
                <TextInput
                    style={styles.search}
                    placeholder="Search..."
                    value={search}
                    onChangeText={setSearch}
                />
                <TouchableOpacity
                    style={styles.navBtn}
                    onPress={() => navigation.navigate('ArchiveScreen')}
                >
                    <Text>Archived</Text>
                </TouchableOpacity>
            </View>
            {loading ? (
                <ActivityIndicator style={styles.indicator} />
            ) : error ? (
                <Text style={styles.errorText}>{error}</Text>
            ) : (
                <FlatList
                    data={filteredArticles}
                    keyExtractor={(item) => item.url}
                    renderItem={renderItem}
                    contentContainerStyle={styles.containerList}
                />
            )}
        </GestureHandlerRootView>
    );
}


export default HomeScreen;
