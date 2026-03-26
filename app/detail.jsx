import { useState } from 'react';
// 關鍵修正：這裡必須包含 StyleSheet
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';

// 圖片資源引用
const bookmarkEmpty = require("../image/icon_bookmark.png");
const bookmarkFilled = require("../image/icon_bookmark_actived.png");
const starFilled = require("../image/icon_star_filled.png");
const starEmpty = require("../image/icon_star_empty.png");

export default function Detail() {
    const { title, author, rating, coverName } = useLocalSearchParams();
    const router = useRouter();
    const [isBookmarked, setIsBookmarked] = useState(false);
    
    const toggleBookmark = () => setIsBookmarked(!isBookmarked);

    // 動態匹配圖片邏輯
    let displayCover;
    switch(coverName) {
        case 'Fashionopolis': displayCover = require("../image/fashion_book.png"); break;
        case 'Chanel': displayCover = require("../image/book_chanel.png"); break;
        case 'Calligraphy': displayCover = require("../image/blue_book.png"); break;
        case 'Yves Saint Laurent': displayCover = require("../image/pink_book.png"); break;
        case 'The Book of Signs': displayCover = require("../image/orange_book.png"); break;
        case 'Stitched Up': displayCover = require("../image/book_yellow_woman.png"); break;
        default: displayCover = require("../image/fashion_book.png");
    }

    const numericRating = rating ? parseInt(rating) : 5;
    const starArray = Array.from({ length: 5 }, (_, index) => index < numericRating);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()}>
                        <Image source={require("../image/icon_back.png")} style={styles.icon} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={toggleBookmark}>
                        <Image source={isBookmarked ? bookmarkFilled : bookmarkEmpty} style={styles.icon} />
                    </TouchableOpacity>
                </View>

                {/* Content */}
                <View style={styles.content}>
                    <View style={styles.imageContainer}>
                        <Image source={displayCover} style={styles.bookCover} />
                    </View>

                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.author}>{author}</Text>
                    
                    <View style={styles.ratingRow}>
                        <View style={styles.ratingContainer}>
                            {starArray.map((isFilled, index) => (
                                <Image key={index} style={styles.starIcon} source={isFilled ? starFilled : starEmpty} />
                            ))}
                        </View>
                        <Text style={styles.ratingText}>{numericRating}.0 / 5.0</Text>
                    </View>

                    <Text style={styles.description}>
                        A spectacular visual journey through fashion and design, exploring the heritage and the future of the industry.
                    </Text>

                    <TouchableOpacity style={styles.buyButton} activeOpacity={0.8}>
                        <Text style={styles.buyButtonText}>BUY NOW FOR $46.99</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

            {/* Bottom Tab Bar */}
            <View style={styles.bottomTab}>
                <TouchableOpacity style={styles.tabItemContainer} onPress={() => router.replace("/")}>
                    <Image style={styles.tabIcon} source={require("../image/icon_home_actived.png")} />
                    <Text style={[styles.tabText, { color: '#6200EE', fontWeight: 'bold' }]}>Home</Text>
                </TouchableOpacity>
                <View style={styles.tabItemContainer}>
                    <Image style={styles.tabIcon} source={require("../image/icon_nav_bookmark.png")} />
                    <Text style={styles.tabText}>Wishlist</Text>
                </View>
                <View style={styles.tabItemContainer}>
                    <Image style={styles.tabIcon} source={require("../image/icon_mybook.png")} />
                    <Text style={styles.tabText}>My Books</Text>
                </View>
            </View>
        </SafeAreaView>
    );
}

// 樣式表一定要保留
const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: "#fff" 
    },
    header:  { 
        flexDirection: "row", 
        justifyContent: "space-between", 
        paddingTop: 20, paddingHorizontal: 20, 
        paddingVertical: 10 
    },
    icon: { 
        width: 24, 
        height: 24, 
        resizeMode: "contain" 
    },
    content: { 
        flex: 1, 
        alignItems: "center", 
        paddingHorizontal: 30 
    },
    imageContainer: { 
        marginVertical: 30, 
        elevation: 15, 
        shadowColor: "#000", 
        shadowOpacity: 0.2, 
        shadowRadius: 10 
    },
    bookCover: { 
        width: 220, 
        height: 320, 
        borderRadius: 10 
    },
    title: { 
        fontSize: 24, 
        fontWeight: "bold", 
        textAlign: "center", 
        color: "#131313" 
    },
    author: { 
        fontSize: 14, 
        color: "#666", 
        marginTop: 5 
    },
    ratingRow: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        marginVertical: 15 
    },
    ratingContainer: { 
        flexDirection: "row", 
        marginRight: 10, 
        gap: 4 
    },
    starIcon: { 
        width: 14, 
        height: 14 
    },
    ratingText: { 
        fontSize: 14, 
        fontWeight: "bold", 
        color: "#666" 
    },
    description: { 
        textAlign: "center", 
        color: "#131313", 
        lineHeight: 22 
    },
    buyButton: { 
        backgroundColor: "#6200EE", 
        width: 190, 
        paddingVertical: 16, 
        borderRadius: 4, 
        marginTop: 30 
    },
    buyButtonText: { 
        color: "#fff", 
        fontWeight: "bold", 
        textAlign: "center" 
    },
    bottomTab: { 
        flexDirection: "row", 
        alignItems: "center", 
        paddingVertical: 20, 
        backgroundColor: '#fff', 
        borderTopWidth: 0.5, 
        borderTopColor: '#0000000a' 
    },
    tabItemContainer: { 
        flex: 1, 
        alignItems: "center", 
        justifyContent: "center" 
    },
    tabIcon: { 
        width: 24, 
        height: 24, 
        marginBottom: 4, 
        resizeMode: 'contain' 
    },
    tabText: { 
        fontSize: 12, 
        color: "#666666" 
    }
});