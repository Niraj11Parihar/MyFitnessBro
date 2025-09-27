import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions
} from 'react-native';

const ITEM_HEIGHT = 50;

export default function ScrollPicker({ data, unit, initialValue, onValueChange }) {
  const scrollY = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef(null);
  const selectedIndex = data.indexOf(initialValue);

  useEffect(() => {
    if (flatListRef.current && selectedIndex >= 0) {
      flatListRef.current.scrollToOffset({
        offset: selectedIndex * ITEM_HEIGHT,
        animated: true,
      });
    }
  }, [selectedIndex]);

  const handleScrollEnd = (event) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const index = Math.round(offsetY / ITEM_HEIGHT);
    const selectedValue = data[index];
    onValueChange(selectedValue);
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.highlight} />
      <Animated.FlatList
        ref={flatListRef}
        data={data}
        keyExtractor={(item) => item.toString()}
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_HEIGHT}
        decelerationRate="fast"
        onMomentumScrollEnd={handleScrollEnd}
        getItemLayout={(data, index) => ({
          length: ITEM_HEIGHT,
          offset: ITEM_HEIGHT * index,
          index,
        })}
        contentContainerStyle={{
          paddingVertical: ITEM_HEIGHT * 3,
        }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        renderItem={({ item, index }) => {
          const inputRange = [
            (index - 2) * ITEM_HEIGHT,
            (index - 1) * ITEM_HEIGHT,
            index * ITEM_HEIGHT,
            (index + 1) * ITEM_HEIGHT,
            (index + 2) * ITEM_HEIGHT,
          ];

          const scale = scrollY.interpolate({
            inputRange,
            outputRange: [0.6, 0.9, 1.1, 0.8, 0.6],
            extrapolate: 'clamp',
          });

          const opacity = scrollY.interpolate({
            inputRange,
            outputRange: [0.3, 0.9, 1.1, 0.8, 0.3],
            extrapolate: 'clamp',
          });

          const color = scrollY.interpolate({
            inputRange,
            outputRange: ['#666', '#aaa', '#fff', '#aaa', '#666'],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View style={[styles.itemContainer, { transform: [{ scale }], opacity }]}>
              <Animated.Text style={[styles.itemText, { color }]}>
                {item} {unit}
              </Animated.Text>
            </Animated.View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    height: ITEM_HEIGHT * 7,
    overflow: 'hidden',
  },
  highlight: {
    position: 'absolute',
    top: ITEM_HEIGHT * 3,
    height: ITEM_HEIGHT,
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#b49132',
    width: '100%',
    zIndex: 1,
  },
  itemContainer: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemText: {
    fontSize: 30,
    fontWeight: '600',
  },
});
