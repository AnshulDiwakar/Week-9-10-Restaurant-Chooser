import React, { Component } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import PropTypes from "prop-types";

class CustomTextInput extends Component {
  render() {
    const {
      label,
      labelStyle,
      maxLength,
      textInputStyle,
      stateHolder,
      stateFieldName,
      onChangeText, // New prop
      error, // New prop
      ...props // Additional props
    } = this.props;

    return (
      <View style={{ marginBottom: 10 }}>
        <Text style={[styles.fieldLabel, labelStyle]}>{label}</Text>
        <TextInput
          maxLength={maxLength}
          onChangeText={(inText) => {
            // Update state field
            stateHolder.setState(() => {
              const obj = {};
              obj[stateFieldName] = inText;
              return obj;
            });
            // Run custom change callback
            if (onChangeText) {
              onChangeText(inText);
            }
          }}
          style={[
            styles.textInput,
            textInputStyle,
            error ? { borderColor: 'red', borderWidth: 1 } : {}
          ]}
          {...props}
        />
        {error && (
          <Text style={styles.errorText}>{error}</Text>
        )}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  fieldLabel: {
    fontSize: 16,
    marginLeft: 10,
    marginBottom: 4
  },
  textInput: {
    padding: 8,
    marginHorizontal: 10,
    borderWidth: 1,
    borderRadius: 5,
    borderColor: '#aaa'
  },
  errorText: {
    color: 'red',
    marginLeft: 10,
    fontSize: 12
  }
});

CustomTextInput.propTypes = {
  label: PropTypes.string.isRequired,
  labelStyle: PropTypes.object,
  maxLength: PropTypes.number,
  textInputStyle: PropTypes.object,
  stateHolder: PropTypes.object.isRequired,
  stateFieldName: PropTypes.string.isRequired,
  onChangeText: PropTypes.func,
  error: PropTypes.string
};

export default CustomTextInput;
