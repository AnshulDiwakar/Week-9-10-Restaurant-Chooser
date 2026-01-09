import React from "react";
import {
  View,
  Text,
  FlatList,
  Alert,
  TouchableOpacity,
  StyleSheet
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CustomButton from "../components/CustomButton";
import CustomTextInput from "../components/CustomTextInput";

const Stack = createNativeStackNavigator();

// --------------------------------------------------------
// LIST SCREEN
// --------------------------------------------------------
class ListScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = { listData: [] };
  }

  componentDidMount() {
    this.props.navigation.addListener("focus", () => {
      this.loadRestaurants();
    });
  }

  loadRestaurants = async () => {
    const raw = await AsyncStorage.getItem("restaurants");
    const restaurants = raw ? JSON.parse(raw) : [];
    this.setState({ listData: restaurants });
  };

  deleteRestaurant = (key) => {
    Alert.alert("Delete", "Remove restaurant?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const updated = this.state.listData.filter(r => r.key !== key);
          await AsyncStorage.setItem("restaurants", JSON.stringify(updated));
          this.loadRestaurants();
        }
      }
    ]);
  };

  renderItem = ({ item }) => (
    <View style={styles.listItem}>
      <View style={{ flex: 1 }}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.info}>{item.phone}</Text>
        <Text style={styles.info}>{item.address}</Text>
        <Text style={styles.info}>{item.website}</Text>
      </View>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => this.deleteRestaurant(item.key)}
      >
        <Text style={styles.deleteButtonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Restaurants</Text>

        <FlatList
          style={{ width: "94%" }}
          data={this.state.listData}
          keyExtractor={(item) => item.key.toString()}
          renderItem={this.renderItem}
        />

        <CustomButton
          text="Add Restaurant"
          onPress={() => this.props.navigation.navigate("Add")}
        />
      </View>
    );
  }
}

// --------------------------------------------------------
// ADD SCREEN (FULL VALIDATION REQUIRED BY WEEK 9–10)
// --------------------------------------------------------
class AddScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      phone: "",
      address: "",
      website: "",
      errors: {}
    };
  }

  validateName = (v) => {
    if (!v.trim()) return "Name required";
    if (v.length < 2) return "At least 2 characters";
    return null;
  };

  validatePhone = (v) => {
    if (!v.trim()) return "Phone required";
    if (!/^\+?[0-9\s\-()]{7,}$/.test(v)) return "Invalid phone format";
    return null;
  };

  validateAddress = (v) => {
    if (!v.trim()) return "Address required";
    if (!/^[0-9]+\s+.*$/.test(v)) return "Include street number";
    return null;
  };

  validateWebsite = (v) => {
    if (!v.trim()) return "Website required";
    if (!/^https?:\/\/[^\s]+$/.test(v)) return "Must start http:// or https://";
    return null;
  };

  save = async () => {
    const errors = {
      name: this.validateName(this.state.name),
      phone: this.validatePhone(this.state.phone),
      address: this.validateAddress(this.state.address),
      website: this.validateWebsite(this.state.website)
    };

    this.setState({ errors });
    if (Object.values(errors).some(e => e)) return;

    const raw = await AsyncStorage.getItem("restaurants");
    const restaurants = raw ? JSON.parse(raw) : [];

    restaurants.push({
      key: Date.now().toString(),
      name: this.state.name.trim(),
      phone: this.state.phone.trim(),
      address: this.state.address.trim(),
      website: this.state.website.trim()
    });

    await AsyncStorage.setItem("restaurants", JSON.stringify(restaurants));
    this.props.navigation.goBack();
  };

  render() {
    const { errors } = this.state;
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Add Restaurant</Text>

        <CustomTextInput label="Name" stateHolder={this} stateFieldName="name" error={errors.name} />
        <CustomTextInput label="Phone" stateHolder={this} stateFieldName="phone" keyboardType="phone-pad" error={errors.phone} />
        <CustomTextInput label="Address" stateHolder={this} stateFieldName="address" error={errors.address} />
        <CustomTextInput label="Website" stateHolder={this} stateFieldName="website" keyboardType="url" autoCapitalize="none" error={errors.website} />

        <CustomButton text="Save" onPress={this.save} />
      </View>
    );
  }
}

// --------------------------------------------------------
export default function RestaurantsScreen() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="List" component={ListScreen} />
      <Stack.Screen name="Add" component={AddScreen} />
    </Stack.Navigator>
  );
}

// --------------------------------------------------------
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  header: { fontSize: 28, marginBottom: 20 },
  listItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 15,
    marginVertical: 5,
    borderBottomWidth: 1,
    borderColor: "#ccc"
  },
  itemName: { fontSize: 18, fontWeight: "bold" },
  info: { fontSize: 14, color: "#444" },
  deleteButton: {
    backgroundColor: "red",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    marginLeft: 8,
    alignSelf: "center"
  },
  deleteButtonText: { color: "white", fontSize: 14 }
});
