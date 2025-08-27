import {
  FlatList,
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  ToastAndroid,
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
import LinearGradient from 'react-native-linear-gradient';
import DetailsHeader from '../components/DetailsHeader';
import CustomIcon from '../components/CustomIcon';
import { EncryptStorage } from 'react-native-encrypted-storage';

const timeArray = [
  '10:00',
  '12:00',
  '14:00',
  '16:00',
  '18:00',
  '20:00',
  '22:00',
];

const generateDate = () => {
  const date = new Date();
  let weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  let WeekDays = [];
  for (let i = 0; i < 7; i++) {
    const tempDate = {
      date: new Date(date.getTime() + i * 24 * 60 * 60 * 1000).getDate(),
      day: weekday[new Date(date.getTime() + i * 24 * 60 * 60 * 1000).getDay()],
    };
    WeekDays.push(tempDate);
  }
  return WeekDays;
};

const generateSeats = () => {
  const seatPattern = [3, 5, 7, 9, 9, 7, 5, 3];
  let seatNo = 1;
  const rows = [];

  for (let i = 0; i < seatPattern.length; i++) {
    const row = [];
    const numCols = seatPattern[i];

    for (let j = 0; j < numCols; j++) {
      row.push({
        seatNo: seatNo++,
        taken: Boolean(Math.round(Math.random())),
        selected: false,
      });
    }
    rows.push(row);
  }

  return rows;
};

const SeatBookingScreen = ({ route, navigation }) => {
  const [DateArray, setDateArray] = useState(generateDate());
  const [selectedDate, setSelectedDate] = useState(DateArray[0]);
  const [selectedTime, setSelectedTime] = useState(timeArray[0]);
  const [twoDSeatArray, setTwoDSeatArray] = useState(generateSeats());
  const [selectedSeatArray, setSelectedSeatArray] = useState([]);
  const [price, setPrice] = useState(0);
  const { posterImage, bg_image } = route.params;

  const bookSeatHandler = async () => {
    console.log('seat', selectedSeatArray);
    console.log('time', timeArray[selectedTime]);
    console.log('date', DateArray[selectedDate]);
    if (
      selectedSeatArray.length > 0 &&
      timeArray[selectedTime] !== undefined &&
      DateArray[selectedDate] !== undefined
    ) {
      try {
        await EncryptStorage.setItem(
          'ticket',
          JSON.stringify({
            seatArray: selectedSeatArray,
            time: timeArray[selectedTime],
            date: DateArray[selectedDate],
            ticketImage: posterImage,
            price: price,
          }),
        );
      } catch (error) {
        console.log('someThing went wrong' + error);
      }
      navigation.navigate('BottomTapNavigation', {
        screen: 'Tickets',
        params: {
          seatArray: selectedSeatArray,
          time: timeArray[selectedTime],
          date: DateArray[selectedDate],
          ticketImage: posterImage,
          price: price,
        },
      });
    } else {
      ToastAndroid.showWithGravity(
        'Please select a seat and a time',
        ToastAndroid.SHORT,
        ToastAndroid.BOTTOM,
      );
    }
  };
  const selectedSeatArrayFunction = (index, subIndex, seatNo) => {
    if (!twoDSeatArray[index][subIndex].taken) {
      let array = [...selectedSeatArray];
      let temp = [...twoDSeatArray];
      temp[index][subIndex].selected = !temp[index][subIndex].selected;
      if (!array.includes(seatNo)) {
        array.push(seatNo);
        setSelectedSeatArray(array);
      } else {
        const tempIndex = array.indexOf(seatNo);
        if (tempIndex !== -1) {
          array.splice(tempIndex, 1);
          setSelectedSeatArray(array);
        }
      }
      setPrice(array.length * 5.0);
      setTwoDSeatArray(temp);
    }
  };
  return (
    <ScrollView
      style={styles.container}
      bounces={false}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar hidden={true} />
      <ImageBackground
        source={{ uri: bg_image }}
        resizeMode="cover"
        style={styles.ImageBackground}
      >
        <LinearGradient
          colors={[COLORS.BlackRGB10, COLORS.Black]}
          style={styles.LinearGradient}
        >
          <View>
            <DetailsHeader
              name={'close'}
              headerText={''}
              handleIconPress={() => navigation.goBack()}
            />
          </View>
        </LinearGradient>
      </ImageBackground>
      <Text style={styles.miniText}>Screen This Side</Text>
      <View style={styles.SeatContainer}>
        <View style={styles.ContainerGapOf20}>
          {twoDSeatArray.map((row, index) => {
            return (
              <View style={styles.seatRow} key={index}>
                {row.map((seat, subIndex) => {
                  return (
                    <TouchableOpacity
                      key={subIndex}
                      onPress={() => {
                        selectedSeatArrayFunction(index, subIndex, seat.seatNo);
                      }}
                    >
                      <CustomIcon
                        name="seat"
                        size={FONTSIZE.size_20}
                        color={seat.taken ? COLORS.WhiteRGBA32 : COLORS.White}
                        style={[seat.selected && { color: COLORS.Orange }]}
                      />
                    </TouchableOpacity>
                  );
                })}
              </View>
            );
          })}
        </View>
        <View style={styles.seatRadioContainer}>
          <View style={styles.seatRadio}>
            <CustomIcon
              name="radio"
              size={FONTSIZE.size_20}
              color={COLORS.White}
            />
            <Text style={styles.seatRadioText}>Available</Text>
          </View>
          <View style={styles.seatRadio}>
            <CustomIcon
              name="radio"
              size={FONTSIZE.size_20}
              color={COLORS.WhiteRGBA32}
            />
            <Text style={styles.seatRadioText}>Taken</Text>
          </View>
          <View style={styles.seatRadio}>
            <CustomIcon
              name="radio"
              size={FONTSIZE.size_20}
              color={COLORS.Orange}
            />
            <Text style={styles.seatRadioText}>Selected</Text>
          </View>
        </View>
        <FlatList
          data={DateArray}
          keyExtractor={item => item.day}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.FlatListContainer}
          renderItem={({ item, index }) => {
            return (
              <TouchableOpacity
                onPress={() => setSelectedDate(index)}
                style={[
                  styles.dateContainer,
                  index === selectedDate && styles.selectedDateContainer,
                ]}
              >
                <Text style={[styles.dateText, { fontSize: FONTSIZE.size_18 }]}>
                  {item.date}
                </Text>
                <Text
                  style={[
                    styles.dateText,

                    { fontSize: FONTSIZE.size_12, color: COLORS.WhiteRGBA75 },
                  ]}
                >
                  {item.day}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
        <FlatList
          data={timeArray}
          keyExtractor={item => item}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.FlatListContainer}
          renderItem={({ item, index }) => {
            return (
              <TouchableOpacity
                onPress={() => setSelectedTime(index)}
                style={[
                  styles.timeContainer,
                  index === selectedTime && styles.selectedTimeContainer,
                ]}
              >
                <Text style={[styles.dateText]}>{item}</Text>
              </TouchableOpacity>
            );
          }}
        />
        <View style={styles.priceContainer}>
          <View style={styles.priceRow}>
            <Text style={styles.priceText}>Price</Text>
            <Text style={styles.price}>$ {price.toFixed(2)}</Text>
          </View>
          <TouchableOpacity
            onPress={() => bookSeatHandler()}
            style={styles.bookButton}
          >
            <Text style={styles.bookButtonText}>Buy Tickets</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default SeatBookingScreen;

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flex: 1,
    backgroundColor: COLORS.Black,
  },
  ImageBackground: {
    width: '100%',
    aspectRatio: 3072 / 1727,
    resizeMode: 'cover',
  },
  LinearGradient: {
    width: '100%',
    height: '100%',
  },
  miniText: {
    fontSize: FONTSIZE.size_10,
    fontFamily: FONTFAMILY.poppins_regular,
    color: COLORS.WhiteRGBA75,
    textAlign: 'center',
  },
  SeatContainer: {
    //  marginHorizontal: SPACING.space_20,
    marginVertical: SPACING.space_20,
  },
  ContainerGapOf20: {
    gap: SPACING.space_10,
  },
  seatRow: {
    flexDirection: 'row',
    gap: SPACING.space_4,
    justifyContent: 'center',
  },
  seatRadioContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.space_36,
    marginVertical: SPACING.space_20,
  },
  seatRadio: {
    flexDirection: 'row',
    gap: SPACING.space_4,
    alignItems: 'center',
  },

  seatRadioText: {
    fontSize: FONTSIZE.size_10,
    fontFamily: FONTFAMILY.poppins_regular,
    color: COLORS.White,
    textAlign: 'center',
  },
  DaysContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.space_10,
    marginVertical: SPACING.space_20,
  },
  dateContainer: {
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA50,
    borderRadius: BORDERRADIUS.radius_25 * 2,
    paddingHorizontal: SPACING.space_10,
    paddingVertical: SPACING.space_10,
  },
  dateText: {
    fontSize: FONTSIZE.size_16,
    fontFamily: FONTFAMILY.poppins_regular,
    color: COLORS.White,
    textAlign: 'center',
  },
  selectedDateContainer: {
    backgroundColor: COLORS.Orange,
  },

  FlatListContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    marginVertical: SPACING.space_10,
    gap: SPACING.space_16,
    paddingHorizontal: SPACING.space_20,
  },
  timeContainer: {
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA50,
    borderRadius: BORDERRADIUS.radius_25 * 2,
    paddingHorizontal: SPACING.space_10,
    paddingVertical: SPACING.space_4,
  },
  selectedTimeContainer: {
    backgroundColor: COLORS.Orange,
  },
  priceContainer: {
    flexDirection: 'row',
    gap: SPACING.space_20,
    alignItems: 'center',
    paddingHorizontal: SPACING.space_20,
    marginVertical: SPACING.space_20,
  },
  bookButton: {
    width: '50%',
    backgroundColor: COLORS.Orange,
    borderRadius: BORDERRADIUS.radius_25,
    paddingHorizontal: SPACING.space_20,
    paddingVertical: SPACING.space_10,
  },
  bookButtonText: {
    fontSize: FONTSIZE.size_16,
    paddingHorizontal: SPACING.space_10,
    fontFamily: FONTFAMILY.poppins_semibold,
    color: COLORS.White,
    textAlign: 'center',
  },
  priceText: {
    fontSize: FONTSIZE.size_16,
    fontFamily: FONTFAMILY.poppins_light,
    color: COLORS.WhiteRGBA75,
    textAlign: 'center',
  },
  price: {
    fontSize: FONTSIZE.size_18,
    fontFamily: FONTFAMILY.poppins_semibold,
    color: COLORS.White,
    textAlign: 'center',
  },
  priceRow: {
    width: '40% ',
    // gap: SPACING.space_20,
    alignItems: 'center',
  },
});
