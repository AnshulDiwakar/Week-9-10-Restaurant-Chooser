import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import CustomButton from "../components/CustomButton";

export default class DecisionScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      restaurants: [],
      people: [],
      chosenPeople: [],
      vetoed: [],
      picked: null
    };
  }

  componentDidMount() {
    this.props.navigation.addListener("focus", () => {
      this.loadData();
    });
  }

  loadData = async () => {
    const rawRestaurants = await AsyncStorage.getItem("restaurants");
    const restaurants = rawRestaurants ? JSON.parse(rawRestaurants) : [];

    const rawPeople = await AsyncStorage.getItem("people");
    const people = rawPeople ? JSON.parse(rawPeople) : [];

    const rawVetoed = await AsyncStorage.getItem("vetoed");
    const vetoed = rawVetoed ? JSON.parse(rawVetoed) : [];

    this.setState({
      restaurants,
      people,
      vetoed,
      chosenPeople: [],
      picked: null
    });
  };

  togglePerson = (item) => {
    const key = item.key.toString();
    const { chosenPeople } = this.state;

    let updated;
    if (chosenPeople.includes(key)) {
      updated = chosenPeople.filter(p => p !== key);
    } else {
      updated = [...chosenPeople, key];
    }

    this.setState({ chosenPeople: updated });
  };

  toggleVeto = async (item) => {
    const key = item.key.toString();
    const { vetoed } = this.state;

    let updated;
    if (vetoed.includes(key)) {
      updated = vetoed.filter(v => v !== key);
    } else {
      updated = [...vetoed, key];
    }

    await AsyncStorage.setItem("vetoed", JSON.stringify(updated));
    this.setState({ vetoed: updated });
  };

  pickRandom = () => {
    const { restaurants, vetoed, chosenPeople } = this.state;

    if (chosenPeople.length === 0) {
      this.setState({ picked: "Nobody is going!" });
      return;
    }

    // Filter out vetoed restaurants
    const allowed = restaurants.filter(r => !vetoed.includes(r.key.toString()));

    if (allowed.length === 0) {
      this.setState({ picked: "Everyone vetoed everything!" });
      return;
    }

    const index = Math.floor(Math.random() * allowed.length);
    this.setState({ picked: allowed[index].name });
  };

  render() {
    const { restaurants, people, chosenPeople, vetoed, picked } = this.state;

    return (
      <View style={styles.container}>
        <Text style={styles.header}>Decision Time</Text>

        <Text style={styles.section}>Who’s Going?</Text>
        <FlatList
          style={styles.list}
          data={people}
          keyExtractor={(item) => item.key.toString()}
          renderItem={({ item }) => {
            const key = item.key.toString();
            const selected = chosenPeople.includes(key);
            return (
              <TouchableOpacity
                style={[
                  styles.listItem,
                  selected ? styles.selected : {}
                ]}
                onPress={() => this.togglePerson(item)}
              >
                <Text style={styles.itemName}>
                  {item.name} {selected ? "(GOING)" : ""}
                </Text>
              </TouchableOpacity>
            );
          }}
        />

        <Text style={styles.section}>Restaurants (Tap to veto)</Text>
        <FlatList
          style={styles.list}
          data={restaurants}
          keyExtractor={(item) => item.key.toString()}
          renderItem={({ item }) => {
            const key = item.key.toString();
            const isVetoed = vetoed.includes(key);
            return (
              <TouchableOpacity
                style={[
                  styles.listItem,
                  isVetoed ? styles.vetoed : {}
                ]}
                onPress={() => this.toggleVeto(item)}
              >
                <Text style={styles.itemName}>
                  {item.name} {isVetoed ? "(VETOED)" : ""}
                </Text>
              </TouchableOpacity>
            );
          }}
        />

        <CustomButton text="Pick Random Restaurant" onPress={this.pickRandom} />

        {picked && (
          <Text style={styles.result}>
            Choice: {picked}
          </Text>
        )}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 40, alignItems: "center" },
  header: { fontSize: 28, marginBottom: 20 },
  section: { fontSize: 22, marginTop: 10, marginBottom: 5 },
  list: { width: "94%", maxHeight: 200, marginBottom: 10 },
  listItem: {
    padding: 10,
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
    width: "100%"
  },
  selected: { backgroundColor: "#e6ffe6" },
  vetoed: { backgroundColor: "#ffe6e6" },
  itemName: { fontSize: 18 },
  result: { fontSize: 24, marginTop: 20, color: "green" }
});
