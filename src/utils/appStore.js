import { combineReducers, configureStore } from "@reduxjs/toolkit";
import userReducer, { addUser, removeUser } from "./userSlice";
import feedReducer from "./feedSlice";
import connectionReducer from "./conectionSlice";
import requestReducer from "./requestSlice";

const accountReducer = combineReducers({
  user: userReducer,
  feed: feedReducer,
  connections: connectionReducer,
  requests: requestReducer,
});

const appStore = configureStore({
  reducer: (state, action) => {
    const accountChanged = addUser.match(action) && state?.user?._id !== action.payload?._id;
    if (accountChanged || removeUser.match(action)) {
      return accountReducer(undefined, action);
    }
    return accountReducer(state, action);
  },
});

export default appStore;
