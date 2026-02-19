export function generateDietPlan(input) {
  const { goal, weight, dietType } = input;

  const wt = Number(weight) || 70;
  let calories;
  let proteinPerKg;
  let goalLabel;

  if (goal === 'bulk') {
    calories = wt * 35;
    proteinPerKg = 2;
    goalLabel = 'Bulk';
  } else if (goal === 'cut') {
    calories = wt * 24;
    proteinPerKg = 2.2;
    goalLabel = 'Cut';
  } else {
    calories = wt * 30;
    proteinPerKg = 1.8;
    goalLabel = 'Maintain';
  }

  const protein = Math.round(wt * proteinPerKg);
  const totalCalories = Math.round(calories);

  const baseBreakfastVeg = 'Masala oats with curd + handful almonds\n+ 1 glass milk / soy milk';
  const baseBreakfastNonVeg =
    '2 whole eggs + 3 egg whites bhurji + 2 phulkas\n+ 1 cup chai with low sugar';

  const baseLunchVeg =
    '2-3 phulkas with ghee + 1 katori dal + 1 katori sabzi\n+ 1 katori curd + salad';
  const baseLunchNonVeg =
    '1.5 cups jeera rice + 150g chicken curry / fish + salad\n+ 1 katori curd';

  const baseDinnerVeg =
    '2 phulkas + 100g paneer bhurji / tofu + mixed veg sabzi\n+ salad with lemon';
  const baseDinnerNonVeg =
    '2 phulkas + 150g grilled chicken / fish tikka\n+ stir fried veggies';

  const snacksBulk =
    'Pre-workout: 1 banana + black coffee\nPost-workout: whey shake + 1 fruit\nEvening: roasted chana / peanuts';
  const snacksCut =
    'Pre-workout: black coffee / green tea\nPost-workout: whey shake + cucumber\nAnytime: sprouts / boiled chana';
  const snacksMaintain =
    'Fruit + handful nuts\nButtermilk / chaas\nRoasted makhana / chana';

  const isVegLike = dietType === 'veg' || dietType === 'eggetarian';
  const useNonVeg = dietType === 'non-veg';

  const breakfast = useNonVeg ? baseBreakfastNonVeg : baseBreakfastVeg;
  const lunch = useNonVeg ? baseLunchNonVeg : baseLunchVeg;
  const dinner = useNonVeg ? baseDinnerNonVeg : baseDinnerVeg;

  let snacks;
  if (goal === 'bulk') snacks = snacksBulk;
  else if (goal === 'cut') snacks = snacksCut;
  else snacks = snacksMaintain;

  return {
    mealPlan: {
      breakfast,
      lunch,
      dinner,
      snacks
    },
    totalCalories,
    protein,
    goalLabel
  };
}


