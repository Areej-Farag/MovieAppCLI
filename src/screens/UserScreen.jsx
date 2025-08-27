import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../theme/theme';
import DetailsHeader from '../components/DetailsHeader';
import CustomIcon from '../components/CustomIcon';

const UserScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <DetailsHeader headerText={'My Profile '} name="arrow-left" />
      </View>
      <View style={styles.ProfileImagrContainer}>
        <Image
          source={require('../assets/image/avatar.png')}
          style={styles.ProfileImage}
        />
        <Text style={styles.ProfileName}>Joe Doe</Text>
      </View>
      <View style={styles.DividerContainer}>
        <View style={styles.Divider}>
          <View style={styles.Divider}>
            <CustomIcon
              name="user"
              size={FONTSIZE.size_24}
              color={COLORS.White}
            />
            <Text style={styles.DividerText}>Account</Text>
          </View>
          <CustomIcon
            name="arrow-right"
            size={FONTSIZE.size_24}
            color={COLORS.White}
          />
        </View>

        <View style={styles.Divider}>
          <View style={styles.Divider}>
            <CustomIcon
              name="dollar"
              size={FONTSIZE.size_24}
              color={COLORS.White}
            />
            <Text style={styles.DividerText}>Offers & Coupons</Text>
          </View>
          <CustomIcon
            name="arrow-right"
            size={FONTSIZE.size_24}
            color={COLORS.White}
          />
        </View>

        <View style={styles.Divider}>
          <View style={styles.Divider}>
            <CustomIcon
              name="setting"
              size={FONTSIZE.size_24}
              color={COLORS.White}
            />
            <Text style={styles.DividerText}>Settings</Text>
          </View>
          <CustomIcon
            name="arrow-right"
            size={FONTSIZE.size_24}
            color={COLORS.White}
          />
        </View>

        <View style={styles.Divider}>
          <View style={styles.Divider}>
            <CustomIcon
              name="info"
              size={FONTSIZE.size_24}
              color={COLORS.White}
            />
            <Text style={styles.DividerText}> About </Text>
          </View>
          <CustomIcon
            name="arrow-right"
            size={FONTSIZE.size_24}
            color={COLORS.White}
          />
        </View>
      </View>
    </View>
  );
};

export default UserScreen;

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    
    flex: 1,
    flexDirection: 'column',
    backgroundColor: COLORS.Black,
  },
  headerContainer: {
    marginHorizontal: SPACING.space_20,
    marginTop: SPACING.space_28,
  },
  ProfileName: {
    fontSize: FONTSIZE.size_20,
    fontFamily: FONTFAMILY.poppins_regular,
    color: COLORS.White,
  },
  ProfileImagrContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: SPACING.space_20,
    gap: SPACING.space_10,
  },
  ProfileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  DividerContainer: {
    marginHorizontal: SPACING.space_20,
  },
  Divider: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.space_20,
    marginVertical: SPACING.space_15,
  },
  DividerText: {
    fontSize: FONTSIZE.size_16,
    fontFamily: FONTFAMILY.poppins_regular,
    color: COLORS.White,
  },
});
