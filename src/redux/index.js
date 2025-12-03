import {configureStore, combineReducers} from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {persistReducer, persistStore} from 'redux-persist';

import {authReducer} from './authSlice';
import {generalReducer} from './generalSlice';

const authPersistConfig = {
  key: 'auth',
  storage: AsyncStorage,
  whitelist: ['user', 'token', 'biometric'],
  
};



const generalPersistConfig = {
  key: 'general',
  storage: AsyncStorage,
  blacklist: ['motorInsuranceType', 'selectedProduct', 'proposalId', 'productDetails', 'formData', 'formErrors'],
};

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  general: persistReducer(generalPersistConfig, generalReducer),
});

const rootPersistConfig = {
  key: 'root',
  storage: AsyncStorage,
  blacklist: ['auth', 'general'],
};

export const persistedReducer = persistReducer(rootPersistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);