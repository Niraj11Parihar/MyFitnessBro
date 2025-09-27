import { Dimensions, StyleSheet } from 'react-native';
import colors from './color';

export const ITEM_HEIGHT = 60;
export const DIAL_SIZE = 60;
const { width, height } = Dimensions.get('window');

export const CommonStyles = StyleSheet.create({
  // Layout
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centeredContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  paddedContainer: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 20,
  },

  // Typography
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.MajorText,
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: colors.MinorText,
    textAlign: 'center',
    marginBottom: 30,
  },
  majorText: {
    color: colors.MajorText,
  },
  minorText: {
    color: colors.MinorText,
  },
  highlightText: {
    color: colors.secondary,
  },
  errorText: {
    color: colors.primary,
    fontSize: 12,
    marginBottom: 10,
  },

  // Buttons
  primaryButton: {
    backgroundColor: colors.secondary,
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontWeight: 'bold',
    color: colors.buttonText,
    fontSize: 16,
  },
  secondaryButton: {
    backgroundColor: colors.cardBG,
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButton: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: colors.cardBG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleButton: {
    padding: 16,
    borderRadius: 50,
    backgroundColor: colors.cardBG,
  },

  // Form Elements
  input: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    color: colors.MajorText,
    marginBottom: 20,
    paddingVertical: 10,
    fontSize: 16,
  },
  card: {
    backgroundColor: colors.cardBG,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
});

