// src/firebase/sendToken.js
import axios from 'axios';

export const sendTokenToBackend = async (userId, deviceToken) => {
  try {
    await axios.post('http://localhost:9090/api/Notification/save-device-token', {
      userId,
      token: deviceToken
    });
    console.log('FCM token sent to backend');
  } catch (error) {
    console.error('Failed to send FCM token:', error);
  }
};
