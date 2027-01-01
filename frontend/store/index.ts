import { combineReducers, configureStore } from "@reduxjs/toolkit";
import episodes from "./episodesSlice";
import player from "./playerSlice";
import ui from "./uiSlice";

// Combined once, outside makeStore: combineReducers calls Math.random(), which
// Next.js does not allow while prerendering a page.
const rootReducer = combineReducers({ episodes, ui, player });

export const makeStore = () => configureStore({ reducer: rootReducer });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
