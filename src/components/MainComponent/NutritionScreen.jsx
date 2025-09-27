import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import recipesData from '../../Data/nutrition_details.json';
import ScreenWrapper from '../../util/ScreenWrapper';
import { NutritionStyle } from '../../styles/globalStyle';

export const NutritionScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('breakfast');
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const categories = [
    { key: 'breakfast', label: 'Breakfast' },
    { key: 'lunch', label: 'Lunch' },
    { key: 'dinner', label: 'Dinner' },
    { key: 'snacks', label: 'Snacks' },
  ];

  const openRecipeDetails = recipe => {
    setSelectedRecipe(recipe);
    setModalVisible(true);
  };

  const closeRecipeDetails = () => {
    setModalVisible(false);
    setSelectedRecipe(null);
  };

  const renderRecipeItem = ({ item }) => (
    <TouchableOpacity
      style={NutritionStyle.recipeCard}
      onPress={() => openRecipeDetails(item)}
    >
      <View style={NutritionStyle.recipeImageContainer}>
        <Image
          source={{ uri: item.image }}
          style={NutritionStyle.recipeImage}
          resizeMode="cover"
        />
        <View style={NutritionStyle.recipeOverlay} />
      </View>
      <View style={NutritionStyle.recipeInfo}>
        <Text style={NutritionStyle.recipeName}>{item.name}</Text>
        <View style={NutritionStyle.recipeMeta}>
          <Text style={NutritionStyle.recipeMetaText}>{item.calories} cal</Text>
          <Text style={NutritionStyle.recipeMetaText}>•</Text>
          <Text style={NutritionStyle.recipeMetaText}>{item.prepTime}</Text>
        </View>
        <View style={NutritionStyle.macroContainer}>
          <View style={NutritionStyle.macroItem}>
            <Text style={NutritionStyle.macroValue}>{item.protein}g</Text>
            <Text style={NutritionStyle.macroLabel}>Protein</Text>
          </View>
          <View style={NutritionStyle.macroItem}>
            <Text style={NutritionStyle.macroValue}>{item.carbs}g</Text>
            <Text style={NutritionStyle.macroLabel}>Carbs</Text>
          </View>
          <View style={NutritionStyle.macroItem}>
            <Text style={NutritionStyle.macroValue}>{item.fat}g</Text>
            <Text style={NutritionStyle.macroLabel}>Fat</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScreenWrapper>
      <View style={NutritionStyle.container}>
        <View style={NutritionStyle.header}>
          <Text style={NutritionStyle.headerTitle}>Meal Planner</Text>
          <Text style={NutritionStyle.headerSubtitle}>
            Choose your meals for the day
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={NutritionStyle.categoryScroll}
        >
          {categories.map(category => (
            <TouchableOpacity
              key={category.key}
              style={[
                NutritionStyle.categoryButton,
                selectedCategory === category.key &&
                  NutritionStyle.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(category.key)}
            >
              <Text
                style={[
                  NutritionStyle.categoryButtonText,
                  selectedCategory === category.key &&
                    NutritionStyle.categoryButtonTextActive,
                ]}
              >
                {category.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <FlatList
          data={recipesData[selectedCategory]}
          renderItem={renderRecipeItem}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={NutritionStyle.recipeList}
          showsVerticalScrollIndicator={false}
        />

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={closeRecipeDetails}
        >
          <TouchableWithoutFeedback onPress={closeRecipeDetails}>
            <View style={NutritionStyle.modalOverlay}>
              <TouchableWithoutFeedback>
                <View style={NutritionStyle.modalContent}>
                  {selectedRecipe && (
                    <>
                      <View style={NutritionStyle.modalHeader}>
                        <Text style={NutritionStyle.modalTitle}>
                          {selectedRecipe.name}
                        </Text>
                        <TouchableOpacity onPress={closeRecipeDetails}>
                          <Text style={NutritionStyle.closeButton}>✕</Text>
                        </TouchableOpacity>
                      </View>

                      <Image
                        source={{ uri: selectedRecipe.image }}
                        style={NutritionStyle.modalImage}
                        resizeMode="cover"
                      />

                      <View style={NutritionStyle.modalDetails}>
                        <View style={NutritionStyle.modalMacros}>
                          <View style={NutritionStyle.modalMacroItem}>
                            <Text style={NutritionStyle.modalMacroValue}>
                              {selectedRecipe.calories}
                            </Text>
                            <Text style={NutritionStyle.modalMacroLabel}>Calories</Text>
                          </View>
                          <View style={NutritionStyle.modalMacroItem}>
                            <Text style={NutritionStyle.modalMacroValue}>
                              {selectedRecipe.protein}g
                            </Text>
                            <Text style={NutritionStyle.modalMacroLabel}>Protein</Text>
                          </View>
                          <View style={NutritionStyle.modalMacroItem}>
                            <Text style={NutritionStyle.modalMacroValue}>
                              {selectedRecipe.prepTime}
                            </Text>
                            <Text style={NutritionStyle.modalMacroLabel}>
                              Prep Time
                            </Text>
                          </View>
                        </View>

                        <View style={NutritionStyle.ingredientsSection}>
                          <Text style={NutritionStyle.sectionTitle}>Ingredients</Text>
                          {selectedRecipe.recipe.map(
                            (recipe, index) => (
                              <View key={index} style={NutritionStyle.ingredientItem}>
                                <Text style={NutritionStyle.ingredientBullet}>•</Text>
                                <Text style={NutritionStyle.ingredientText}>
                                  {recipe}
                                </Text>
                              </View>
                            ),
                          )}
                        </View>
                      </View>
                    </>
                  )}
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      </View>
    </ScreenWrapper>
  );
};


