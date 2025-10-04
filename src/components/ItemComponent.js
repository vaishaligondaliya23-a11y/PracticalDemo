import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';

// Reusable Article Item component
// Props:
// - item: article object
// - onArchive: function to call when archiving (for active list)
// - onRestore: function to call when restoring (for archived list)
// - showArchive: boolean to show archive swipe action
function RightActions({ onArchive, item }) {
    return (
        <TouchableOpacity style={styles.archiveBtn} onPress={() => onArchive && onArchive(item)}>
            <Text style={styles.actionText}>Archive</Text>
        </TouchableOpacity>
    );
}

export default function Item({ item, onArchive, onRestore, showArchive = true }) {
    return (
        <Swipeable renderRightActions={showArchive ? () => <RightActions onArchive={onArchive} item={item} /> : undefined}>
            <View style={styles.item}>
                {item.urlToImage ? <Image source={{ uri: item.urlToImage }} style={styles.image} /> : null}
                <View style={styles.content}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.author}>{item.author}</Text>
                    <Text style={styles.date}>{item.publishedAt ? item.publishedAt.substring(0, 10) : ''}</Text>
                    <Text style={styles.excerpt}>{item.content}</Text>
                    {onRestore ? (
                        <TouchableOpacity style={styles.restoreBtn} onPress={() => onRestore(item)}>
                            <Text style={styles.actionText}>Restore</Text>
                        </TouchableOpacity>
                    ) : null}
                </View>
            </View>
        </Swipeable>
    );
}

const styles = StyleSheet.create({
    item: {
        flexDirection: 'row',
        padding: 12,
        marginVertical: 6,
        marginHorizontal: 10,
        backgroundColor: '#fafafa',
        borderRadius: 8,
        elevation: 2,
    },
    image: {
        width: 80,
        height: 80,
        marginRight: 12,
        borderRadius: 8,
        backgroundColor: '#eee',
    },
    content: {
        flex: 1,
    },
    title: {
        fontWeight: 'bold',
        fontSize: 16,
        marginBottom: 2,
    },
    author: {
        color: '#555',
        marginBottom: 2,
    },
    date: {
        color: '#888',
        fontSize: 12,
        marginBottom: 2,
    },
    excerpt: {
        color: '#333',
        marginBottom: 4,
    },
    archiveBtn: {
        backgroundColor: '#e74c3c',
        justifyContent: 'center',
        alignItems: 'center',
        width: 80,
        borderRadius: 8,
        marginVertical: 6,
    },
    restoreBtn: {
        backgroundColor: '#27ae60',
        padding: 8,
        borderRadius: 8,
        marginTop: 8,
        alignSelf: 'flex-start',
    },
    actionText: { color: 'white' },
});