// Auth Styles
export const AuthStyle = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 20,
  },
  centeredFormView: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 40,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingTop: 60,
  },
  topText: {
    ...CommonStyles.highlightText,
    fontWeight: 'bold',
    fontSize: 16,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  welcomeText: {
    ...CommonStyles.title,
    marginTop: 60,
    marginBottom: 20,
  },
  button: {
    ...CommonStyles.primaryButton,
    width: '60%',
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  buttonText: {
    ...CommonStyles.primaryButtonText,
  },
  forgot: {
    ...CommonStyles.highlightText,
    textAlign: 'right',
    marginBottom: 20,
    fontSize: 15,
  },
  error: {
    ...CommonStyles.errorText,
  },
  iconContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },
  linkText: {
    textAlign: 'center',
    ...CommonStyles.minorText,
    fontSize: 13,
  },
  headerContainer: {
    marginBottom: 20,
    alignItems: 'center',
  },
  heading: {
    ...CommonStyles.title,
    fontSize: 24,
    marginBottom: 10,
  },
  subheading: {
    ...CommonStyles.subtitle,
    fontSize: 14,
  },
  container: {
    ...CommonStyles.centeredContainer,
    padding: 20,
  },
  formWrapper: {
    paddingBottom: 30,
    paddingTop: 10,
  },
  formContainer: {
    backgroundColor: colors.cardBG,
    borderRadius: 20,
    padding: 20,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  input: {
    ...CommonStyles.input,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    color: colors.MajorText,
    borderBottomWidth: 0,
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 10,
  },
  iconCircle: {
    backgroundColor: colors.cardBG,
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

// Intro Styles
export const IntroStyles = StyleSheet.create({
  container: {
    ...CommonStyles.container,
  },
  slide: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingBottom: 60,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    resizeMode: 'cover',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  textBox: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    width: '100%',
    alignItems: 'center',
  },
  heading: {
    ...CommonStyles.title,
    fontSize: 22,
    marginBottom: 15,
  },
  button: {
    ...CommonStyles.primaryButton,
    paddingHorizontal: 30,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    ...CommonStyles.primaryButtonText,
    marginRight: 8,
  },
  dotStyle: {
    backgroundColor: colors.MinorText,
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 5,
  },
  activeDotStyle: {
    backgroundColor: colors.secondary,
    width: 20,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 5,
  },
  contentWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 60,
    paddingHorizontal: 20,
  },
  dotsContainer: {
    flexDirection: 'row',
    marginVertical: 15,
  },
});

// Gender Select Styles
export const GenderSelectStyles = StyleSheet.create({
  container: {
    ...CommonStyles.centeredContainer,
  },
  header: {
    position: 'absolute',
    top: 80,
    paddingHorizontal: 10,
  },
  title: {
    ...CommonStyles.title,
    fontSize: 20,
    marginBottom: 8,
  },
  subtitle: {
    ...CommonStyles.subtitle,
    fontSize: 13,
    marginBottom: 40,
  },
  genderOptions: {
    alignItems: 'center',
    gap: 25,
  },
  genderButton: {
    borderRadius: 100,
    width: 140,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.accent,
  },
  genderText: {
    fontWeight: 'bold',
    marginTop: 6,
    ...CommonStyles.majorText,
  },
  nextButton: {
    ...CommonStyles.primaryButton,
    width: 130,
    flexDirection: 'row',
    marginTop: 40,
  },
  nextButtonText: {
    ...CommonStyles.primaryButtonText,
    marginRight: 8,
  },
});

// Physical Data Styles
export const PhysicalData = StyleSheet.create({
  container: {
    ...CommonStyles.centeredContainer,
  },
  header: {
    ...GenderSelectStyles.header,
  },
  title: {
    ...CommonStyles.title,
    fontSize: 22,
    marginBottom: 5,
  },
  subtitle: {
    ...CommonStyles.subtitle,
    fontSize: 12,
    marginBottom: 30,
  },
  pickerItem: {
    fontSize: 26,
    ...CommonStyles.majorText,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 40,
    width: '100%',
  },
  backButton: {
    ...CommonStyles.circleButton,
  },
  nextButton: {
    ...CommonStyles.primaryButton,
    flexDirection: 'row',
    paddingVertical: 14,
    paddingHorizontal: 24,
  },
  nextText: {
    ...CommonStyles.primaryButtonText,
    marginRight: 6,
  },
});

// Age Style
export const AgeStyle = StyleSheet.create({
  container: {
    ...CommonStyles.centeredContainer,
  },
  title: {
    ...CommonStyles.title,
    fontSize: 24,
    marginBottom: 20,
    fontWeight: '600',
  },
  dialContainer: {
    height: DIAL_SIZE + 50,
    width: DIAL_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  dial: {
    position: 'absolute',
    backgroundColor: colors.background,
    borderWidth: 2,
    borderColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberContainer: {
    position: 'absolute',
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberText: {
    fontSize: 24,
    fontWeight: 'bold',
    ...CommonStyles.minorText,
  },
  centerDisplay: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.secondary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.secondary,
  },
  selectedAge: {
    fontSize: 36,
    fontWeight: 'bold',
    ...CommonStyles.majorText,
  },
});

// Goal Style
export const GoalStyle = StyleSheet.create({
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: 'bold',
    ...CommonStyles.majorText,
    marginBottom: 16,
  },
  header:{
    ...GenderSelectStyles.header
  },

  // Goal Cards
  goalGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  goalCard: {
    width: '48%',
    backgroundColor: colors.cardBG,
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  goalCardSelected: {
    backgroundColor: colors.secondary,
  },
  goalCardTitle: {
    fontSize: 16,
    fontWeight: '700',
    ...CommonStyles.majorText,
  },
  goalCardTitleSelected: {
    color: colors.background,
  },
  goalCardSubtitle: {
    fontSize: 12,
    ...CommonStyles.minorText,
  },
  goalCardSubtitleSelected: {
    color: colors.background,
  },

  // Stepper (Weight & Period)
  stepperBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.cardBG,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 12,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  stepperButtonText: {
    fontSize: 28,
    fontWeight: '700',
    ...CommonStyles.highlightText,
  },
  stepperValueDisplay: {
    backgroundColor: colors.cardBG,
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  stepperValue: {
    fontSize: 40,
    fontWeight: '800',
    ...CommonStyles.highlightText,
    textAlign: 'center',
  },
  stepperUnit: {
    fontSize: 18,
    fontWeight: '600',
    ...CommonStyles.minorText,
    marginLeft: 4,
  },
});

// Home Style
export const HomeStyle = StyleSheet.create({
  pageContainer: {
    ...CommonStyles.paddedContainer,
  },
  header: {
    ...CommonStyles.header,
  },
  greeting: {
    fontWeight: 'bold',
    fontSize: 24,
    ...CommonStyles.majorText,
  },
  motivation: {
    fontSize: 14,
    ...CommonStyles.minorText,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  trackerSection: {
    ...CommonStyles.card,
    borderRadius: 20,
    padding: 24,
    marginVertical: 24,
    alignItems: 'center',
  },
  caloriesConsumed: {
    fontSize: 24,
    fontWeight: 'bold',
    ...CommonStyles.highlightText,
    marginBottom: 12,
  },
  macrosContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 12,
  },
  macroItem: {
    alignItems: 'center',
  },
  macroLabel: {
    fontSize: 12,
    ...CommonStyles.minorText,
    textTransform: 'uppercase',
  },
  macroValue: {
    fontSize: 18,
    fontWeight: 'bold',
    ...CommonStyles.majorText,
    marginTop: 4,
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 20,
    marginBottom: 16,
    ...CommonStyles.majorText,
  },
  addMealSection: {
    marginBottom: 24,
  },
  inputContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  mealInput: {
    flex: 1,
    backgroundColor: colors.cardBG,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    ...CommonStyles.majorText,
    fontSize: 16,
  },
  addButton: {
    ...CommonStyles.primaryButton,
    borderRadius: 12,
    paddingHorizontal: 24,
  },
  trainingCard: {
    ...CommonStyles.card,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    height: 200,
    justifyContent: 'space-between',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 10,
  },
  trainingTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    ...CommonStyles.majorText,
  },
  trainingSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    ...CommonStyles.minorText,
    marginVertical: 8,
  },
  startButton: {
    ...CommonStyles.primaryButton,
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
});

// Home screen
export const HomeScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  backgroundGradient: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 30,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 16,
    color: colors.MinorText,
    fontWeight: '500',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.MajorText,
    textAlign: 'center',
    lineHeight: 38,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: colors.MinorText,
    textAlign: 'center',
    marginTop: 8,
    fontWeight: '400',
    lineHeight: 22,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${colors.secondary}20`,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 16,
    borderWidth: 1,
    borderColor: `${colors.secondary}40`,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.secondary,
    marginRight: 8,
  },
  statusText: {
    color: colors.secondary,
    fontSize: 14,
    fontWeight: '600',
  },
  profileCard: {
    marginHorizontal: 24,
    marginBottom: 24,
    backgroundColor: colors.cardBG,
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  profileTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.MajorText,
    marginBottom: 20,
    textAlign: 'center',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  metricCard: {
    backgroundColor: colors.inputBackground,
    borderRadius: 12,
    padding: 12,
    width: (width - 150) / 2,
    minHeight: 70,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 0,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.MajorText,
    marginBottom: 2,
  },
  metricLabel: {
    fontSize: 11,
    color: colors.MinorText,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  goalCard: {
    backgroundColor: `${colors.primary}20`,
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: `${colors.primary}40`,
  },
  goalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 8,
    textAlign: 'center',
  },
  goalDescription: {
    fontSize: 16,
    color: colors.MajorText,
    textAlign: 'center',
    fontWeight: '600',
  },
  planContainer: {
    marginHorizontal: 24,
    marginBottom: 30,
  },
  loadingCard: {
    backgroundColor: colors.cardBG,
    borderRadius: 20,
    padding: 40,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  loadingTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.MajorText,
    marginTop: 20,
    marginBottom: 8,
  },
  loadingSubtitle: {
    fontSize: 16,
    color: colors.MinorText,
    textAlign: 'center',
    lineHeight: 22,
  },
  planCard: {
    backgroundColor: colors.cardBG,
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  planHeader: {
    backgroundColor: `${colors.accent}20`,
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  planHeaderTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.accent,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  planContent: {
    padding: 24,
  },
  daySection: {
    marginBottom: 24,
    backgroundColor: colors.inputBackground,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  dayTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.MajorText,
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: `${colors.accent}50`,
  },
  exerciseItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  exerciseBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.accent,
    marginTop: 8,
    marginRight: 12,
  },
  exerciseText: {
    fontSize: 16,
    color: colors.MinorText,
    lineHeight: 24,
    flex: 1,
    fontWeight: '500',
  },
  mealSection: {
    marginBottom: 16,
    backgroundColor: colors.inputBackground,
    borderRadius: 12,
    padding: 16,
  },
  mealTypeLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  mealText: {
    fontSize: 16,
    color: colors.MinorText,
    fontWeight: '500',
    lineHeight: 22,
  },
  encouragementCard: {
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    borderRadius: 20,
    padding: 24,
    marginHorizontal: 24,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.2)',
    alignItems: 'center',
  },
  encouragementIcon: {
    fontSize: 32,
    marginBottom: 16,
  },
  encouragementTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#22C55E',
    marginBottom: 12,
    textAlign: 'center',
  },
  encouragementText: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '500',
  },
  actionButton: {
    backgroundColor: `${colors.accent}30`,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 32,
    marginTop: 20,
    borderWidth: 1,
    borderColor: `${colors.accent}60`,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.accent,
    textAlign: 'center',
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.inputBackground,
    borderRadius: 2,
    marginTop: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.secondary,
    borderRadius: 2,
  },
  errorCard: {
    backgroundColor: `${colors.error}20`,
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: `${colors.error}40`,
    alignItems: 'center',
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.error,
    marginBottom: 12,
  },
  errorText: {
    fontSize: 16,
    color: colors.MinorText,
    textAlign: 'center',
    lineHeight: 22,
  },
});

// Profile Styles
export const ProfileStyles = StyleSheet.create({
  pageContainer: {
    ...CommonStyles.paddedContainer,
    flexGrow: 1,
  },
  header: {
    ...CommonStyles.header,
  },
  pageTitle: {
    fontWeight: 'bold',
    fontSize: 20,
    ...CommonStyles.majorText,
  },
  backButton: {
    width: 50,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  profileContent: {
    alignItems: 'center',
    marginTop: 24,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 32,
  },
  profilePageImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: colors.secondary,
  },
  profileName: {
    fontWeight: 'bold',
    fontSize: 28,
    marginTop: 16,
    ...CommonStyles.majorText,
  },
  profileGoal: {
    ...CommonStyles.minorText,
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    ...CommonStyles.card,
    marginHorizontal: 6,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    ...CommonStyles.minorText,
    textTransform: 'uppercase',
  },
  statValue: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 8,
    ...CommonStyles.majorText,
  },
  settingsList: {
    width: '100%',
  },
  settingsItem: {
    ...CommonStyles.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    marginHorizontal: 6,
  },
  settingsText: {
    fontSize: 16,
    ...CommonStyles.majorText,
  },
});

export const NutritionStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  header: {
    marginBottom: 20,
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.MajorText,
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.MinorText,
  },
  categoryScroll: {
    marginBottom: 20,
    minHeight: 40,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    backgroundColor: colors.cardBG,
    marginRight: 10,
  },
  categoryButtonActive: {
    backgroundColor: colors.secondary,
  },
  categoryButtonText: {
    color: colors.MajorText,
    fontWeight: '600',
  },
  categoryButtonTextActive: {
    color: colors.background,
    fontWeight: 'bold',
  },
  recipeList: {
    paddingBottom: 20,
  },
  recipeCard: {
    backgroundColor: colors.cardBG,
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  recipeImageContainer: {
    height: 180,
    position: 'relative',
  },
  recipeImage: {
    width: '100%',
    height: '100%',
  },
  recipeOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  recipeInfo: {
    padding: 16,
  },
  recipeName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.MajorText,
    marginBottom: 8,
  },
  recipeMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  recipeMetaText: {
    fontSize: 12,
    color: colors.MinorText,
    marginRight: 8,
  },
  macroContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  macroItem: {
    alignItems: 'center',
  },
  macroValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  macroLabel: {
    fontSize: 12,
    color: colors.MinorText,
    marginTop: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: colors.background,
    borderRadius: 20,
    width: '100%',
    maxHeight: '80%',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.MajorText,
    flex: 1,
    marginRight: 10,
  },
  closeButton: {
    fontSize: 22,
    color: colors.MajorText,
    fontWeight: 'bold',
  },
  modalImage: {
    width: '100%',
    height: 200,
  },
  modalDetails: {
    padding: 20,
  },
  modalMacros: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalMacroItem: {
    alignItems: 'center',
  },
  modalMacroValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 4,
  },
  modalMacroLabel: {
    fontSize: 12,
    color: colors.MinorText,
  },
  ingredientsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.MajorText,
    marginBottom: 12,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ingredientBullet: {
    color: colors.secondary,
    marginRight: 8,
    fontSize: 16,
  },
  ingredientText: {
    fontSize: 14,
    color: colors.MajorText,
    flex: 1,
  },
});

// Scroller Style
export const Scroller = StyleSheet.create({
  container: {
    ...CommonStyles.centeredContainer,
    paddingTop: 80,
  },
  title: {
    ...CommonStyles.title,
    fontSize: 20,
    marginBottom: 10,
  },
  subtitle: {
    ...CommonStyles.subtitle,
    fontSize: 12,
    marginBottom: 30,
  },
  bottomRow: {
    position: 'absolute',
    bottom: 40,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 30,
  },
  backButton: {
    ...CommonStyles.circleButton,
    padding: 14,
  },
  nextButton: {
    ...CommonStyles.primaryButton,
    flexDirection: 'row',
    paddingHorizontal: 22,
    paddingVertical: 12,
  },
  nextText: {
    ...CommonStyles.primaryButtonText,
    marginRight: 8,
  },
});

// Forward and Backward Buttons Style
export const ForBackBtnStyles = StyleSheet.create({
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'absolute',
    bottom: 40,
    width: '100%',
    paddingHorizontal: 20,
  },
  backButton: {
    ...CommonStyles.circleButton,
    backgroundColor: colors.cardBG,
    borderWidth: 1,
    borderColor: colors.border,
  },
  backButtonPlaceholder: {
    width: 56,
    height: 56,
  },
  nextButton: {
    ...CommonStyles.primaryButton,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
  },
  nextText: {
    ...CommonStyles.primaryButtonText,
    marginRight: 6,
  },
});
