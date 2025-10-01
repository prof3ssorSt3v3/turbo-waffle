import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import DatePicker, { getToday, getFormatedDate } from 'react-native-modern-datepicker';
import { useState } from 'react';

export default function App() {
  const today = getToday();
  const halloween = getFormatedDate(new Date(2025, 9, 31), 'YYYY/MM/DD');
  console.log(today, halloween); //2025/10/1 2025/10/31

  const [selectedDate, setSelectedDate] = useState(halloween);
  // onSelectedChange: PropTypes.func,
  // onMonthYearChange: PropTypes.func,
  // onTimeChange: PropTypes.func,
  // onDateChange: PropTypes.func,

  return (
    <View style={styles.container}>
      <Text>Go ahead, pick a date</Text>
      <DatePicker
        mode="calendar"
        isGregorian={true}
        selected={selectedDate}
        current={selectedDate}
        onSelectedChange={(dt) => {
          console.log('selectedchange', dt);
          setSelectedDate(dt);
        }}
        onDateChange={() => {}}
        options={{
          backgroundColor: 'hsl(220, 20%, 20%)',
          textHeaderColor: 'hsl(220, 20%, 80%)',
          textDefaultColor: 'hsl(220, 20%, 80%)',
          selectedTextColor: 'hsl(220, 80%, 0%)',
          mainColor: 'hsl(220, 80%, 60%)', //arrows and selected background
          textSecondaryColor: 'hsl(220, 20%, 60%)', //dow
          borderColor: 'hsl(220, 20%, 80%)',
        }}
        style={{
          //additional style like padding
          margin: 20,
        }}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
