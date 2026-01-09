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
class PeopleListScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = { listData: [] };
  }

  componentDidMount() {
    this.props.navigation.addListener("focus", () => {
      this.loadPeople();
    });
  }

  loadPeople = async () => {
    const raw = await AsyncStorage.getItem("people");
    const people = raw ? JSON.parse(raw) : [];
    this.setState({ listData: people });
  };

  deletePerson = (key) => {
    Alert.alert("Delete", "Remove this person?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const updated = this.state.listData.filter(p => p.key !== key);
          await AsyncStorage.setItem("people", JSON.stringify(updated));
          this.loadPeople();
        }
      }
    ]);
  };

  renderItem = ({ item }) => (
    <View style={styles.listItem}>
      <Text style={styles.itemName}>{item.name}</Text>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => this.deletePerson(item.key)}
      >
        <Text style={styles.deleteButtonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>People</Text>

        <FlatList
          style={{ width: "94%" }}
          data={this.state.listData}
          keyExtractor={(item) => item.key.toString()}
          renderItem={this.renderItem}
        />

        <CustomButton
          text="Add Person"
          onPress={() => this.props.navigation.navigate("AddPerson")}
        />
      </View>
    );
  }
}

// --------------------------------------------------------
// ADD PERSON SCREEN (FULL VALIDATION)
// --------------------------------------------------------
class AddPersonScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      first: "",
      last: "",
      errors: {}
    };
  }

  validateName = (v) => {
    if (!v.trim()) return "Required";
    if (v.length < 2) return "At least 2 characters";
    if (!/^[a-zA-Z\s'-]*$/.test(v)) return "Invalid characters";
    return null;
  };

  save = async () => {
    const errors = {
      first: this.validateName(this.state.first),
      last: this.validateName(this.state.last)
    };

    this.setState({ errors });
    if (Object.values(errors).some(e => e)) return;

    const raw = await AsyncStorage.getItem("people");
    const people = raw ? JSON.parse(raw) : [];

    people.push({
      key: Date.now().toString(),
      name: `${this.state.first.trim()} ${this.state.last.trim()}`
    });

    await AsyncStorage.setItem("people", JSON.stringify(people));
    this.props.navigation.goBack();
  };

  render() {
    const { errors } = this.state;
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Add Person</Text>

        <CustomTextInput label="First Name" stateHolder={this} stateFieldName="first" error={errors.first} />
        <CustomTextInput label="Last Name" stateHolder={this} stateFieldName="last" error={errors.last} />

        <CustomButton text="Save" onPress={this.save} />
      </View>
    );
  }
}

// --------------------------------------------------------
export default function PeopleScreen() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PeopleList" component={PeopleListScreen} />
      <Stack.Screen name="AddPerson" component={AddPersonScreen} />
    </Stack.Navigator>
  );
}

// --------------------------------------------------------
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  header: { fontSize: 28, marginBottom: 20 },
  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    marginVertical: 5,
    borderBottomWidth: 1,
    borderColor: "#ccc"
  },
  itemName: { fontSize: 18 },
  deleteButton: {
    backgroundColor: "red",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5
  },
  deleteButtonText: { color: "white", fontSize: 14 }
});
