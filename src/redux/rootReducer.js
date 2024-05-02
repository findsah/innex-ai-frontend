import { combineReducers } from 'redux';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
// slices
import chatReducer from './slices/chat';
import profileReducer from './slices/profile';

// ----------------------------------------------------------------------

const rootPersistConfig = {
  key: 'root',
  storage,
  keyPrefix: 'redux-',
  whitelist: []
};

const productPersistConfig = {
  key: 'product',
  storage,
  keyPrefix: 'redux-',
  whitelist: ['sortBy', 'checkout']
};

const rootReducer = combineReducers({
  //   mail: mailReducer,
  chat: chatReducer,
  profile: profileReducer,
  //   blog: blogReducer,
  //   user: userReducer,
  //   calendar: calendarReducer,
  //   kanban: kanbanReducer,
  product: persistReducer(productPersistConfig, chatReducer)
});

export { rootPersistConfig, rootReducer };
