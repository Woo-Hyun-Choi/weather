import React, { Component } from "react";
import { StyleSheet, Text, View, StatusBar } from "react-native";
import * as Location from "expo-location";
import Weather from "./Weather";

const API_KEY = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY;

export default class App extends Component {
  state = {
    isLoaded: false,
    error: null,
    temperature:null,
    name:null
  };
  async componentDidMount() {
    try {
      const { granted } = await Location.requestForegroundPermissionsAsync();
      if (!granted) throw new Error("Location permission denied");
      const { coords } = await Location.getCurrentPositionAsync();
      await this._getWeather(coords.latitude, coords.longitude);
    } catch (error) {
      console.log(error);
      this.setState({ error: error.message });
    }
  }

  _getWeather = async (lat, long) => {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&APPID=${API_KEY}`
    );
    const json = await response.json();
    if (!response.ok) throw new Error(json.message);
    this.setState({
      temperature: json.main.temp,
      name: json.weather[0].main,
      isLoaded: true
    });
  };

  render() {
    const { isLoaded, error, temperature, name } = this.state;
    return (
      <View style={styles.container}>
        <StatusBar hidden={true} />
        {isLoaded ? (
          <Weather weatherName={name} temp ={Math.floor(temperature - 273.15)}/>
        ) : (
          <View style={styles.loading}>
            <Text style={styles.loadingText}>Getting the fucking weather</Text>
            <Text style={styles.loadingText}>Fucckyouuuuuu</Text>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
          </View>
        )}
      </View>
    );
  }
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff"
  },
  errorText: {
    color: "red",
    backgroundColor: "transparent"
  },
  loading: {
    flex: 1,
    backgroundColor: "#FDF6AA",
    justifyContent: "flex-end",
    paddingLeft: 25
  },
  loadingText: {
    fontSize: 38,
    marginBottom: 24
  }
});
