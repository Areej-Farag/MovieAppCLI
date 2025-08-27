import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../theme/theme';
import CustomIcon from './CustomIcon';
const InputHeader = ({ searchHandler }) => {
  const [search, setSearch] = useState('');
  return (
    <View style={styles.InputContainer}>
      <TextInput
        placeholder="Search Your Movie..."
        value={search}
        onChangeText={setSearch}
        placeholderTextColor={COLORS.WhiteRGBA50}
        style={styles.textInput}
      />
      <TouchableOpacity onPress={() => searchHandler(search)}>
        <CustomIcon
          name="search"
          size={FONTSIZE.size_20}
          color={COLORS.Orange}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  InputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.space_10,
    borderColor: COLORS.WhiteRGBA32,
    borderWidth: 1,
    borderRadius: BORDERRADIUS.radius_25,
    paddingHorizontal: SPACING.space_16,
    paddingVertical: SPACING.space_4,
  },
  textInput: {
    flex: 1,
    fontSize: FONTSIZE.size_14,
    color: COLORS.White,
    fontFamily: FONTFAMILY.poppins_regular,
  },
});

export default InputHeader;
