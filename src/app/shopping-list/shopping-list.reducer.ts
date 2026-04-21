import { Ingredient } from '../shared/ingredient.model';
import * as ShoppingListActions from './shopping-list.action'

const intialState = {
  ingredients: [
    new Ingredient('Apple', 5),
    new Ingredient('Banana', 25),
    new Ingredient('Grains', 10),
  ],
};

export function ShoppingListReducer(state = intialState, action: ShoppingListActions.ShoppingListActions) {
  switch (action.type) {
    case ShoppingListActions.ADD_INGREDIENT:
      return {
        ...state,
        ingredients: [...state.ingredients, action.payload],
      };
      case ShoppingListActions.ADD_INGREDIENTS:
      return {
        ...state,
        ingredients: [...state.ingredients, ...action.payload],
      };
      default: return state;
  }
}
