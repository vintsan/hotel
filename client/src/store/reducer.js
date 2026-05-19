import { ACTION_TYPE } from './actions';

const initialState = {
  user: null,
  isLoading: false,
};

export const reducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case ACTION_TYPE.SET_USER:
      return {
        ...state,
        user: payload,
      };
    case ACTION_TYPE.LOGOUT:
      return {
        ...state,
        user: null,
      };
    case ACTION_TYPE.SET_LOADING:
      return {
        ...state,
        isLoading: payload,
      };
    default:
      return state;
  }
};
