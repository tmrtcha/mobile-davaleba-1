import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function HomeScreen() {
  const [text, setText] = useState("");
  const [products, setProducts] = useState<any[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API Error: ", err);
        setLoading(false);
      });
  }, []);

  const handleSearch = (val: string) => {
    setText(val);
    if (!val.trim()) {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(
        (item) =>
          item.title && item.title.toLowerCase().includes(val.toLowerCase()),
      );
      setFilteredProducts(filtered);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>მოძებნე პროდუქტი (TextInput):</Text>
        <TextInput
          style={styles.input}
          placeholder="მაგ. Jacket, Electronics..."
          placeholderTextColor="#888"
          value={text}
          onChangeText={handleSearch}
        />
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#3182CE"
          style={{ marginTop: 20 }}
        />
      ) : (
        <View style={{ flex: 1 }}>
          <View style={styles.scrollSection}>
            <Text style={styles.sectionTitle}>პოპულარული (ScrollView):</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {products.slice(0, 5).map((item: any) => (
                <View key={item.id.toString()} style={styles.scrollCard}>
                  <Image
                    source={{ uri: item.image }}
                    style={styles.scrollCardImage}
                  />
                  <Text style={styles.scrollCardTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={styles.scrollCardPrice}>${item.price}</Text>
                </View>
              ))}
            </ScrollView>
          </View>

          <View style={styles.listSection}>
            <Text style={styles.sectionTitle}>ყველა პროდუქტი (FlatList):</Text>
            <FlatList
              data={filteredProducts}
              keyExtractor={(item: any) => item.id.toString()}
              renderItem={({ item }: { item: any }) => (
                <View style={styles.productCard}>
                  <Image
                    source={{ uri: item.image }}
                    style={styles.productImage}
                  />
                  <View style={styles.productInfo}>
                    <Text style={styles.productTitle} numberOfLines={2}>
                      {item.title}
                    </Text>
                    <Text style={styles.productCategory}>
                      {String(item.category).toUpperCase()}
                    </Text>
                    <Text style={styles.productPrice}>${item.price}</Text>
                  </View>
                </View>
              )}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7fafc",
    padding: 16,
  },
  inputContainer: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  label: {
    fontSize: 15,
    fontWeight: "700",
    color: "#2d3748",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1.5,
    borderColor: "#e2e8f0",
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    color: "#1a202c",
    backgroundColor: "#f8fafc",
  },
  scrollSection: {
    marginBottom: 20,
    height: 155,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1a202c",
    marginBottom: 8,
  },
  scrollCard: {
    backgroundColor: "#ffffff",
    width: 110,
    padding: 8,
    borderRadius: 12,
    marginRight: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  scrollCardImage: {
    width: 50,
    height: 50,
    resizeMode: "contain",
    marginBottom: 6,
  },
  scrollCardTitle: {
    fontSize: 11,
    fontWeight: "600",
    color: "#2d3748",
    textAlign: "center",
    width: "100%",
  },
  scrollCardPrice: {
    fontSize: 12,
    fontWeight: "700",
    color: "#3182CE",
    marginTop: 2,
  },
  listSection: {
    flex: 1,
  },
  productCard: {
    backgroundColor: "#ffffff",
    flexDirection: "row",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  productImage: {
    width: 60,
    height: 60,
    resizeMode: "contain",
    backgroundColor: "#fff",
  },
  productInfo: {
    flex: 1,
    marginLeft: 14,
  },
  productTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2d3748",
    marginBottom: 4,
  },
  productCategory: {
    fontSize: 11,
    color: "#a0aec0",
    fontWeight: "700",
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 15,
    fontWeight: "700",
    color: "#38a169",
  },
});
