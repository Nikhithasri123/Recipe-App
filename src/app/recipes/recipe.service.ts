import { Store } from "@ngrx/store";
import { Ingredient } from "../shared/ingredient.model";
import { ShoppingListService } from "../shopping-list/shopping-list.service";
import { Recipe } from "./recipe-list/recipe.model";
import { EventEmitter, Injectable } from "@angular/core";
import { Subject } from 'rxjs';
import { AddIngredients } from "../shopping-list/shopping-list.action";

@Injectable({
    providedIn: 'root'
  })
export class RecipeService {
    // recipeSelected = new EventEmitter<Recipe>();
    recipesChanged = new Subject<Recipe[]>();
    // recipes: Recipe[] = [
    //     new Recipe('Recipe', 
    //     'This is a new Recipe', 
    //     'https://www.google.com/url?sa=i&url=https%3A%2F%2Fcooking.nytimes.com%2Frecipes%2F1020830-caramelized-shallot-pasta&psig=AOvVaw2xfCfSGu7t_Evg9NmEqL4e&ust=1679994881198000&source=images&cd=vfe&ved=0CBAQjRxqFwoTCPDCsePi-_0CFQAAAAAdAAAAABAE',
    //     [
    //         new Ingredient('Bun', 2),
    //         new Ingredient('Meat', 1)
    //     ]),
    //     new Recipe('Another Recipe', 
    //     'This is a new Recipe', 
    //     'https://www.google.com/url?sa=i&url=https%3A%2F%2Fcooking.nytimes.com%2Frecipes%2F1020830-caramelized-shallot-pasta&psig=AOvVaw2xfCfSGu7t_Evg9NmEqL4e&ust=1679994881198000&source=images&cd=vfe&ved=0CBAQjRxqFwoTCPDCsePi-_0CFQAAAAAdAAAAABAE',
    //     [
    //         new Ingredient('Bun', 2),
    //         new Ingredient('Meat', 1)
    //     ])
    // ];

    private recipes: Recipe[];

    constructor(private shoppingListService: ShoppingListService, private store: Store<{shoppingList: {ingredients: Ingredient[]}}>) {}

    getRecipes() {
        return this.recipes.slice();
    }

    setRecipes(recipes: Recipe[]) {
        this.recipes = recipes;
        this.recipesChanged.next(this.recipes.slice());
    }

    getRecipeIndex(index: number) {
        return this.recipes[index];
    }

    addIngredientsToShoppingList(ingredients: Ingredient[]) {
        // this.shoppingListService.addIngredients(ingredients);
        this.store.dispatch(new AddIngredients(ingredients));
    }

    deleteRecipe(index: number) {
        this.recipes.splice(index, 1);
        this.recipesChanged.next(this.recipes.slice());
    }

    addRecipe(recipe: Recipe) {
        this.recipes.push(recipe);
        this.recipesChanged.next(this.recipes.slice());
    }

    updateRecipe(index: number, newRecipe: Recipe) {
        this.recipes[index] = newRecipe;
        this.recipesChanged.next(this.recipes.slice());
    }
}