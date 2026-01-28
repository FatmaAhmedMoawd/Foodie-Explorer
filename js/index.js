(function () {
    var recipeList = [
      {
        src: 'imgs/WhatsApp Image 2025-11-29 at 23.16.25_f02ecdf8.jpg', alt: 'Recipe 1', title: 'Beef Tacos', desc: 'Flavorful Mexican tacos with seasoned ground beef', tags: ['Easy','Mexican'], prep: '15 min', cook: '20 min', servings: '4 People',
        ingredients: ['500g ground beef','8 taco shells','1 onion, diced','2 tbsp taco seasoning','Shredded lettuce','Diced tomatoes'],
        instructions: ['Heat skillet','Brown beef','Add onion','Stir in seasoning','Warm shells','Assemble and serve'],
        nutrition: [{label:'Calories',value:'420 kcal',icon:'fa-fire'},{label:'Protein',value:'26g',icon:'fa-dumbbell'},{label:'Carbs',value:'32g',icon:'fa-bread-slice'},{label:'Fat',value:'20g',icon:'fa-droplet'},{label:'Fiber',value:'4g',icon:'fa-seedling'},{label:'Sodium',value:'780mg',icon:'fa-cube'}],
        tips: ['Drain excess fat','Prepare toppings beforehand', 'Let the sauce caramelize slightly for deeper flavor', 'Let the sauce caramelize slightly for deeper flavor' , 'Let the sauce caramelize slightly for deeper flavor']
      },
      { src: 'imgs/WhatsApp Image 2025-11-29 at 23.16.26_065c82f8.jpg', alt: 'Recipe 2', title: 'Honey Garlic Salmon', desc: 'Pan-seared salmon with a sweet and savory glaze', tags:['Easy','Seafood'], prep:'10 min', cook:'12 min', servings:'2 People', ingredients:['2 salmon fillets (6oz each)','3 tablespoons honey','2 tablespoons soy sauce','4 cloves garlic, minced','1 tablespoon olive oil','1 teaspoon fresh ginger, grated', 'Sesame seeds for garnish', 'Green onions, sliced'], instructions:['Pat salmon fillets dry with paper towels. Season with salt and pepper.','In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.','Heat olive oil in a large skillet over medium-high heat.','Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.','Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.','Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice.'], nutrition:[{label:'Calories',value:'380 kcal',icon:'fa-fish'},{label:'Protein',value:'18g',icon:'fa-dumbbell'},{label:'Fat',value:'18g',icon:'fa-droplet'},{label:'Sodium',value:'980mg',icon:'fa-cube'},{label:'Carbohydrates',value:'36g',icon:'fa-bread-slice'},{label:'Fiber',value:'4g',icon:'fa-seedling'}], tips:['Patience is key - dont rush the onion caramelization' , 'Use wild-caught salmon for best flavor and nutrition' , 'Let the sauce caramelize slightly for deeper flavor' , 'Pair with steamed broccoli or asparagus for a complete meal'] },
      { src: 'imgs/WhatsApp Image 2025-11-29 at 23.16.35_5b80ce1c.jpg', alt: 'Recipe 3', title: 'French Onion Soup', desc: 'Rich beef broth with caramelized onions and melted cheese', tags:['Intermediate','Mediterranean'], prep:'15 min', cook:'60 min', servings:'4 People', ingredients:['4 large onions, thinly sliced','4 tablespoons butter','1 liter beef broth','1/2 cup white wine','2 bay leaves','Fresh thyme' , 'Baguette slices' ,'200g Gruyère cheese, grated'], instructions:['Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.','Add white wine and deglaze the pot, scraping up brown bits.','Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.','Meanwhile, toast baguette slices until golden.','Ladle soup into oven-safe bowls. Top with toasted bread and cheese.' , 'Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot.'], nutrition:[{label:'Calories',value:'380 kcal',icon:'fa-drumstick-bite'},{label:'Protein',value:'30g',icon:'fa-dumbbell'},{label:'Carbs',value:'8g',icon:'fa-bread-slice'},{label:'Fat',value:'18g',icon:'fa-droplet'},{label:'Fiber',value:'3g',icon:'fa-seedling'},{label:'Sodium',value:'350mg',icon:'fa-cube'}], tips:['Patience is key - dont rush the onion caramelization' , 'Use good quality beef broth for best flavor' , 'Gruyère can be substituted with Swiss cheese' ,'Watch carefully when broiling to avoid burning'] },
      { src: 'imgs/WhatsApp Image 2025-11-29 at 23.16.34_102fb5cc.jpg', alt: 'Recipe 4', title: 'Vegetable Curry', desc: 'Hearty vegetarian curry with coconut milk', tags:['Easy','Asian'], prep:'20 min', cook:'30 min', servings:'4 People', ingredients:['2 potatoes, cubed','1 cauliflower, florets','2 carrots, sliced','1 can chickpeas','400ml coconut milk' , '3 tablespoons curry powder' , '1 onion, diced' , '3 cloves garlic, minced' , 'Fresh spinach'], instructions:['Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.','Add potatoes and carrots, cook for 5 minutes.','Pour in coconut milk and 1 cup water. Bring to simmer.','Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.','Stir in fresh spinach and cook until wilted.' , 'Serve hot over basmati rice or with naan bread.'], nutrition:[{label:'Calories',value:'380 kcal',icon:'fa-bread-slice'},{label:'Protein',value:'14g',icon:'fa-dumbbell'},{label:'Carbohydrates',value:'48g',icon:'fa-bread-slice'},{label:'Fat',value:'16g',icon:'fa-droplet'},{label:'Fiber',value:'12g',icon:'fa-seedling'},{label:'Sodium',value:'480mg',icon:'fa-cube'}], tips:['Add vegetables in order of cooking time needed' , 'Adjust curry powder amount to taste' ,'Use full-fat coconut milk for creamier curry' , 'Add protein like tofu or paneer if desired' , 'Use full-fat coconut milk for creamier curry' , 'Add protein like tofu or paneer if desired'] },
      { src: 'imgs/WhatsApp Image 2025-11-29 at 23.16.28_4deb95e0.jpg', alt: 'Recipe 5', title: 'Veggie Stir Fry', desc: 'Quick wok-fried vegetables with soy glaze', tags:['Easy','Vegan'], prep:'20 min', cook:'30 min', servings:'4 People', ingredients:['2 potatoes, cubed','1 cauliflower, florets',' 2 carrots, sliced','1 can chickpeas ','400ml coconut milk','3 tablespoons curry powder' ,'1 onion, diced' , '3 cloves garlic, minced' , 'Fresh spinach'], instructions:[' Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.','Add potatoes and carrots, cook for 5 minutes. ','Pour in coconut milk and 1 cup water. Bring to simmer.','Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender. ','Stir in fresh spinach and cook until wilted. ','Serve hot over basmati rice or with naan bread. '], nutrition:[{label:'Calories',value:'220 kcal',icon:'fa-seedling'},{label:'Protein',value:'6g',icon:'fa-dumbbell'},{label:'Carbs',value:'28g',icon:'fa-bread-slice'},{label:'Fat',value:'8g',icon:'fa-droplet'},{label:'Fiber',value:'7g',icon:'fa-seedling'},{label:'Sodium',value:'600mg',icon:'fa-cube'}], tips:['Add vegetables in order of cooking time needed','Adjust curry powder amount to taste' ,'Use full-fat coconut milk for creamier curry' ,'Add protein like tofu or paneer if desired'] },
      { src: 'imgs/WhatsApp Image 2025-11-29 at 23.16.29_c9bccb56.jpg', alt: 'Recipe 6', title: 'Classic Beef Burger', desc: 'Juicy homemade burger with all the fixings', tags:['Easy','American'], prep:'15 min', cook:'20 min', servings:'4 People', ingredients:['500g ground beef (80/20)','4 burger buns','4 slices cheddar cheese','Lettuce leaves','Tomato slices','Red onion, sliced' ,'Pickles' ,'Burger sauce or condiments'], instructions:[' Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.','Season patties generously with salt and pepper on both sides.' , 'Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.' ,'Add cheese slices in the last minute of cooking and cover to melt.' ,'Toast burger buns lightly on the grill or in a pan.' ,'Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce.'], nutrition:[{label:'Calories',value:'310 kcal',icon:'fa-egg'},{label:'Protein',value:'14g',icon:'fa-dumbbell'},{label:'Carbohydrates',value:'18g',icon:'fa-bread-slice'},{label:'Fat',value:'18g',icon:'fa-droplet'},{label:'Fiber',value:'4g',icon:'fa-seedling'},{label:'Sodium',value:'430mg',icon:'fa-cube'}], tips:['Dont press down on burgers while cooking - keeps them juicy' ,'Make indent in center to prevent burger from puffing up' ,'Let patties rest for 2-3 minutes before serving' ,'Toast buns for better texture and flavor'] },
      { src: 'imgs/WhatsApp Image 2025-11-29 at 23.16.38_b4850884.jpg', alt: 'Recipe 7', title: 'Caprese Sandwich', desc: 'Fresh Italian sandwich with mozzarella, tomato, and basil', tags:['Easy','Italian'], prep:'10 min', cook:'5 min', servings:'2 People', ingredients:['1 ciabatta bread ','200g fresh mozzarella, sliced','2 large tomatoes, sliced','Fresh basil leaves','3 tablespoons pesto','2 tablespoons balsamic glaze' ,'Olive oil' ,'Salt and pepper'], instructions:[' Slice ciabatta bread in half horizontally.','Toast bread lightly until just crispy. ','Spread pesto on both sides of bread. ','Layer mozzarella slices, tomato slices, and fresh basil leaves.  ','Drizzle with olive oil and balsamic glaze. Season with salt and pepper.  ','Close sandwich, cut in half, and serve immediately.'], nutrition:[{label:'Calories',value:'520 kcal',icon:'fa-bowl-rice'},{label:'Protein',value:'10g',icon:'fa-dumbbell'},{label:'Carbohydrates',value:'68g',icon:'fa-bread-slice'},{label:'Fat',value:'22g',icon:'fa-droplet'},{label:'Fiber',value:'5g',icon:'fa-seedling'},{label:'Sodium',value:'600mg',icon:'fa-cube'}], tips:['Use ripe, in-season tomatoes for best flavor   ',' Buffalo mozzarella is traditional but harder to slice ' ,'Toast bread lightly - not too crispy' ,'Add prosciutto or salami for a heartier sandwich'] },
      { src: 'imgs/WhatsApp Image 2025-11-29 at 23.16.22_3f00b0c3.jpg', alt: 'Recipe 8', title: 'Pad Thai ', desc: ' Popular Thai stir-fried noodles with shrimp and peanuts', tags:['Intermediate','Asian'], prep:'20 min', cook:'15 min', servings:'2 People', ingredients:['200g rice noodles','200g shrimp, peeled','2 eggs','3 tablespoons tamarind paste',' 2 tablespoons fish sauce','1 tablespoon palm sugar' ,'Bean sprouts' ,'Crushed peanuts' ,'Lime wedges and cilantro'], instructions:['Soak rice noodles in warm water for 30 minutes. Drain and set aside.',' Mix tamarind paste, fish sauce, and palm sugar to make the sauce.','Heat wok over high heat. Scramble eggs and set aside.  ',' Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.',' Add scrambled eggs and bean sprouts. Toss everything together. ','Serve topped with crushed peanuts, lime wedges, and cilantro. '], nutrition:[{label:'Calories',value:'450 kcal',icon:'fa-seedling'},{label:'Protein',value:'14g',icon:'fa-dumbbell'},{label:'Carbohydrate',value:'58g',icon:'fa-bread-slice'},{label:'Fat',value:'18g',icon:'fa-droplet'},{label:'Fiber',value:'8g',icon:'fa-seedling'},{label:'Sodium',value:'420mg',icon:'fa-cube'}], tips:['Dont oversoak noodles or theyll be mushy ','Cook on high heat for authentic wok flavor' ,'Balance sweet, sour, and salty flavors' ,'Prepare all ingredients before starting to cook'] },
      { src: 'imgs/WhatsApp Image 2025-11-29 at 23.16.25_1f26ad42.jpg', alt: 'Recipe 9', title: 'Chicken Stir-Fry', desc: ' Quick and healthy stir-fry with colorful vegetables', tags:['Easy','Asian'], prep:'5 min', cook:'10 min', servings:'2', ingredients:[' 500g chicken breast, sliced','2 bell peppers, sliced','1 broccoli head, florets',' 2 carrots, julienned','3 tablespoons soy sauce','2 tablespoons oyster sauce' ,'1 tablespoon sesame oil' ,'2 cloves garlic, minced' ,'Fresh ginger, grated'], instructions:[' Mix soy sauce, oyster sauce, and sesame oil for the sauce.','Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.' ,'Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.','Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.','Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes. ' ,'Serve immediately over steamed rice or noodles.'], nutrition:[{label:'Calories',value:'90 kcal',icon:'fa-bowl-soup'},{label:'Protein',value:'6g',icon:'fa-dumbbell'},{label:'Carbohydrates',value:'8g',icon:'fa-bread-slice'},{label:'Fat',value:'3g',icon:'fa-droplet'},{label:'Fiber',value:'1g',icon:'fa-seedling'},{label:'Sodium',value:'800mg',icon:'fa-cube'}], tips:['Cut all ingredients before starting to cook' , 'Keep heat high for authentic stir-fry texture' , 'Dont overcrowd the wok or vegetables will steam' , 'Add cashews or peanuts for extra crunch'] },
      { src: 'imgs/WhatsApp Image 2025-11-29 at 23.16.39_192ba29e.jpg', alt: 'Recipe 10', title: 'Chicken Tikka Masala', desc: ' Rich and creamy Indian curry with tender chicken pieces', tags:['Intermediate','Asian'], prep:'20 min', cook:'30 min', servings:'4 People', ingredients:['600g chicken breast, cubed','1 cup plain yogurt','2 tablespoons tikka masala paste','400ml coconut cream','1 onion, diced','4 cloves garlic, minced' ,'2 tablespoons ginger, grated' ,'400g canned tomatoes' ,'Fresh cilantro for garnish'], instructions:['Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.','Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.' ,'In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.' ,'Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.' ,'Stir in coconut cream and remaining yogurt. Add chicken back to the pan.' ,'Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.'], nutrition:[{label:'Calories',value:'350 kcal',icon:'fa-pancakes'},{label:'Protein',value:'8g',icon:'fa-dumbbell'},{label:'Carbohydrates',value:'45g',icon:'fa-bread-slice'},{label:'Fat',value:'12g',icon:'fa-droplet'},{label:'Fiber',value:'2g',icon:'fa-seedling'},{label:'Sodium',value:'300mg',icon:'fa-cube'}], tips:['Marinate chicken overnight for deeper flavor','Use full-fat coconut cream for richest sauce' ,'Adjust spice level by varying the tikka paste amount' ,'Serve with naan bread and basmati rice'] },
      { src: 'imgs/WhatsApp Image 2025-11-29 at 23.16.35_21f0ab8a.jpg', alt: 'Recipe 11', title: 'Caesar Salad ', desc: 'Classic salad with crispy romaine and creamy dressing', tags:['Easy','Mediterranean'], prep:'15 min', cook:'0 min', servings:'2 People', ingredients:['1 large romaine lettuce','1/2 cup Caesar dressing','1/2 cup parmesan cheese, shaved','1 cup croutons','2 anchovy fillets (optional)','Lemon wedges' ,'Black pepper'], instructions:['Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.' ,'Place lettuce in a large salad bowl.' ,'Add Caesar dressing and toss until evenly coated.' ,'Add croutons and half the parmesan cheese. Toss gently.' ,'Top with remaining parmesan shavings and anchovies if using.' ,'Serve immediately with lemon wedges and fresh black pepper.'], nutrition:[{label:'Calories',value:'400 kcal',icon:'fa-pepper-hot'},{label:'Protein',value:'18g',icon:'fa-dumbbell'},{label:'Carbohydrates',value:'56g',icon:'fa-bread-slice'},{label:'Fat',value:'12g',icon:'fa-droplet'},{label:'Fiber',value:'14g',icon:'fa-seedling'},{label:'Sodium',value:'520mg',icon:'fa-cube'}], tips:['Use cold, crisp lettuce for best texture','Make homemade croutons for better flavor' ,'Add grilled chicken for a complete meal' ,'Dont dress salad until ready to serve'] },
      { src: 'imgs/WhatsApp Image 2025-11-29 at 23.16.22_c48a2e0a.jpg', alt: 'Recipe 12', title: 'Shrimp Scampi', desc: 'Garlicky shrimp in white wine butter sauce', tags:['Medium','Seafood'], prep:'10 min', cook:'15 min', servings:'2', ingredients:['400g large shrimp, peeled','300g linguine pasta','6 cloves garlic, minced','1/2 cup white wine','4 tablespoons butter','2 tablespoons olive oil', 'Fresh parsley, chopped','Lemon juice and zest','Red pepper flakes'], instructions:['Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.','Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.','Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.','Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.','Garnish with parsley, lemon zest, and serve immediately.'], nutrition:[{label:'Calories',value:'520 kcal',icon:'fa-fish'},{label:'Protein',value:'36g',icon:'fa-dumbbell'},{label:'Carbohydrates',value:'54g',icon:'fa-bread-slice'},{label:'Fat',value:'18g',icon:'fa-droplet'},{label:'Fiber',value:'3g',icon:'fa-seedling'},{label:'Sodium',value:'620mg',icon:'fa-cube'}], tips:['Dont overcook shrimp - they cook very quickly' ,'Use good quality white wine for best flavor' ,'Toss pasta in sauce for maximum flavor absorption' ,'Add extra lemon for bright, fresh taste'] },
      { src: 'imgs/WhatsApp Image 2025-11-29 at 23.16.32_6ae65a03.jpg', alt: 'Recipe 13', title: 'Lasagna Bolognese ', desc: 'Layered Italian pasta with rich meat sauce and béchamel', tags:['Intermediate','Italian'], prep:'30 min', cook:'90 min', servings:'4 People', ingredients:['12 lasagna sheets ','500g ground beef','400g canned tomatoes ','1 onion, diced','2 carrots, diced','500ml béchamel sauce' ,'200g mozzarella, grated' ,'100g parmesan cheese' ,'Fresh basil'], instructions:['Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.',' Cook lasagna sheets according to package directions. Drain and set aside.',' Preheat oven to 180°C (350°F).','In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.','Top final layer with béchamel, mozzarella, and parmesan cheese.','Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving. '], nutrition:[{label:'Calories',value:'480 kcal',icon:'fa-pepper-hot'},{label:'Protein',value:'22g',icon:'fa-dumbbell'},{label:'Carbohydrates',value:'50g',icon:'fa-bread-slice'},{label:'Fat',value:'18g',icon:'fa-droplet'},{label:'Fiber',value:'6g',icon:'fa-seedling'},{label:'Sodium',value:'500mg',icon:'fa-cube'}], tips:['Make bolognese sauce a day ahead for better flavor','Dont skip the resting time after baking' ,'Use fresh pasta sheets for best texture' ,'Freeze leftovers in individual portions'] },
      { src: 'imgs/WhatsApp Image 2025-11-29 at 23.16.40_38ef316e.jpg', alt: 'Recipe 14', title: 'Mediterranean Quinoa Bowl ', desc: 'Healthy bowl with quinoa, vegetables, and tahini dressing', tags:['Easy','Mediterranean'], prep:'10 min', cook:'0 min', servings:'2 People', ingredients:['1 cup quinoa','Cherry tomatoes, halve','Cucumber, diced','Red onion, sliced','Kalamata olives','Feta cheese, crumbled' , "Fresh parsley" ,"Tahini dressing"], instructions:['Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes. ','While quinoa cooks, prepare all vegetables and set aside.','For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.','Fluff cooked quinoa with a fork and let cool slightly.' ,'Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.' ,'Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing.'], nutrition:[{label:'Calories',value:'260 kcal',icon:'fa-seedling'},{label:'Protein',value:'6g',icon:'fa-dumbbell'},{label:'Carbohydrates',value:'10g',icon:'fa-bread-slice'},{label:'Fat',value:'20g',icon:'fa-droplet'},{label:'Fiber',value:'3g',icon:'fa-seedling'},{label:'Sodium',value:'560mg',icon:'fa-cube'}], tips:['Rinse quinoa well to remove bitter coating','Let quinoa cool before adding fresh ingredients' ,'Make extra tahini dressing - it keeps well in the fridge' ,'Add grilled chicken or chickpeas for extra protein'] },
      { src: 'imgs/WhatsApp Image 2025-11-29 at 23.16.38_4cf4fc2a.jpg', alt: 'Recipe 15', title: 'Creamy Spaghetti Carbonara', desc: 'A classic Italian pasta dish with eggs, cheese, and pancetta', tags:['Easy','Italian'], prep:'20 min', cook:'2 hr', servings:'6 People', ingredients:['400g spaghetti pasta','200g pancetta or guanciale, diced','4 large eggs','100g Pecorino Romano cheese, grated','50g Parmesan cheese, grated','Freshly ground black pepper' ,'Salt for pasta water'], instructions:['Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.',' While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.','In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.','Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.','Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.','Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!'], nutrition:[{label:'Calories',value:'650 kcal',icon:'fa-drumstick-bite'},{label:'Protein',value:'40g',icon:'fa-dumbbell'},{label:'Carbohydrates',value:'45g',icon:'fa-bread-slice'},{label:'Fat',value:'36g',icon:'fa-droplet'},{label:'Fiber',value:'6g',icon:'fa-seedling'},{label:'Sodium',value:'900mg',icon:'fa-cube'}], tips:['Use room temperature eggs for a smoother sauce consistency','Work quickly when mixing eggs with hot pasta to avoid scrambling' ,'Reserve extra pasta water - its the secret to perfect creaminess' ,'Freshly grated cheese makes all the difference in flavor' ,'Never add cream - authentic carbonara is made with eggs only'] }, 
      { src: 'imgs/WhatsApp Image 2025-11-29 at 23.16.36_9d985deb.jpg', alt: 'Recipe 16', title: 'Greek Moussaka ', desc: 'Traditional layered eggplant casserole with lamb', tags:['Intermediate','Mediterranean'], prep:'30 min', cook:'60 min', servings:'4 People', ingredients:['3 large eggplants, sliced','500g ground lamb','400g canned tomatoes','1 onion, diced','3 cloves garlic, minced','500ml béchamel sauce' ,'100g parmesan cheese' ,'Cinnamon and oregano' ,'Olive oil'], instructions:['Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry. ','Brush eggplant slices with olive oil, grill or bake until softened. ','Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.','Preheat oven to 180°C (350°F).','Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.' ,'Bake for 45 minutes until golden. Let rest 15 minutes before serving.'], nutrition:[{label:'Calories',value:'320 kcal',icon:'fa-bread-slice'},{label:'Protein',value:'6g',icon:'fa-dumbbell'},{label:'Carbohydrates',value:'28g',icon:'fa-bread-slice'},{label:'Fat',value:'18g',icon:'fa-droplet'},{label:'Fiber',value:'7g',icon:'fa-seedling'},{label:'Sodium',value:'250mg',icon:'fa-cube'}], tips:['Salt eggplant to remove bitterness','Dont skip the resting time - it helps set the layers' ,'Use ground beef if lamb is unavailable' ,'Make ahead and reheat for easier serving'] },
      { src: 'imgs/WhatsApp Image 2025-11-29 at 23.16.40_a28eade7.jpg', alt: 'Recipe 17', title: 'Teriyaki Chicken Bowl', desc: 'Sweet and savory chicken over rice with vegetables', tags:['Easy','Asian'], prep:'20 min', cook:'15 min', servings:'4 People', ingredients:['400g chicken thighs, sliced','1/2 cup teriyaki sauce','2 cups cooked rice','1 broccoli head, florets','1 carrot, julienned','Sesame seeds' ,'Green onions, sliced' ,'1 tablespoon sesame oil'], instructions:['Heat sesame oil in a pan. Cook chicken until browned on all sides. ',' Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.',' Meanwhile, steam broccoli and carrots until tender-crisp.','Divide rice between bowls.','Top with teriyaki chicken and steamed vegetables.' ,'Garnish with sesame seeds and green onions. Serve hot.'], nutrition:[{label:'Calories',value:'420 kcal',icon:'fa-cookie'},{label:'Protein',value:'6g',icon:'fa-dumbbell'},{label:'Carbohydrates',value:'36g',icon:'fa-bread-slice'},{label:'Fat',value:'28g',icon:'fa-droplet'},{label:'Fiber',value:'3g',icon:'fa-seedling'},{label:'Sodium',value:'80mg',icon:'fa-cube'}], tips:['Use chicken thighs for juicier meat','Make homemade teriyaki sauce for better flavor control' ,'Add edamame for extra protein' ,'Meal prep by cooking rice and chicken ahead'] },
      { src: 'imgs/WhatsApp Image 2025-11-29 at 23.16.22_d98de0ea.jpg', alt: 'Recipe 18', title: 'Margherita Pizza', desc: 'Classic Italian pizza with fresh mozzarella and basil', tags:['Intermediate','Italian'], prep:'90  min', cook:'5 min', servings:'2 People', ingredients:['300g pizza dough','200g crushed tomatoes','250g fresh mozzarella','Fresh basil leaves','2 tablespoons olive oil','2 cloves garlic, minced' ,'Salt and pepper to taste' ,'Parmesan cheese for topping'], instructions:['Let pizza dough come to room temperature and rest for 1 hour.','Preheat oven to maximum temperature (usually 250°C/480°F).','Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.','Roll out dough on a floured surface to desired thickness.','Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.','Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan.'], nutrition:[{label:'Calories',value:'190 kcal',icon:'fa-bread-slice'},{label:'Protein',value:'4g',icon:'fa-dumbbell'},{label:'Carbohydrates',value:'22g',icon:'fa-bread-slice'},{label:'Fat',value:'8g',icon:'fa-droplet'},{label:'Fiber',value:'2g',icon:'fa-seedling'},{label:'Sodium',value:'220mg',icon:'fa-cube'}], tips:['Use a pizza stone for crispier crust','Dont overload with toppings - less is more' ,'Add basil after baking to keep it fresh' ,'Let dough rest properly for best texture'] },
    ];

    // internal state
    var currentIndex = 0;

    var mainImg = document.querySelector('.left-card img');
    var tryBtn = document.querySelector('.try-btn');
    var titleEl = document.querySelector('.title-text h2');
    var descEl = document.querySelector('.title-text p');
    var tagsEl = document.querySelector('.title-text .tags');
    var metaPrep = document.querySelectorAll('.meta-item .k')[0];
    var metaCook = document.querySelectorAll('.meta-item .k')[1];
    var metaServ = document.querySelectorAll('.meta-item .k')[2];
    var ingredientsCard = document.querySelector('.ingredients-card');
    var instPane = document.querySelector('#inst');
    var nutritionGrid = document.querySelector('.nutrition-grid');
    var tipsPane = document.querySelector('#tips');

    function preload(list) {
      list.forEach(item => {
        const i = new Image();
        i.src = item.src;
      });
    }

    function renderTags(tags) {
      if (!tagsEl) return;
      tagsEl.innerHTML = '';
      tags.forEach((t, idx) => {
        const span = document.createElement('span');
        span.className = (idx % 2 === 0) ? 'tag-pill-blue' : 'tag-pill-green';
        span.textContent = t;
        tagsEl.appendChild(span);
      });
    }

    function renderIngredients(list) {
      if (!ingredientsCard) return;
      ingredientsCard.innerHTML = '';
      list.forEach((ing, idx) => {
        const div = document.createElement('div');
        div.className = 'ingredient';
        div.innerHTML = `<div class="num">${idx + 1}</div><div class="text">${ing}</div>`;
        ingredientsCard.appendChild(div);
      });
    }

    function renderInstructions(list) {
      if (!instPane) return;
      const container = document.createElement('div');
      container.style.padding = '6px 0 0 0';
      container.style.color = 'var(--muted)';
      list.forEach((ins, idx) => {
        const it = document.createElement('div');
        it.className = 'inst-item';
        it.innerHTML = `<div class="inst-square">${idx + 1}</div><div>${ins}</div>`;
        container.appendChild(it);
      });
      instPane.innerHTML = '';
      instPane.appendChild(container);
    }

    function renderNutrition(list) {
      if (!nutritionGrid) return;
      nutritionGrid.innerHTML = '';
      list.forEach(item => {
        const card = document.createElement('div');
        card.className = 'nut-card';
        card.innerHTML = `
          <div class="nut-left">
            <div class="nut-icon-outer"><div class="nut-icon-inner"><i class="fa-solid ${item.icon}"></i></div></div>
            <div class="nut-label">${item.label}</div>
          </div>
          <div class="nut-value">${item.value}</div>`;
        nutritionGrid.appendChild(card);
      });
    }

    function renderTips(list) {
      if (!tipsPane) return;
      const container = document.createElement('div');
      container.style.padding = '6px 0 0 0';
      list.forEach(t => {
        const box = document.createElement('div');
        box.className = 'tip-box';
        box.innerHTML = `<div class="tip-icon"><i class="fa-solid fa-check"></i></div><div>${t}</div>`;
        container.appendChild(box);
      });
      tipsPane.innerHTML = '';
      tipsPane.appendChild(container);
    }

    function showAlertIfNeeded(idx) {
      const titleTextContainer = document.querySelector('.right-card .title-text');
      if (!titleTextContainer) return;
      const existing = titleTextContainer.querySelector('.recipe-alert');
      if (existing) existing.remove();
      if (idx === 0 || idx === 4 || idx === 9) {
        const alertBox = document.createElement('div');
        alertBox.className = 'recipe-alert';
        alertBox.innerHTML = '<div class="recipe-alert-icon">!</div><div class="recipe-alert-text"><strong>Extended Preparation Time</strong> — This recipe requires more than 45 minutes to prepare. Plan accordingly!</div>';
        titleTextContainer.appendChild(alertBox);
      }
    }

    function applyRecipeAt(idx) {
      const r = recipeList[idx];
      if (!r) return;
      if (mainImg) { mainImg.src = r.src; if (r.alt) mainImg.alt = r.alt; }
      if (titleEl && r.title) titleEl.textContent = r.title;
      if (descEl && r.desc) descEl.textContent = r.desc;
      if (r.tags) renderTags(r.tags);
      if (metaPrep && r.prep) metaPrep.textContent = r.prep;
      if (metaCook && r.cook) metaCook.textContent = r.cook;
      if (metaServ && r.servings) metaServ.textContent = r.servings;
      if (r.ingredients) renderIngredients(r.ingredients);
      if (r.instructions) renderInstructions(r.instructions);
      if (r.nutrition) renderNutrition(r.nutrition);
      if (r.tips) renderTips(r.tips);
      showAlertIfNeeded(idx);
    }

    function nextRecipe() {
      if (!recipeList || recipeList.length === 0) return;
      currentIndex = (currentIndex + 1) % recipeList.length;
      applyRecipeAt(currentIndex);
    }

    const api = {
      setRecipes(list) {
        if (!Array.isArray(list)) throw new Error('setRecipes expects an array');
        recipeList = list.map(r => Object.assign({}, r));
        currentIndex = 0;
        preload(recipeList);
        applyRecipeAt(0);
      },
      next() { nextRecipe(); },
      preloadAll() { preload(recipeList); },
      getCurrentIndex() { return currentIndex; },
      getRecipes() { return recipeList.slice(); }
    };

    if (tryBtn) {
      tryBtn.addEventListener('click', function (e) {
        e.preventDefault();
        nextRecipe();
      });
    }

    if (recipeList && recipeList.length) {
      preload(recipeList);
      if (mainImg && mainImg.src) {
        const found = recipeList.findIndex(it => it.src === mainImg.src || it.src === mainImg.getAttribute('src'));
        currentIndex = found >= 0 ? found : 0;
      }
      applyRecipeAt(currentIndex);
    }

    window.RecipeGallery = api;

    function preload(list) { list.forEach(item => { const i = new Image(); i.src = item.src; }); }

})();









    (function(){
      try{
        var splash = document.getElementById('splash');
        if(!splash) return;
        function hideSplash(){
          if(!splash) return;
          splash.classList.add('fade-out');
          setTimeout(function(){ try{ splash.remove(); }catch(e){} }, 900);
        }
        window.addEventListener('DOMContentLoaded', function(){ setTimeout(hideSplash, 3000); });
        splash.addEventListener('click', hideSplash);
        window.addEventListener('keydown', function(e){ if(e.key === 'Escape') hideSplash(); });
      }catch(err){ console.warn('Splash init error', err); }
    })();