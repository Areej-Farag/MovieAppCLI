import {
  Image,
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { EncryptStorage } from 'react-native-encrypted-storage';
import { useRoute } from '@react-navigation/native';
import DetailsHeader from '../components/DetailsHeader';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import CustomIcon from '../components/CustomIcon';
const TicketsScreen = ({ navigation }) => {
  const route = useRoute();
  // const { seatArray, time, date, ticketImage, price } = route.params;
  const { time, date, ticketImage, price } = route.params;
  const [TicketData, setTicketData] = useState(route.params);
  console.log('route.name', route.params);

  useEffect(() => {
    (async () => {
      try {
        const ticket = await EncryptStorage.getItem('ticket'); 
        if (ticket) {
          setTicketData(JSON.parse(ticket));
        }
      } catch (error) {
        console.log('Error fetching ticket', error);
      }
    })();
  }, []); 

  if (TicketData == null || TicketData == undefined) {
    return (
      <View style={styles.container}>
        <StatusBar hidden={true} />
        <View style={styles.headerContainer}>
          <DetailsHeader headerText={'My Tickets'} name="arrow-left" />
        </View>
      </View>
    );
  }
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      bounces={false}
    >
      <StatusBar hidden={true} />
      <View style={styles.headerContainer}>
        <DetailsHeader headerText={'My Tickets'} name="arrow-left" />
      </View>
      <View style={styles.TicketContainer}>
        <ImageBackground
          source={{ uri: TicketData.ticketImage }}
          style={styles.ImageBackground}
          resizeMode="cover"
        >
          <LinearGradient
            colors={[COLORS.OrangeRGBA0, COLORS.Orange]}
            style={styles.LinearGradient}
          ></LinearGradient>
        </ImageBackground>
        <View style={styles.LineDashed}>
          <View style={[styles.DarkLeftCircle, styles.DarkCircle]} />
          <View style={[styles.DarkRightCircle, styles.DarkCircle]} />
        </View>
        <View style={styles.TicketFooter}>
          <View style={styles.TicketDateContainer}>
            <View style={styles.TicketDateSubContainer}>
              <Text style={styles.TicketDate}>{TicketData.date.date}</Text>
              <Text style={styles.TicketDay}>{TicketData.date.day}</Text>
            </View>
            <View style={styles.TicketDateSubContainer}>
              <CustomIcon
                name="clock"
                size={FONTSIZE.size_24}
                color={COLORS.White}
              />
              <Text style={styles.TicketDay}>{TicketData.time}</Text>
            </View>
          </View>
          <View style={styles.TicketSeatContainer}>
            <View style={styles.subTitleContainer}>
              <Text style={styles.subHeading}>Hall</Text>
              <Text style={styles.subTitle}>04</Text>
            </View>
            <View style={styles.subTitleContainer}>
              <Text style={styles.subHeading}>Row</Text>
              <Text style={styles.subTitle}>02</Text>
            </View>
            <View style={styles.subTitleContainer}>
              <Text style={styles.subHeading}>Seats</Text>
              <Text style={styles.subTitle}>
                {TicketData.seatArray.slice(0, 4).map((seat, index, arr) => {
                  return (
                    <Text key={index}>
                      {seat}
                      {index === arr.length - 1 ? '' : ', '}
                    </Text>
                  );
                })}
              </Text>
            </View>
          </View>
          <Image
            source={require('../assets/image/barcode.png')}
            style={styles.barcode}
          />
        </View>
      </View>
    </ScrollView>
  );
};

export default TicketsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.Black,
  },
  headerContainer: {
    marginHorizontal: SPACING.space_10,
    marginTop: SPACING.space_28,
  },
  TicketContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  ImageBackground: {
    alignSelf: 'center',
    width: 300,
    aspectRatio: 270 / 400,

    borderTopLeftRadius: BORDERRADIUS.radius_25,
    borderTopRightRadius: BORDERRADIUS.radius_25,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  LinearGradient: {
    width: '100%',
    height: '70%',
  },
  DarkCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: COLORS.Black,
    position: 'absolute',
    zIndex: 100,
  },
  DarkLeftCircle: {
    bottom: -30,
    left: -40,
  },
  DarkRightCircle: {
    bottom: -30,
    right: -40,
  },
  LineDashed: {
    width: 300,
    alignSelf: 'center',
    borderTopWidth: 2,
    borderTopColor: COLORS.Black,
    backgroundColor: COLORS.Orange,
    borderStyle: 'dashed',
  },
  TicketFooter: {
    backgroundColor: COLORS.Orange,
    width: 300,
    alignSelf: 'center',
    borderBottomLeftRadius: BORDERRADIUS.radius_25,
    borderBottomRightRadius: BORDERRADIUS.radius_25,
    paddingBottom: SPACING.space_10,
  },
  TicketDateContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.space_20 * 4,
  },
  TicketDateSubContainer: {
    gap: SPACING.space_2,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: SPACING.space_10,
  },
  TicketDate: {
    fontSize: FONTSIZE.size_18,
    fontFamily: FONTFAMILY.poppins_semibold,
    color: COLORS.White,
  },
  TicketDay: {
    fontSize: FONTSIZE.size_12,
    fontFamily: FONTFAMILY.poppins_regular,
    color: COLORS.White,
  },
  TicketSeatContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.space_20 * 3,
    marginBottom: SPACING.space_20,
  },
  subTitleContainer: {
    gap: SPACING.space_2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  subHeading: {
    fontSize: FONTSIZE.size_14,
    fontFamily: FONTFAMILY.poppins_regular,
    color: COLORS.White,
  },
  subTitle: {
    fontSize: FONTSIZE.size_12,
    fontFamily: FONTFAMILY.poppins_semibold,
    color: COLORS.White,
  },
  barcode: {
    paddingVertical: SPACING.space_20,
    alignSelf: 'center',
  },
});
