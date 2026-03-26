import { StyleSheet, Text, Image, View, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

// 資源提取：放在組件外，避免每次渲染都重新載入
const starFilled = require("../image/icon_star_filled.png");
const starEmpty = require("../image/icon_star_empty.png");

// 優化點 1：將卡片邏輯統一，Popular 跟 Newest 共用
const BookCard = ({ title, author, cover, rating = 5, hasStars = false }) => {
  const router = useRouter();
  // 建立星星陣列：根據 rating 數字填入 true/false
  const starArray = Array.from({ length: 5 }, (_, i) => i < rating);

  return (
    <TouchableOpacity 
      style={styles.bookCard} 
      onPress={() => router.push({
        pathname: "/detail",
        // 優化點 2：將圖片路徑名稱傳過去，解決詳情頁圖片死板問題
        params: { title, author, rating, coverName: title } 
      })}
    >
      <Image style={styles.bookCover} source={cover} />
      
      {/* 根據 props 決定是否顯示星星 */}
      {hasStars && (
        <View style={styles.ratingContainer}>
          {starArray.map((isFilled, index) => (
            <Image key={index} style={styles.starIcon} source={isFilled ? starFilled : starEmpty} />
          ))}
        </View>
      )}

      <Text style={styles.bookTitle} numberOfLines={1}>{title}</Text>
      <Text style={styles.bookAuthor}>{author}</Text>
    </TouchableOpacity>
  );
};

export default function Page() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header：頂部導航欄 */}
      <View style={styles.header}>
        <Image style={styles.menuIcon} source={require("../image/icon_menu.png")} />
        <Image style={styles.searchIcon} source={require("../image/icon_search.png")} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* 熱門書籍區塊 */}
        <View style={styles.section}>
          <Text style={styles.title}>Popular Books</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <BookCard title="Fashionopolis" author="Dana Thomas" cover={require("../image/fashion_book.png")} />
            <BookCard title="Chanel" author="Patrick Mauriès" cover={require("../image/book_chanel.png")} />
            <BookCard title="Calligraphy" author="June & Lucy" cover={require("../image/blue_book.png")} />
          </ScrollView>
        </View>

        {/* 最新書籍區塊 */}
        <View style={styles.section}>
          <Text style={styles.title}>Newest</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <BookCard title="Yves Saint Laurent" author="Suzy Menkes" rating={4} hasStars={true} cover={require("../image/pink_book.png")} />
            <BookCard title="The Book of Signs" author="Rudolf Koch" rating={3} hasStars={true} cover={require("../image/orange_book.png")} />
            <BookCard title="Stitched Up" author="Tansy E. Hoskins" rating={3} hasStars={true} cover={require("../image/book_yellow_woman.png")} />
          </ScrollView>
        </View>
      </ScrollView>

      {/* 底部 Tab：外觀展示 */}
      <View style={styles.bottomTab}>
        {/* Home */}
        <View style={styles.tabItemContainer}>
          <Image style={styles.tabIcon} source={require("../image/icon_home_actived.png")} />
          <Text style={[styles.tabText, { color: '#6200EE', fontWeight: 'bold' }]}>Home</Text>
        </View>
        {/* Wishlist */}
        <View style={styles.tabItemContainer}>
          <Image style={styles.tabIcon} source={require("../image/icon_nav_bookmark.png")} />
          <Text style={styles.tabText}>Wishlist</Text>
        </View>
        {/* My Books */}
        <View style={styles.tabItemContainer}>
          <Image style={styles.tabIcon} source={require("../image/icon_mybook.png")} />
          <Text style={styles.tabText}>My Books</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 32,
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginTop: 10,
  },
  menuIcon: {
    width: 24,
    height: 16,
  },
  searchIcon: {
    width: 24,
    height: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    paddingTop: 16,
    paddingBottom: 16,
  },
  content: {
    flex: 1,
    paddingLeft: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },
  bottomTab: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 20,
    backgroundColor: '#fff',
    borderTopWidth: 0.5,
    borderTopColor: '#0000000a',
  },
  tabItemContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  tabIcon: {
    width: 24,
    height: 24,
    marginBottom: 4,
    resizeMode: 'contain',
  },
  tabText: {
    fontSize: 12,
    color: "#666666",
  },
  bookCard: {
    width: 150,
    marginRight: 16,
  },
  bookCover: {
    width: 140,
    height: 200,
    marginBottom: 10,
  },
  bookTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#131313",
    marginBottom: 4,
  },
  bookAuthor: {
    fontSize: 12,
    color: "#888",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  starIcon: {
    width: 14,
    height: 14,
    marginRight: 3,
    resizeMode: 'contain',
  },
});