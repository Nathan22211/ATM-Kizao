// Meat hook recipes (kubejs/data/butchercraft/recipe/) reference these tags for each tool step.
// Add custom tool items to the matching tag when ready.

ServerEvents.tags('item', event => {
    event.add('kubejs:meat_hook/skinning', 'butchercraft:skinning_knife')
    event.add('kubejs:meat_hook/bone_saw', 'butchercraft:bone_saw')
    event.add('kubejs:meat_hook/gut_knife', 'butchercraft:gut_knife')
    event.add('kubejs:meat_hook/butcher_knife', 'butchercraft:butcher_knife')
    event.add('kubejs:meat_hook/bucket', 'minecraft:bucket')
    event.add('kubejs:meat_hook/shears', 'minecraft:shears')
})
