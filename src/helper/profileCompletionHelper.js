import NavigationService from '../navigation/NavigationService';
import { 
  BOTTOM_NAVIGATION_STACK, 
  UPLOAD_PHOTO_SCREEN,
  BASIC_INFO_SCREEN,
  GENDER_INFO_SCREEN,
  LOOKING_TO_MEET_INFO_SCREEN
} from '../navigation/routes';

/**
 * Determines the next profile completion screen based on completion flags
 * @param {Object} profileCompletionFlags - Object containing completion status for each profile section
 * @returns {string|null} - The next screen to navigate to, or null if profile is complete
 */
export const getNextProfileCompletionScreen = (profileCompletionFlags) => {
  if (!profileCompletionFlags) {
    return UPLOAD_PHOTO_SCREEN;
  }

  // Check each completion flag and return the appropriate screen
  if (!profileCompletionFlags.is_photo_uploaded) {
    return UPLOAD_PHOTO_SCREEN;
  }
  
  if (!profileCompletionFlags.is_first_name_completed || !profileCompletionFlags.is_last_name_completed) {
    return BASIC_INFO_SCREEN;
  }
  
  if (!profileCompletionFlags.is_gender_completed) {
    return GENDER_INFO_SCREEN;
  }
  
  if (!profileCompletionFlags.is_lookingfor_completed) {
    return LOOKING_TO_MEET_INFO_SCREEN;
  }
  
  if (!profileCompletionFlags.is_dob_completed) {
    return BASIC_INFO_SCREEN; // Assuming DOB is part of basic info
  }
  
  if (!profileCompletionFlags.is_height_completed) {
    return BASIC_INFO_SCREEN; // Assuming height is part of basic info
  }
  
  // If all flags are completed, return null to indicate profile is complete
  return null;
};

/**
 * Handles navigation after login based on profile completion status
 * @param {Object} userData - User data from login response
 */
export const handlePostLoginNavigation = (userData) => {
  // Check if profile is 100% complete
  if (userData?.profile_completion_percentage === 100) {
    NavigationService.reset(BOTTOM_NAVIGATION_STACK);
  } else {
    // Get profile completion flags
    const profileCompletionFlags = userData?.profile_completion_flags;
    console.log(profileCompletionFlags, "profile_completion_flags");
    
    // Determine the next screen based on completion flags
    const nextScreen = getNextProfileCompletionScreen(profileCompletionFlags);
    
    if (nextScreen) {
      NavigationService.navigate(nextScreen);
    } else {
      // If no specific screen is determined, default to basic info
      NavigationService.navigate(BASIC_INFO_SCREEN);
    }
  }
};

/**
 * Gets the completion percentage based on profile completion flags
 * @param {Object} profileCompletionFlags - Object containing completion status
 * @returns {number} - Completion percentage (0-100)
 */
export const getProfileCompletionPercentage = (profileCompletionFlags) => {
  if (!profileCompletionFlags) {
    return 0;
  }

  const totalFields = 6; // Total number of profile fields to complete
  let completedFields = 0;

  if (profileCompletionFlags.is_photo_uploaded) completedFields++;
  if (profileCompletionFlags.is_first_name_completed) completedFields++;
  if (profileCompletionFlags.is_last_name_completed) completedFields++;
  if (profileCompletionFlags.is_gender_completed) completedFields++;
  if (profileCompletionFlags.is_lookingfor_completed) completedFields++;
  if (profileCompletionFlags.is_dob_completed) completedFields++;
  if (profileCompletionFlags.is_height_completed) completedFields++;

  return Math.round((completedFields / totalFields) * 100);
};
